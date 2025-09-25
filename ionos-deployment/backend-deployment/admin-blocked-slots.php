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
$date = $_GET['date'] ?? '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    if ($date) {
        // Get blocked slots for specific date
        if ($method == 'DELETE') {
            // Clear all blocked slots for this date
            $stmt = $pdo->prepare("DELETE FROM blocked_slots WHERE date = ?");
            $stmt->execute([$date]);
            
            echo json_encode([
                'success' => true,
                'message' => "Successfully cleared all blocked slots for $date",
                'date' => $date
            ]);
        } else {
            // Get blocked slots for this date
            $stmt = $pdo->prepare("SELECT slots FROM blocked_slots WHERE date = ?");
            $stmt->execute([$date]);
            $result = $stmt->fetch(PDO::FETCH_ASSOC);
            
            $blocked_slots = [];
            if ($result && $result['slots']) {
                $blocked_slots = json_decode($result['slots'], true) ?: [];
            }
            
            $all_slots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];
            $available_slots = array_values(array_diff($all_slots, $blocked_slots));
            
            echo json_encode([
                'date' => $date,
                'blocked_slots' => $blocked_slots,
                'available_slots' => $available_slots,
                'all_default_slots' => $all_slots
            ]);
        }
    } else {
        // Get all blocked slots across all dates
        $stmt = $pdo->prepare("SELECT date, slots FROM blocked_slots ORDER BY date");
        $stmt->execute();
        $results = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        $blocked_slots = [];
        foreach ($results as $result) {
            $blocked_slots[] = [
                'date' => $result['date'],
                'slots' => json_decode($result['slots'], true) ?: []
            ];
        }
        
        echo json_encode([
            'blocked_slots' => $blocked_slots,
            'total_dates' => count($blocked_slots)
        ]);
    }
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'error' => 'Server error: ' . $e->getMessage()
    ]);
}
?>