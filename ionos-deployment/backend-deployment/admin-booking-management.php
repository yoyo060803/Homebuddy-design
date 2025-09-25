<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database configuration - UPDATED WITH CORRECT DATABASE
$host = 'db5018688874.hosting-data.io';
$username = 'dbu5179208';
$password = 'Iam@best06';
$database = 'dbs14799011';

// Include email functions
include_once 'send-emails.php';

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    // Get all bookings with optional status filter
    $status_filter = $_GET['status'] ?? null;
    
    try {
        $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        $sql = "SELECT * FROM bookings";
        $params = [];
        
        if ($status_filter) {
            $sql .= " WHERE status = ?";
            $params[] = $status_filter;
        }
        
        $sql .= " ORDER BY created_at DESC";
        
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $bookings = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        // Parse JSON fields for display
        foreach ($bookings as &$booking) {
            $booking['selected_areas'] = json_decode($booking['selected_areas'] ?? '[]', true);
            $booking['selected_sizes'] = json_decode($booking['selected_sizes'] ?? '[]', true);
        }
        
        echo json_encode([
            'success' => true,
            'bookings' => $bookings,
            'total' => count($bookings)
        ]);
        
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Server error: ' . $e->getMessage()]);
    }
    
} elseif ($_SERVER['REQUEST_METHOD'] == 'PUT') {
    // Confirm or cancel booking
    $input = json_decode(file_get_contents('php://input'), true);
    $booking_id = $input['booking_id'] ?? '';
    $action = $input['action'] ?? ''; // 'confirm' or 'cancel'
    $admin_notes = $input['admin_notes'] ?? '';
    
    if (!$booking_id || !in_array($action, ['confirm', 'cancel'])) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid booking ID or action']);
        exit();
    }
    
    try {
        $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        // Get booking details
        $stmt = $pdo->prepare("SELECT * FROM bookings WHERE booking_id = ?");
        $stmt->execute([$booking_id]);
        $booking = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if (!$booking) {
            http_response_code(404);
            echo json_encode(['error' => 'Booking not found']);
            exit();
        }
        
        // Update booking status
        $new_status = ($action === 'confirm') ? 'confirmed' : 'cancelled';
        
        $stmt = $pdo->prepare("
            UPDATE bookings 
            SET status = ?, admin_notes = ?, updated_at = CURRENT_TIMESTAMP 
            WHERE booking_id = ?
        ");
        $stmt->execute([$new_status, $admin_notes, $booking_id]);
        
        // Send appropriate email
        $emailResult = null;
        if ($action === 'confirm') {
            $emailResult = sendConfirmationEmail([
                'booking_id' => $booking['booking_id'],
                'service' => $booking['service'],
                'customer_name' => $booking['customer_name'],
                'customer_email' => $booking['customer_email'],
                'customer_phone' => $booking['customer_phone'],
                'service_address' => $booking['service_address'],
                'service_date' => $booking['service_date'],
                'service_time' => $booking['service_time'],
                'duration' => $booking['duration'],
                'estimated_cost' => $booking['estimated_cost'],
                'notes' => $booking['notes'],
                'admin_notes' => $admin_notes
            ]);
        } else {
            $emailResult = sendCancellationEmail([
                'booking_id' => $booking['booking_id'],
                'service' => $booking['service'],
                'customer_name' => $booking['customer_name'],
                'customer_email' => $booking['customer_email'],
                'service_date' => $booking['service_date'],
                'service_time' => $booking['service_time'],
                'admin_notes' => $admin_notes
            ]);
            
            // Unblock the time slot if cancelled
            $date = $booking['service_date'];
            $time = $booking['service_time'];
            
            $stmt = $pdo->prepare("SELECT slots FROM blocked_slots WHERE date = ?");
            $stmt->execute([$date]);
            $result = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if ($result && $result['slots']) {
                $blocked_slots = json_decode($result['slots'], true) ?: [];
                $blocked_slots = array_filter($blocked_slots, function($slot) use ($time) {
                    return $slot !== $time;
                });
                
                if (empty($blocked_slots)) {
                    $stmt = $pdo->prepare("DELETE FROM blocked_slots WHERE date = ?");
                    $stmt->execute([$date]);
                } else {
                    $stmt = $pdo->prepare("UPDATE blocked_slots SET slots = ? WHERE date = ?");
                    $stmt->execute([json_encode(array_values($blocked_slots)), $date]);
                }
            }
        }
        
        $emailStatus = '';
        if ($emailResult && $emailResult['success']) {
            $emailStatus = ($action === 'confirm') ? 
                ' Confirmation email sent to customer.' : 
                ' Cancellation email sent to customer.';
        } else {
            $emailStatus = ' Email sending failed.';
        }
        
        echo json_encode([
            'success' => true,
            'booking_id' => $booking_id,
            'new_status' => $new_status,
            'message' => ucfirst($action) . ' action completed successfully.' . $emailStatus
        ]);
        
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Server error: ' . $e->getMessage()]);
    }
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
}
?>