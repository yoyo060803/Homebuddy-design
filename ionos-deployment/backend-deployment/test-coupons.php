<?php
/**
 * Test script for coupon functionality
 * Access: https://myhomebuddy.ca/api/test-coupons.php
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once 'db-config.php';

$results = [
    'tests' => [],
    'database' => [],
    'coupons' => []
];

try {
    // Test 1: Database connection
    $results['tests'][] = [
        'test' => 'Database Connection',
        'status' => 'PASSED',
        'message' => 'Connected to database: ' . $pdo->getAttribute(PDO::ATTR_CONNECTION_STATUS)
    ];
    
    // Test 2: Check if coupons table exists
    $stmt = $pdo->query("SHOW TABLES LIKE 'coupons'");
    $tableExists = $stmt->rowCount() > 0;
    
    if ($tableExists) {
        $results['tests'][] = [
            'test' => 'Coupons Table',
            'status' => 'PASSED',
            'message' => 'Coupons table exists'
        ];
        
        // Get table structure
        $stmt = $pdo->query("DESCRIBE coupons");
        $columns = $stmt->fetchAll(PDO::FETCH_ASSOC);
        $results['database']['coupons_columns'] = $columns;
        
        // Get all coupons
        $stmt = $pdo->query("SELECT * FROM coupons ORDER BY created_at DESC");
        $coupons = $stmt->fetchAll(PDO::FETCH_ASSOC);
        $results['coupons'] = $coupons;
        $results['coupon_count'] = count($coupons);
        
    } else {
        $results['tests'][] = [
            'test' => 'Coupons Table',
            'status' => 'FAILED',
            'message' => 'Coupons table does NOT exist! You need to run CREATE_COUPONS_TABLE_SAFE.sql'
        ];
    }
    
    // Test 3: Check bookings table columns
    $stmt = $pdo->query("SHOW TABLES LIKE 'bookings'");
    if ($stmt->rowCount() > 0) {
        $stmt = $pdo->query("DESCRIBE bookings");
        $columns = $stmt->fetchAll(PDO::FETCH_ASSOC);
        $columnNames = array_column($columns, 'Field');
        
        $requiredColumns = ['coupon_code', 'discount_amount', 'final_cost'];
        $missingColumns = array_diff($requiredColumns, $columnNames);
        
        if (empty($missingColumns)) {
            $results['tests'][] = [
                'test' => 'Bookings Table Columns',
                'status' => 'PASSED',
                'message' => 'All required columns exist in bookings table'
            ];
        } else {
            $results['tests'][] = [
                'test' => 'Bookings Table Columns',
                'status' => 'FAILED',
                'message' => 'Missing columns: ' . implode(', ', $missingColumns)
            ];
        }
        
        $results['database']['bookings_columns'] = $columns;
    }
    
    // Test 4: Test coupon creation
    $testCode = 'TEST' . rand(1000, 9999);
    $stmt = $pdo->prepare("
        INSERT INTO coupons (id, code, discount_percentage, usage_limit, times_used, active, created_at)
        VALUES (?, ?, ?, ?, 0, 1, NOW())
    ");
    
    $testId = sprintf('%04x%04x-%04x-%04x-%04x-%04x%04x%04x',
        mt_rand(0, 0xffff), mt_rand(0, 0xffff),
        mt_rand(0, 0xffff),
        mt_rand(0, 0x0fff) | 0x4000,
        mt_rand(0, 0x3fff) | 0x8000,
        mt_rand(0, 0xffff), mt_rand(0, 0xffff), mt_rand(0, 0xffff)
    );
    
    $stmt->execute([$testId, $testCode, 10.00, 100]);
    
    // Verify it was created
    $stmt = $pdo->prepare("SELECT * FROM coupons WHERE code = ?");
    $stmt->execute([$testCode]);
    $testCoupon = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($testCoupon) {
        $results['tests'][] = [
            'test' => 'Coupon Creation',
            'status' => 'PASSED',
            'message' => 'Test coupon created successfully',
            'coupon' => $testCoupon
        ];
        
        // Clean up test coupon
        $stmt = $pdo->prepare("DELETE FROM coupons WHERE code = ?");
        $stmt->execute([$testCode]);
    } else {
        $results['tests'][] = [
            'test' => 'Coupon Creation',
            'status' => 'FAILED',
            'message' => 'Failed to create test coupon'
        ];
    }
    
    // Summary
    $passedTests = count(array_filter($results['tests'], function($t) { return $t['status'] === 'PASSED'; }));
    $totalTests = count($results['tests']);
    
    $results['summary'] = [
        'total_tests' => $totalTests,
        'passed' => $passedTests,
        'failed' => $totalTests - $passedTests,
        'status' => $passedTests === $totalTests ? '✅ ALL TESTS PASSED' : '⚠️ SOME TESTS FAILED'
    ];
    
} catch (PDOException $e) {
    $results['error'] = $e->getMessage();
    $results['summary'] = [
        'status' => '❌ ERROR',
        'message' => 'Database error occurred'
    ];
}

echo json_encode($results, JSON_PRETTY_PRINT);
?>
