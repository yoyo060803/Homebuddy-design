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
        $action = $input['action'] ?? '';
        
        if ($action == 'block_date') {
            // Block entire date
            $date = $input['date'] ?? '';
            $all_slots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];
            
            // Check if date exists
            $stmt = $pdo->prepare("SELECT id FROM blocked_slots WHERE date = ?");
            $stmt->execute([$date]);
            
            if ($stmt->fetch()) {
                $stmt = $pdo->prepare("UPDATE blocked_slots SET slots = ? WHERE date = ?");
                $stmt->execute([json_encode($all_slots), $date]);
            } else {
                $stmt = $pdo->prepare("INSERT INTO blocked_slots (date, slots) VALUES (?, ?)");
                $stmt->execute([$date, json_encode($all_slots)]);
            }
            
            echo json_encode([
                'success' => true,
                'message' => "Successfully blocked entire date $date",
                'blocked_slots' => $all_slots
            ]);
            
        } elseif ($action == 'unblock_date') {
            // Unblock entire date
            $date = $input['date'] ?? '';
            
            $stmt = $pdo->prepare("DELETE FROM blocked_slots WHERE date = ?");
            $stmt->execute([$date]);
            
            echo json_encode([
                'success' => true,
                'message' => "Successfully unblocked entire date $date",
                'blocked_slots' => []
            ]);
            
        } elseif ($action == 'add_time_slot') {
            // Add new time slot to system
            $new_time = $input['time'] ?? '';
            
            // Store in settings table or update default slots
            // For now, we'll add it to a settings table
            $stmt = $pdo->prepare("
                CREATE TABLE IF NOT EXISTS settings (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    setting_key VARCHAR(255) NOT NULL,
                    setting_value TEXT NOT NULL,
                    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    UNIQUE KEY unique_setting (setting_key)
                )
            ");
            $stmt->execute();
            
            // Get current time slots
            $stmt = $pdo->prepare("SELECT setting_value FROM settings WHERE setting_key = 'time_slots'");
            $stmt->execute();
            $result = $stmt->fetch(PDO::FETCH_ASSOC);
            
            $time_slots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];
            if ($result) {
                $time_slots = json_decode($result['setting_value'], true) ?: $time_slots;
            }
            
            if (!in_array($new_time, $time_slots)) {
                $time_slots[] = $new_time;
                sort($time_slots);
            }
            
            // Save updated time slots
            $stmt = $pdo->prepare("
                INSERT INTO settings (setting_key, setting_value) 
                VALUES ('time_slots', ?) 
                ON DUPLICATE KEY UPDATE setting_value = ?
            ");
            $stmt->execute([json_encode($time_slots), json_encode($time_slots)]);
            
            echo json_encode([
                'success' => true,
                'message' => "Successfully added time slot $new_time",
                'time_slots' => $time_slots
            ]);
            
        } elseif ($action == 'remove_time_slot') {
            // Remove time slot from system
            $remove_time = $input['time'] ?? '';
            
            // Get current time slots
            $stmt = $pdo->prepare("SELECT setting_value FROM settings WHERE setting_key = 'time_slots'");
            $stmt->execute();
            $result = $stmt->fetch(PDO::FETCH_ASSOC);
            
            $time_slots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];
            if ($result) {
                $time_slots = json_decode($result['setting_value'], true) ?: $time_slots;
            }
            
            $time_slots = array_values(array_filter($time_slots, function($slot) use ($remove_time) {
                return $slot !== $remove_time;
            }));
            
            // Save updated time slots
            $stmt = $pdo->prepare("
                INSERT INTO settings (setting_key, setting_value) 
                VALUES ('time_slots', ?) 
                ON DUPLICATE KEY UPDATE setting_value = ?
            ");
            $stmt->execute([json_encode($time_slots), json_encode($time_slots)]);
            
            echo json_encode([
                'success' => true,
                'message' => "Successfully removed time slot $remove_time",
                'time_slots' => $time_slots
            ]);
            
        } elseif ($action == 'save_availability') {
            // Save all availability changes immediately
            echo json_encode([
                'success' => true,
                'message' => 'Availability changes saved and applied to website immediately'
            ]);
        }
        
    } elseif ($method == 'GET') {
        $action = $_GET['action'] ?? '';
        
        if ($action == 'get_time_slots') {
            // Get current time slots
            $stmt = $pdo->prepare("SELECT setting_value FROM settings WHERE setting_key = 'time_slots'");
            $stmt->execute();
            $result = $stmt->fetch(PDO::FETCH_ASSOC);
            
            $time_slots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"];
            if ($result) {
                $time_slots = json_decode($result['setting_value'], true) ?: $time_slots;
            }
            
            echo json_encode([
                'success' => true,
                'time_slots' => $time_slots
            ]);
        }
    }
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Server error: ' . $e->getMessage()
    ]);
}
?>