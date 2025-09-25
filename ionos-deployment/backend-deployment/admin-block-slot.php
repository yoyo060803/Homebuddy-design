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

$method = $_SERVER['REQUEST_METHOD'];
$input = json_decode(file_get_contents('php://input'), true);

try {
    $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    if ($method == 'POST') {
        // Block a time slot
        $date = $input['date'] ?? '';
        $time = $input['time'] ?? '';
        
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
        
    } elseif ($method == 'DELETE') {
        // Unblock a time slot
        $date = $input['date'] ?? '';
        $time = $input['time'] ?? '';
        
        $stmt = $pdo->prepare("SELECT slots FROM blocked_slots WHERE date = ?");
        $stmt->execute([$date]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if (!$result) {
            echo json_encode([
                'success' => false,
                'message' => "No blocked slots found for $date",
                'blocked_slots' => []
            ]);
            exit;
        }
        
        $blocked_slots = json_decode($result['slots'], true) ?: [];
        
        if (!in_array($time, $blocked_slots)) {
            echo json_encode([
                'success' => false,
                'message' => "$time is not currently blocked on $date",
                'blocked_slots' => $blocked_slots
            ]);
            exit;
        }
        
        // Remove the time
        $blocked_slots = array_values(array_diff($blocked_slots, [$time]));
        
        if (empty($blocked_slots)) {
            $stmt = $pdo->prepare("DELETE FROM blocked_slots WHERE date = ?");
            $stmt->execute([$date]);
        } else {
            $stmt = $pdo->prepare("UPDATE blocked_slots SET slots = ? WHERE date = ?");
            $stmt->execute([json_encode($blocked_slots), $date]);
        }
        
        echo json_encode([
            'success' => true,
            'message' => "Successfully unblocked $time on $date",
            'blocked_slots' => $blocked_slots
        ]);
    }
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Server error: ' . $e->getMessage(),
        'blocked_slots' => []
    ]);
}
?>