<?php
/**
 * Simple API Test File
 * Upload this to test if PHP backend is working
 * Access: https://myhomebuddy.ca/test-api.php
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Test response
$response = [
    'success' => true,
    'message' => '✅ PHP backend is working!',
    'timestamp' => date('Y-m-d H:i:s'),
    'server' => $_SERVER['SERVER_NAME'],
    'php_version' => phpversion(),
    'test_endpoints' => [
        'admin_services' => 'https://myhomebuddy.ca/admin/services',
        'available_slots' => 'https://myhomebuddy.ca/available-slots?date=2025-01-15',
        'bookings' => 'https://myhomebuddy.ca/bookings',
        'coupons' => 'https://myhomebuddy.ca/coupons'
    ],
    'instructions' => [
        '1. If you see this JSON, PHP is working',
        '2. Now test: https://myhomebuddy.ca/admin/services',
        '3. Check your booking form loads services',
        '4. Verify no 404 or HTML errors in console'
    ]
];

echo json_encode($response, JSON_PRETTY_PRINT);
?>
