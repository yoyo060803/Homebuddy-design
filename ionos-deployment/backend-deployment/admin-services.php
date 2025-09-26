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
    // Get all services
    try {
        $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        $stmt = $pdo->prepare("SELECT * FROM services ORDER BY id");
        $stmt->execute();
        $services = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        // Parse JSON fields
        foreach ($services as &$service) {
            if (isset($service['areas'])) {
                $service['areas'] = json_decode($service['areas'], true) ?: [];
            }
        }
        
        echo json_encode([
            'success' => true,
            'services' => $services,
            'message' => 'Services retrieved successfully'
        ]);
        
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'error' => 'Database error: ' . $e->getMessage()
        ]);
    }
    
} elseif ($_SERVER['REQUEST_METHOD'] == 'PUT') {
    // Update service
    $input = json_decode(file_get_contents('php://input'), true);
    
    try {
        $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        $service_id = $input['service_id'] ?? 0;
        $updates = [];
        $params = [];
        
        if (isset($input['name'])) {
            $updates[] = "name = ?";
            $params[] = $input['name'];
        }
        if (isset($input['description'])) {
            $updates[] = "description = ?";
            $params[] = $input['description'];
        }
        if (isset($input['price'])) {
            // Update display price
            $updates[] = "price = ?";
            $params[] = $input['price'];
            
            // Extract numeric value and update base_price automatically
            $numeric_price = 0;
            if (preg_match('/\$?(\d+(?:\.\d+)?)/', $input['price'], $matches)) {
                $numeric_price = floatval($matches[1]);
            }
            
            $updates[] = "base_price = ?";
            $params[] = $numeric_price;
            
            error_log("Price update: display='{$input['price']}', base_price=$numeric_price");
        }
        if (isset($input['duration'])) {
            $updates[] = "duration = ?";
            $params[] = $input['duration'];
        }
        if (isset($input['base_price'])) {
            $updates[] = "base_price = ?";
            $params[] = $input['base_price'];
        }
        if (isset($input['areas'])) {
            $updates[] = "areas = ?";
            $params[] = json_encode($input['areas']);
        }
        
        if (empty($updates)) {
            echo json_encode([
                'success' => false,
                'error' => 'No valid fields to update'
            ]);
            exit();
        }
        
        $params[] = $service_id;
        $sql = "UPDATE services SET " . implode(', ', $updates) . " WHERE id = ?";
        
        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        
        // Get updated service
        $stmt = $pdo->prepare("SELECT * FROM services WHERE id = ?");
        $stmt->execute([$service_id]);
        $service = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($service && isset($service['areas'])) {
            $service['areas'] = json_decode($service['areas'], true) ?: [];
        }
        
        echo json_encode([
            'success' => true,
            'service' => $service,
            'message' => 'Service updated successfully'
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