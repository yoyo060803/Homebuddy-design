<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database configuration
$host = 'db5018683582.hosting-data.io';
$username = 'dbu2775995';
$password = 'Iam@beast06';
$database = 'dbs14795576';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    // Handle booking creation
    $input = json_decode(file_get_contents('php://input'), true);
    
    try {
        $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        $booking_id = uniqid('booking_', true);
        
        $stmt = $pdo->prepare("
            INSERT INTO bookings (booking_id, service, customer_name, customer_email, 
                                customer_phone, service_address, service_date, service_time,
                                selected_areas, selected_sizes, duration, estimated_cost, notes, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        
        $stmt->execute([
            $booking_id,
            $input['service'] ?? '',
            $input['customer_name'] ?? '',
            $input['customer_email'] ?? '',
            $input['customer_phone'] ?? '',
            $input['service_address'] ?? '',
            $input['service_date'] ?? '',
            $input['service_time'] ?? '',
            json_encode($input['selected_areas'] ?? []),
            json_encode($input['selected_sizes'] ?? []),
            $input['duration'] ?? 1.0,
            $input['estimated_cost'] ?? 0,
            $input['notes'] ?? '',
            'confirmed'
        ]);
        
        // Block the time slot
        $date = $input['service_date'];
        $time = $input['service_time'];
        
        // Get existing blocked slots
        $stmt = $pdo->prepare("SELECT slots FROM blocked_slots WHERE date = ?");
        $stmt->execute([$date]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        
        $blocked_slots = [];
        if ($result && $result['slots']) {
            $blocked_slots = json_decode($result['slots'], true) ?: [];
        }
        
        if (!in_array($time, $blocked_slots)) {
            $blocked_slots[] = $time;
            
            if ($result) {
                $stmt = $pdo->prepare("UPDATE blocked_slots SET slots = ? WHERE date = ?");
                $stmt->execute([json_encode($blocked_slots), $date]);
            } else {
                $stmt = $pdo->prepare("INSERT INTO blocked_slots (date, slots) VALUES (?, ?)");
                $stmt->execute([$date, json_encode($blocked_slots)]);
            }
        }
        
        // Send confirmation emails
        include_once 'send-emails.php';
        $emailResults = sendBookingEmails([
            'booking_id' => $booking_id,
            'service' => $input['service'] ?? '',
            'customer_name' => $input['customer_name'] ?? '',
            'customer_email' => $input['customer_email'] ?? '',
            'customer_phone' => $input['customer_phone'] ?? '',
            'service_address' => $input['service_address'] ?? '',
            'service_date' => $input['service_date'] ?? '',
            'service_time' => $input['service_time'] ?? '',
            'duration' => $input['duration'] ?? 1.0,
            'estimated_cost' => $input['estimated_cost'] ?? 0,
            'notes' => $input['notes'] ?? ''
        ]);
        
        $emailStatus = '';
        if ($emailResults['customer']['success'] && $emailResults['admin']['success']) {
            $emailStatus = ' Confirmation emails sent successfully.';
        } elseif ($emailResults['customer']['success'] || $emailResults['admin']['success']) {
            $emailStatus = ' Some confirmation emails sent.';
        } else {
            $emailStatus = ' Booking confirmed but email sending failed.';
        }
        
        echo json_encode([
            'booking_id' => $booking_id,
            'status' => 'confirmed',
            'message' => 'Booking confirmed successfully!' . $emailStatus
        ]);
        
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Server error: ' . $e->getMessage()]);
    }
    
} else {
    // GET request - return all bookings (for admin)
    try {
        $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        $stmt = $pdo->prepare("SELECT * FROM bookings ORDER BY created_at DESC LIMIT 1000");
        $stmt->execute();
        $bookings = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        echo json_encode($bookings);
        
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Server error: ' . $e->getMessage()]);
    }
}
?>