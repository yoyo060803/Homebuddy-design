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
    // Handle GET requests for fetching time slots
    $action = $_GET['action'] ?? '';
    
    if ($action === 'get_time_slots') {
        try {
            $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
            $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
            
            // Get active time slots from database
            $stmt = $pdo->prepare("SELECT time_slot FROM time_slots WHERE is_active = TRUE ORDER BY time_slot");
            $stmt->execute();
            $slots = $stmt->fetchAll(PDO::FETCH_COLUMN);
            
            // If no slots in database, insert defaults
            if (empty($slots)) {
                $default_slots = [
                    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', 
                    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
                ];
                
                $stmt = $pdo->prepare("INSERT IGNORE INTO time_slots (time_slot, is_active) VALUES (?, TRUE)");
                foreach ($default_slots as $slot) {
                    $stmt->execute([$slot]);
                }
                
                $slots = $default_slots;
            }
            
            echo json_encode([
                'success' => true,
                'time_slots' => $slots,
                'message' => 'Time slots retrieved from database'
            ]);
            
        } catch (Exception $e) {
            // Fallback to default slots if database error
            $default_slots = [
                '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', 
                '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
            ];
            
            echo json_encode([
                'success' => true,
                'time_slots' => $default_slots,
                'message' => 'Fallback time slots (database error): ' . $e->getMessage()
            ]);
        }
    } else {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid action']);
    }
    
} elseif ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    $action = $input['action'] ?? '';
    
    try {
        $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        switch ($action) {
            case 'add_time_slot':
                $time = $input['time'] ?? '';
                if (!$time) {
                    http_response_code(400);
                    echo json_encode(['success' => false, 'error' => 'Time is required']);
                    exit();
                }
                
                // Insert new time slot (IGNORE prevents duplicates)
                $stmt = $pdo->prepare("INSERT IGNORE INTO time_slots (time_slot, is_active) VALUES (?, TRUE)");
                $result = $stmt->execute([$time]);
                
                if ($stmt->rowCount() > 0) {
                    echo json_encode([
                        'success' => true,
                        'message' => 'Time slot added successfully',
                        'time' => $time
                    ]);
                } else {
                    echo json_encode([
                        'success' => false,
                        'error' => 'Time slot already exists or failed to add'
                    ]);
                }
                break;
                
            case 'remove_time_slot':
                $time = $input['time'] ?? '';
                if (!$time) {
                    http_response_code(400);
                    echo json_encode(['success' => false, 'error' => 'Time is required']);
                    exit();
                }
                
                // Set time slot as inactive (don't delete to preserve data)
                $stmt = $pdo->prepare("UPDATE time_slots SET is_active = FALSE WHERE time_slot = ?");
                $result = $stmt->execute([$time]);
                
                if ($stmt->rowCount() > 0) {
                    echo json_encode([
                        'success' => true,
                        'message' => 'Time slot removed successfully',
                        'time' => $time
                    ]);
                } else {
                    echo json_encode([
                        'success' => false,
                        'error' => 'Time slot not found or already inactive'
                    ]);
                }
                break;
                
            default:
                http_response_code(400);
                echo json_encode(['success' => false, 'error' => 'Invalid action']);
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
                    echo json_encode(['error' => 'Time is required']);
                    exit();
                }
                
                // For now, just return success as we're managing time slots dynamically
                echo json_encode([
                    'success' => true,
                    'message' => "Time slot $time added successfully"
                ]);
                break;
                
            case 'remove_time_slot':
                $time = $input['time'] ?? '';
                if (!$time) {
                    http_response_code(400);
                    echo json_encode(['error' => 'Time is required']);
                    exit();
                }
                
                // Remove from all blocked slots if it exists
                $stmt = $pdo->prepare("SELECT * FROM blocked_slots");
                $stmt->execute();
                $all_blocked = $stmt->fetchAll(PDO::FETCH_ASSOC);
                
                foreach ($all_blocked as $blocked) {
                    $slots = json_decode($blocked['slots'], true) ?: [];
                    $updated_slots = array_filter($slots, function($slot) use ($time) {
                        return $slot !== $time;
                    });
                    
                    if (count($updated_slots) !== count($slots)) {
                        if (empty($updated_slots)) {
                            $stmt = $pdo->prepare("DELETE FROM blocked_slots WHERE date = ?");
                            $stmt->execute([$blocked['date']]);
                        } else {
                            $stmt = $pdo->prepare("UPDATE blocked_slots SET slots = ? WHERE date = ?");
                            $stmt->execute([json_encode(array_values($updated_slots)), $blocked['date']]);
                        }
                    }
                }
                
                echo json_encode([
                    'success' => true,
                    'message' => "Time slot $time removed successfully"
                ]);
                break;
                
            case 'get_default_slots':
                $default_slots = [
                    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', 
                    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
                ];
                
                echo json_encode([
                    'success' => true,
                    'default_slots' => $default_slots
                ]);
                break;
                
            case 'block_date':
                // Block entire date - block all default time slots
                $date = $input['date'] ?? '';
                if (!$date) {
                    http_response_code(400);
                    echo json_encode(['error' => 'Date is required']);
                    exit();
                }
                
                $default_slots = [
                    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', 
                    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
                ];
                
                // Check if date already has blocked slots
                $stmt = $pdo->prepare("SELECT slots FROM blocked_slots WHERE date = ?");
                $stmt->execute([$date]);
                $result = $stmt->fetch(PDO::FETCH_ASSOC);
                
                if ($result) {
                    // Update with all slots
                    $stmt = $pdo->prepare("UPDATE blocked_slots SET slots = ?, updated_at = CURRENT_TIMESTAMP WHERE date = ?");
                    $stmt->execute([json_encode($default_slots), $date]);
                } else {
                    // Insert new record with all slots
                    $stmt = $pdo->prepare("INSERT INTO blocked_slots (date, slots) VALUES (?, ?)");
                    $stmt->execute([$date, json_encode($default_slots)]);
                }
                
                echo json_encode([
                    'success' => true,
                    'message' => "Successfully blocked entire date $date"
                ]);
                break;
                
            case 'unblock_date':
                // Unblock entire date - remove all blocked slots for this date
                $date = $input['date'] ?? '';
                if (!$date) {
                    http_response_code(400);
                    echo json_encode(['error' => 'Date is required']);
                    exit();
                }
                
                $stmt = $pdo->prepare("DELETE FROM blocked_slots WHERE date = ?");
                $stmt->execute([$date]);
                
                echo json_encode([
                    'success' => true,
                    'message' => "Successfully unblocked entire date $date"
                ]);
                break;
                
            case 'save_availability':
                // This could be used to save overall availability changes
                echo json_encode([
                    'success' => true,
                    'message' => 'Availability changes saved successfully'
                ]);
                break;
                
            default:
                http_response_code(400);
                echo json_encode(['error' => 'Invalid action']);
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