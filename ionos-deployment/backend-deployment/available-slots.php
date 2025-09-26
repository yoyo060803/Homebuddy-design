<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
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

// Default available time slots
$default_slots = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', 
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
];

if ($_SERVER['REQUEST_METHOD'] == 'GET') {
    $date = $_GET['date'] ?? date('Y-m-d');
    
    try {
        $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        // Get active time slots from database
        $stmt = $pdo->prepare("SELECT time_slot FROM time_slots WHERE is_active = TRUE ORDER BY time_slot");
        $stmt->execute();
        $active_time_slots = $stmt->fetchAll(PDO::FETCH_COLUMN);
        
        // If no time slots in database, use defaults
        if (empty($active_time_slots)) {
            $active_time_slots = $default_slots;
        }
        
        // Get blocked slots for the date
        $stmt = $pdo->prepare("SELECT slots FROM blocked_slots WHERE date = ?");
        $stmt->execute([$date]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        
        $blocked_slots = [];
        if ($result && $result['slots']) {
            $blocked_slots = json_decode($result['slots'], true) ?: [];
        }
        
        // Calculate available slots
        $available_slots = array_values(array_diff($active_time_slots, $blocked_slots));
        
        echo json_encode([
            'success' => true,
            'date' => $date,
            'available_slots' => $available_slots,
            'blocked_slots' => $blocked_slots,
            'all_slots' => $active_time_slots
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