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

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    // Block a time slot for a specific date
    $input = json_decode(file_get_contents('php://input'), true);
    $date = $input['date'] ?? '';
    $time = $input['time'] ?? '';
    
    if (!$date || !$time) {
        http_response_code(400);
        echo json_encode(['error' => 'Date and time are required']);
        exit();
    }
    
    try {
        $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        // Get existing blocked slots for the date
        $stmt = $pdo->prepare("SELECT slots FROM blocked_slots WHERE date = ?");
        $stmt->execute([$date]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        
        $blocked_slots = [];
        if ($result && $result['slots']) {
            $blocked_slots = json_decode($result['slots'], true) ?: [];
        }
        
        // Add the time slot if not already blocked
        if (!in_array($time, $blocked_slots)) {
            $blocked_slots[] = $time;
            
            if ($result) {
                // Update existing record
                $stmt = $pdo->prepare("UPDATE blocked_slots SET slots = ?, updated_at = CURRENT_TIMESTAMP WHERE date = ?");
                $stmt->execute([json_encode($blocked_slots), $date]);
            } else {
                // Insert new record
                $stmt = $pdo->prepare("INSERT INTO blocked_slots (date, slots) VALUES (?, ?)");
                $stmt->execute([$date, json_encode($blocked_slots)]);
            }
        }
        
        echo json_encode([
            'success' => true,
            'message' => "Successfully blocked $time on $date",
            'blocked_slots' => $blocked_slots
        ]);
        
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'error' => 'Database error: ' . $e->getMessage()
        ]);
    }
    
} elseif ($_SERVER['REQUEST_METHOD'] == 'DELETE') {
    // Unblock a time slot for a specific date
    $input = json_decode(file_get_contents('php://input'), true);
    $date = $input['date'] ?? '';
    $time = $input['time'] ?? '';
    
    if (!$date || !$time) {
        http_response_code(400);
        echo json_encode(['error' => 'Date and time are required']);
        exit();
    }
    
    try {
        $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        // Get existing blocked slots for the date
        $stmt = $pdo->prepare("SELECT slots FROM blocked_slots WHERE date = ?");
        $stmt->execute([$date]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($result && $result['slots']) {
            $blocked_slots = json_decode($result['slots'], true) ?: [];
            
            // Remove the time slot
            $blocked_slots = array_filter($blocked_slots, function($slot) use ($time) {
                return $slot !== $time;
            });
            
            if (empty($blocked_slots)) {
                // Delete the record if no slots are blocked
                $stmt = $pdo->prepare("DELETE FROM blocked_slots WHERE date = ?");
                $stmt->execute([$date]);
            } else {
                // Update with remaining slots
                $stmt = $pdo->prepare("UPDATE blocked_slots SET slots = ?, updated_at = CURRENT_TIMESTAMP WHERE date = ?");
                $stmt->execute([json_encode(array_values($blocked_slots)), $date]);
            }
        }
        
        echo json_encode([
            'success' => true,
            'message' => "Successfully unblocked $time on $date",
            'blocked_slots' => array_values($blocked_slots ?? [])
        ]);
        
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'error' => 'Database error: ' . $e->getMessage()
        ]);
    }
    
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
}
?>