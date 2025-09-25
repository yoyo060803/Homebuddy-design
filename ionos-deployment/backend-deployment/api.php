<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle OPTIONS request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database configuration
$host = 'db5018683582.hosting-data.io';
$username = 'dbu2775995';
$password = 'Iam@beast06';
$database = 'dbs14795576';

// Get request path
$request = $_SERVER['REQUEST_URI'];
$path = parse_url($request, PHP_URL_PATH);
$method = $_SERVER['REQUEST_METHOD'];

// Remove /api from path
$path = str_replace('/api', '', $path);

try {
    // Connect to database
    $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Route handling
    if ($path == '/' || $path == '') {
        echo json_encode(['message' => 'Hello World']);
        
    } elseif (preg_match('/^\/available-slots\/(.+)$/', $path, $matches)) {
        $date = $matches[1];
        
        // Get blocked slots for this date
        $stmt = $pdo->prepare("SELECT slots FROM blocked_slots WHERE date = ?");
        $stmt->execute([$date]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        
        $blocked_times = [];
        if ($result && $result['slots']) {
            $blocked_times = json_decode($result['slots'], true);
        }
        
        // Default available slots
        $all_slots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];
        $available_slots = array_diff($all_slots, $blocked_times);
        
        echo json_encode([
            'date' => $date,
            'available_slots' => array_values($available_slots)
        ]);
        
    } elseif ($path == '/bookings' && $method == 'POST') {
        // Handle booking creation
        $input = json_decode(file_get_contents('php://input'), true);
        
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
        
        echo json_encode([
            'booking_id' => $booking_id,
            'status' => 'confirmed',
            'message' => 'Booking confirmed successfully!'
        ]);
        
    } else {
        http_response_code(404);
        echo json_encode(['error' => 'Not found']);
    }
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Server error: ' . $e->getMessage()]);
}
?>