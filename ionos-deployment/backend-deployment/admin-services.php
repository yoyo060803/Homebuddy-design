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
    
    if ($method == 'GET') {
        // Get all services
        $stmt = $pdo->prepare("SELECT * FROM services ORDER BY id");
        $stmt->execute();
        $services = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        // Decode JSON fields
        foreach ($services as &$service) {
            if ($service['areas']) {
                $service['areas'] = json_decode($service['areas'], true);
            }
            if ($service['features']) {
                $service['features'] = json_decode($service['features'], true);
            }
        }
        
        echo json_encode([
            'success' => true,
            'message' => 'Services retrieved successfully',
            'services' => $services
        ]);
        
    } elseif ($method == 'POST') {
        // Create new service
        $maxId = 1;
        $stmt = $pdo->prepare("SELECT MAX(id) as max_id FROM services");
        $stmt->execute();
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        if ($result && $result['max_id']) {
            $maxId = $result['max_id'] + 1;
        }
        
        $stmt = $pdo->prepare("
            INSERT INTO services (id, name, description, price, duration, min_duration, max_duration, base_price, areas, features, category)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        
        $stmt->execute([
            $maxId,
            $input['name'] ?? '',
            $input['description'] ?? '',
            $input['price'] ?? 'From $50',
            $input['duration'] ?? '1-2 hours',
            $input['min_duration'] ?? 1.0,
            $input['max_duration'] ?? 4.0,
            $input['base_price'] ?? 50.0,
            json_encode($input['areas'] ?? []),
            json_encode($input['features'] ?? []),
            $input['category'] ?? 'general'
        ]);
        
        echo json_encode([
            'success' => true,
            'message' => 'Service created successfully',
            'service_id' => $maxId
        ]);
        
    } elseif ($method == 'PUT') {
        // Update existing service
        $serviceId = $input['service_id'] ?? 0;
        
        $updateFields = [];
        $updateValues = [];
        
        if (isset($input['name'])) {
            $updateFields[] = 'name = ?';
            $updateValues[] = $input['name'];
        }
        if (isset($input['description'])) {
            $updateFields[] = 'description = ?';
            $updateValues[] = $input['description'];
        }
        if (isset($input['price'])) {
            $updateFields[] = 'price = ?';
            $updateValues[] = $input['price'];
        }
        if (isset($input['duration'])) {
            $updateFields[] = 'duration = ?';
            $updateValues[] = $input['duration'];
        }
        if (isset($input['min_duration'])) {
            $updateFields[] = 'min_duration = ?';
            $updateValues[] = $input['min_duration'];
        }
        if (isset($input['max_duration'])) {
            $updateFields[] = 'max_duration = ?';
            $updateValues[] = $input['max_duration'];
        }
        if (isset($input['base_price'])) {
            $updateFields[] = 'base_price = ?';
            $updateValues[] = $input['base_price'];
        }
        if (isset($input['areas'])) {
            $updateFields[] = 'areas = ?';
            $updateValues[] = json_encode($input['areas']);
        }
        if (isset($input['features'])) {
            $updateFields[] = 'features = ?';
            $updateValues[] = json_encode($input['features']);
        }
        if (isset($input['category'])) {
            $updateFields[] = 'category = ?';
            $updateValues[] = $input['category'];
        }
        
        if (empty($updateFields)) {
            echo json_encode([
                'success' => false,
                'message' => 'No fields to update'
            ]);
            exit;
        }
        
        $updateValues[] = $serviceId;
        
        $stmt = $pdo->prepare("UPDATE services SET " . implode(', ', $updateFields) . " WHERE id = ?");
        $stmt->execute($updateValues);
        
        echo json_encode([
            'success' => true,
            'message' => 'Service updated successfully'
        ]);
        
    } elseif ($method == 'DELETE') {
        // Delete service
        $serviceId = $input['service_id'] ?? 0;
        
        $stmt = $pdo->prepare("DELETE FROM services WHERE id = ?");
        $stmt->execute([$serviceId]);
        
        echo json_encode([
            'success' => true,
            'message' => 'Service deleted successfully'
        ]);
    }
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Server error: ' . $e->getMessage()
    ]);
}
?>