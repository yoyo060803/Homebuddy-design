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

// Get date from URL parameter
$date = $_GET['date'] ?? '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Get blocked slots for this date
    $stmt = $pdo->prepare("SELECT slots FROM blocked_slots WHERE date = ?");
    $stmt->execute([$date]);
    $result = $stmt->fetch(PDO::FETCH_ASSOC);
    
    $blocked_times = [];
    if ($result && $result['slots']) {
        $blocked_times = json_decode($result['slots'], true) ?: [];
    }
    
    // Get dynamic time slots from settings or use default
    $stmt = $pdo->prepare("SELECT setting_value FROM settings WHERE setting_key = 'time_slots'");
    $stmt->execute();
    $settings_result = $stmt->fetch(PDO::FETCH_ASSOC);
    
    $all_slots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];
    if ($settings_result && $settings_result['setting_value']) {
        $all_slots = json_decode($settings_result['setting_value'], true) ?: $all_slots;
    }
    
    $available_slots = array_values(array_diff($all_slots, $blocked_times));
    
    echo json_encode([
        'date' => $date,
        'available_slots' => $available_slots
    ]);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
}
?>