<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// Database configuration - Test connection
$host = 'db5018688874.hosting-data.io';
$username = 'dbu5179208';
$password = 'Iam@best06';
$database = 'dbs14799011';

try {
    echo "Testing database connection...\n";
    
    $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    echo "✅ Database connection successful!\n";
    
    // Test tables exist
    $stmt = $pdo->query("SHOW TABLES");
    $tables = $stmt->fetchAll(PDO::FETCH_COLUMN);
    
    echo "📋 Tables found: " . implode(', ', $tables) . "\n";
    
    // Test services table
    if (in_array('services', $tables)) {
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM services");
        $count = $stmt->fetch(PDO::FETCH_ASSOC);
        echo "🔧 Services in database: " . $count['count'] . "\n";
    }
    
    // Test bookings table
    if (in_array('bookings', $tables)) {
        $stmt = $pdo->query("SELECT COUNT(*) as count FROM bookings");
        $count = $stmt->fetch(PDO::FETCH_ASSOC);
        echo "📝 Bookings in database: " . $count['count'] . "\n";
    }
    
    echo json_encode([
        'success' => true,
        'message' => 'Database connection working',
        'tables' => $tables
    ]);
    
} catch (Exception $e) {
    echo "❌ Database connection failed: " . $e->getMessage() . "\n";
    
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Database connection failed: ' . $e->getMessage()
    ]);
}
?>