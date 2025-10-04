<?php
/**
 * Coupon Management API for HomeBuddy Services
 * Handles coupon creation, validation, and usage tracking
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: https://myhomebuddy.ca');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database connection
require_once 'db-config.php';

// Get request method and parse request
$method = $_SERVER['REQUEST_METHOD'];
$request_uri = $_SERVER['REQUEST_URI'];
$path_parts = explode('/', trim(parse_url($request_uri, PHP_URL_PATH), '/'));

// Helper function to get JSON input
function getJsonInput() {
    return json_decode(file_get_contents('php://input'), true);
}

// Helper function to send JSON response
function sendResponse($data, $code = 200) {
    http_response_code($code);
    echo json_encode($data);
    exit();
}

// Helper function to generate UUID
function generateUUID() {
    return sprintf('%04x%04x-%04x-%04x-%04x-%04x%04x%04x',
        mt_rand(0, 0xffff), mt_rand(0, 0xffff),
        mt_rand(0, 0xffff),
        mt_rand(0, 0x0fff) | 0x4000,
        mt_rand(0, 0x3fff) | 0x8000,
        mt_rand(0, 0xffff), mt_rand(0, 0xffff), mt_rand(0, 0xffff)
    );
}

try {
    // Route handling
    switch ($method) {
        
        // GET /api/coupons - List all coupons
        case 'GET':
            if (strpos($request_uri, '/api/coupons') !== false && !preg_match('/\/api\/coupons\/\w+/', $request_uri)) {
                $stmt = $pdo->query("SELECT * FROM coupons ORDER BY created_at DESC");
                $coupons = $stmt->fetchAll(PDO::FETCH_ASSOC);
                
                // Convert string booleans to actual booleans
                foreach ($coupons as &$coupon) {
                    $coupon['active'] = (bool)$coupon['active'];
                    $coupon['discount_percentage'] = (float)$coupon['discount_percentage'];
                    $coupon['usage_limit'] = (int)$coupon['usage_limit'];
                    $coupon['times_used'] = (int)$coupon['times_used'];
                }
                
                sendResponse($coupons);
            }
            break;
        
        // POST /api/coupons - Create coupon
        case 'POST':
            // Check for validation request (either path or query parameter)
            if (strpos($request_uri, '/api/coupons/validate') !== false || isset($_GET['action']) && $_GET['action'] === 'validate') {
                // Validate coupon
                $input = getJsonInput();
                $code = strtoupper($input['code'] ?? '');
                $total_amount = floatval($input['total_amount'] ?? 0);
                
                if (empty($code)) {
                    sendResponse(['valid' => false, 'message' => 'Coupon code is required'], 400);
                }
                
                // Get coupon from database
                $stmt = $pdo->prepare("SELECT * FROM coupons WHERE code = ? LIMIT 1");
                $stmt->execute([$code]);
                $coupon = $stmt->fetch(PDO::FETCH_ASSOC);
                
                if (!$coupon) {
                    sendResponse([
                        'valid' => false,
                        'message' => 'Invalid coupon code'
                    ]);
                }
                
                // Check if active
                if (!$coupon['active']) {
                    sendResponse([
                        'valid' => false,
                        'message' => 'This coupon is no longer active'
                    ]);
                }
                
                // Check usage limit
                if ($coupon['times_used'] >= $coupon['usage_limit']) {
                    sendResponse([
                        'valid' => false,
                        'message' => 'This coupon has reached its usage limit'
                    ]);
                }
                
                // Calculate discount
                $discount_percentage = floatval($coupon['discount_percentage']);
                $discount_amount = ($total_amount * $discount_percentage) / 100;
                $final_amount = $total_amount - $discount_amount;
                
                sendResponse([
                    'valid' => true,
                    'message' => $discount_percentage . '% discount applied!',
                    'discount_percentage' => $discount_percentage,
                    'discount_amount' => round($discount_amount, 2),
                    'final_amount' => round($final_amount, 2)
                ]);
                
            } else {
                // Create new coupon
                $input = getJsonInput();
                
                $code = strtoupper($input['code'] ?? '');
                $discount_percentage = floatval($input['discount_percentage'] ?? 0);
                $usage_limit = intval($input['usage_limit'] ?? 0);
                $active = isset($input['active']) ? (bool)$input['active'] : true;
                
                // Validation
                if (empty($code)) {
                    sendResponse(['error' => 'Coupon code is required'], 400);
                }
                if ($discount_percentage <= 0 || $discount_percentage > 100) {
                    sendResponse(['error' => 'Discount percentage must be between 1 and 100'], 400);
                }
                if ($usage_limit <= 0) {
                    sendResponse(['error' => 'Usage limit must be greater than 0'], 400);
                }
                
                // Check if code already exists
                $stmt = $pdo->prepare("SELECT id FROM coupons WHERE code = ? LIMIT 1");
                $stmt->execute([$code]);
                if ($stmt->fetch()) {
                    sendResponse(['detail' => 'Coupon code already exists'], 400);
                }
                
                // Insert coupon
                $id = generateUUID();
                $created_at = date('Y-m-d H:i:s');
                
                $stmt = $pdo->prepare("
                    INSERT INTO coupons (id, code, discount_percentage, usage_limit, times_used, active, created_at)
                    VALUES (?, ?, ?, ?, 0, ?, ?)
                ");
                $stmt->execute([$id, $code, $discount_percentage, $usage_limit, $active ? 1 : 0, $created_at]);
                
                sendResponse([
                    'id' => $id,
                    'code' => $code,
                    'discount_percentage' => $discount_percentage,
                    'usage_limit' => $usage_limit,
                    'times_used' => 0,
                    'active' => $active,
                    'created_at' => $created_at
                ], 201);
            }
            break;
        
        // PUT /api/coupons/{id} - Update coupon
        case 'PUT':
            if (preg_match('/\/api\/coupons\/([a-f0-9-]+)/', $request_uri, $matches)) {
                $coupon_id = $matches[1];
                $input = getJsonInput();
                
                // Build update query
                $updates = [];
                $params = [];
                
                if (isset($input['discount_percentage'])) {
                    $updates[] = "discount_percentage = ?";
                    $params[] = floatval($input['discount_percentage']);
                }
                if (isset($input['usage_limit'])) {
                    $updates[] = "usage_limit = ?";
                    $params[] = intval($input['usage_limit']);
                }
                if (isset($input['active'])) {
                    $updates[] = "active = ?";
                    $params[] = $input['active'] ? 1 : 0;
                }
                
                if (empty($updates)) {
                    sendResponse(['error' => 'No fields to update'], 400);
                }
                
                $params[] = $coupon_id;
                
                $sql = "UPDATE coupons SET " . implode(', ', $updates) . " WHERE id = ?";
                $stmt = $pdo->prepare($sql);
                $stmt->execute($params);
                
                if ($stmt->rowCount() === 0) {
                    sendResponse(['error' => 'Coupon not found or no changes made'], 404);
                }
                
                sendResponse(['success' => true, 'message' => 'Coupon updated successfully']);
            }
            break;
        
        // DELETE /api/coupons/{id} - Delete coupon
        case 'DELETE':
            if (preg_match('/\/api\/coupons\/([a-f0-9-]+)/', $request_uri, $matches)) {
                $coupon_id = $matches[1];
                
                $stmt = $pdo->prepare("DELETE FROM coupons WHERE id = ?");
                $stmt->execute([$coupon_id]);
                
                if ($stmt->rowCount() === 0) {
                    sendResponse(['error' => 'Coupon not found'], 404);
                }
                
                sendResponse(['success' => true, 'message' => 'Coupon deleted successfully']);
            }
            break;
        
        default:
            sendResponse(['error' => 'Method not allowed'], 405);
    }
    
} catch (PDOException $e) {
    error_log("Database error in coupons.php: " . $e->getMessage());
    sendResponse(['error' => 'Database error: ' . $e->getMessage()], 500);
} catch (Exception $e) {
    error_log("Error in coupons.php: " . $e->getMessage());
    sendResponse(['error' => 'Server error: ' . $e->getMessage()], 500);
}
?>
