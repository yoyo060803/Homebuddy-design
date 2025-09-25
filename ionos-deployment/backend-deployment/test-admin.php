<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

echo "Testing Admin APIs...\n\n";

// Test 1: Services API
echo "1. Testing Services API:\n";
try {
    $host = 'db5018688874.hosting-data.io';
    $username = 'dbu5179208';
    $password = 'Iam@best06';
    $database = 'dbs14799011';
    
    $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    $stmt = $pdo->prepare("SELECT * FROM services ORDER BY id");
    $stmt->execute();
    $services = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "   ✅ Found " . count($services) . " services\n";
    
    foreach ($services as $service) {
        echo "   - " . $service['name'] . " (ID: " . $service['id'] . ")\n";
        if ($service['areas']) {
            $areas = json_decode($service['areas'], true);
            echo "     Areas: " . (is_array($areas) ? count($areas) : 0) . " areas found\n";
        }
    }
    
} catch (Exception $e) {
    echo "   ❌ Error: " . $e->getMessage() . "\n";
}

echo "\n2. Testing Blocked Slots:\n";
try {
    $stmt = $pdo->prepare("SELECT COUNT(*) as count FROM blocked_slots");
    $stmt->execute();
    $count = $stmt->fetch(PDO::FETCH_ASSOC);
    echo "   ✅ Found " . $count['count'] . " blocked slot records\n";
    
} catch (Exception $e) {
    echo "   ❌ Error: " . $e->getMessage() . "\n";
}

echo "\n3. Testing Time Management Actions:\n";
echo "   Available actions: add_time_slot, remove_time_slot, block_date, unblock_date, get_default_slots\n";

echo "\n4. Testing Bookings:\n";
try {
    $stmt = $pdo->prepare("SELECT COUNT(*) as count, status FROM bookings GROUP BY status");
    $stmt->execute();
    $results = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (empty($results)) {
        echo "   ✅ No bookings found (normal for new setup)\n";
    } else {
        foreach ($results as $result) {
            echo "   ✅ " . $result['status'] . " bookings: " . $result['count'] . "\n";
        }
    }
    
} catch (Exception $e) {
    echo "   ❌ Error: " . $e->getMessage() . "\n";
}

echo "\nTest completed!";
?>