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

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    // Get blocked slots for date or all blocked slots
    $date = $_GET['date'] ?? null;
    
    try {
        $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        if ($date) {
            // Get blocked slots for specific date
            $stmt = $pdo->prepare("SELECT * FROM blocked_slots WHERE date = ?");
            $stmt->execute([$date]);
            $result = $stmt->fetch(PDO::FETCH_ASSOC);
            
            $blocked_slots = [];
            if ($result && $result['slots']) {
                $blocked_slots = json_decode($result['slots'], true) ?: [];
            }
            
            $default_slots = [
                '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', 
                '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
            ];
            $available_slots = array_values(array_diff($default_slots, $blocked_slots));
            
            echo json_encode([
                'success' => true,
                'date' => $date,
                'blocked_slots' => $blocked_slots,
                'available_slots' => $available_slots,
                'all_default_slots' => $default_slots
            ]);
        } else {
            // Get all blocked slots
            $stmt = $pdo->prepare("SELECT * FROM blocked_slots ORDER BY date");
            $stmt->execute();
            $results = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            $blocked_slots = [];
            foreach ($results as $result) {
                $slots = json_decode($result['slots'], true) ?: [];
                $blocked_slots[] = [
                    'date' => $result['date'],
                    'slots' => $slots,
                    'count' => count($slots)
                ];
            }
            
            echo json_encode([
                'success' => true,
                'blocked_slots' => $blocked_slots,
                'total_dates' => count($blocked_slots)
            ]);
        }
        
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'error' => 'Database error: ' . $e->getMessage()
        ]);
    }
    
} elseif ($_SERVER['REQUEST_METHOD'] == 'POST') {
    // Block a time slot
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
    // Unblock time slot or clear all for date
    $input = json_decode(file_get_contents('php://input'), true);
    $date = $input['date'] ?? '';
    $time = $input['time'] ?? null;
    
    if (!$date) {
        http_response_code(400);
        echo json_encode(['error' => 'Date is required']);
        exit();
    }
    
    try {
        $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        if ($time) {
            // Unblock specific time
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
                
                echo json_encode([
                    'success' => true,
                    'message' => "Successfully unblocked $time on $date",
                    'blocked_slots' => array_values($blocked_slots)
                ]);
            } else {
                echo json_encode([
                    'success' => true,
                    'message' => "No blocked slots found for $date",
                    'blocked_slots' => []
                ]);
            }
        } else {
            // Clear all blocked slots for date
            $stmt = $pdo->prepare("DELETE FROM blocked_slots WHERE date = ?");
            $stmt->execute([$date]);
            
            echo json_encode([
                'success' => true,
                'message' => "Successfully cleared all blocked slots for $date",
                'date' => $date
            ]);
        }
        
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