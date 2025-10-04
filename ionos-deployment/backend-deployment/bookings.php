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

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    // Handle booking creation
    $input = json_decode(file_get_contents('php://input'), true);
    
    try {
        $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        $booking_id = uniqid('booking_', true);
        
        // If coupon code provided, increment usage
        $coupon_code = $input['coupon_code'] ?? null;
        if ($coupon_code) {
            $couponStmt = $pdo->prepare("UPDATE coupons SET times_used = times_used + 1 WHERE code = ?");
            $couponStmt->execute([strtoupper($coupon_code)]);
        }
        
        $stmt = $pdo->prepare("
            INSERT INTO bookings (booking_id, service, customer_name, customer_email, 
                                customer_phone, service_address, service_date, service_time,
                                selected_areas, selected_sizes, duration, estimated_cost, notes, status,
                                coupon_code, discount_amount, final_cost)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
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
            'pending',
            $coupon_code,
            $input['discount_amount'] ?? 0,
            $input['final_cost'] ?? $input['estimated_cost']
        ]);
        
        // Smart time slot blocking for multi-hour bookings
        $date = $input['service_date'];
        $start_time = $input['service_time'];
        $duration = floatval($input['duration'] ?? 1.0);
        
        // Get existing blocked slots
        $stmt = $pdo->prepare("SELECT slots FROM blocked_slots WHERE date = ?");
        $stmt->execute([$date]);
        $result = $stmt->fetch(PDO::FETCH_ASSOC);
        
        $blocked_slots = [];
        if ($result && $result['slots']) {
            $blocked_slots = json_decode($result['slots'], true) ?: [];
        }
        
        // Get all available time slots to calculate consecutive blocking
        $all_time_slots = [
            '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', 
            '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
            '6:00 PM', '7:00 PM', '8:00 PM'  // Extended hours
        ];
        
        // Find the starting time index
        $start_index = array_search($start_time, $all_time_slots);
        
        if ($start_index !== false) {
            // Calculate how many consecutive slots to block based on duration
            $slots_to_block = max(1, ceil($duration)); // At least 1 slot, round up for partial hours
            
            $slots_blocked = [];
            
            // Block consecutive time slots
            for ($i = 0; $i < $slots_to_block; $i++) {
                $slot_index = $start_index + $i;
                
                // Make sure we don't go beyond available slots
                if ($slot_index < count($all_time_slots)) {
                    $time_slot = $all_time_slots[$slot_index];
                    
                    if (!in_array($time_slot, $blocked_slots)) {
                        $blocked_slots[] = $time_slot;
                        $slots_blocked[] = $time_slot;
                    }
                }
            }
            
            // Update blocked slots in database
            if ($result) {
                $stmt = $pdo->prepare("UPDATE blocked_slots SET slots = ? WHERE date = ?");
                $stmt->execute([json_encode($blocked_slots), $date]);
            } else {
                $stmt = $pdo->prepare("INSERT INTO blocked_slots (date, slots) VALUES (?, ?)");
                $stmt->execute([$date, json_encode($blocked_slots)]);
            }
            
            error_log("Auto-blocked slots for {$duration}h booking starting at {$start_time}: " . implode(', ', $slots_blocked));
        }
        
        // Send immediate notification email to admin
        try {
            // Prepare admin notification email
            $admin_email = 'arnav@myhomebuddy.ca';
            $service_areas = '';
            
            if (!empty($input['selected_areas'])) {
                $areas = $input['selected_areas'];
                $sizes = $input['selected_sizes'] ?? [];
                
                $area_details = [];
                foreach ($areas as $area_id) {
                    $size = $sizes[$area_id] ?? 'Not specified';
                    $area_name = ucwords(str_replace('-', ' ', $area_id));
                    $area_details[] = "$area_name ($size)";
                }
                $service_areas = implode(', ', $area_details);
            }
            
            $admin_subject = "🔔 New Booking Received - Action Required";
            $admin_body = "
                <h2 style='color: #1e40af;'>New Booking Notification</h2>
                <p>A new booking has been received and requires your review:</p>
                
                <div style='background: #f3f4f6; padding: 20px; margin: 15px 0; border-radius: 8px;'>
                    <h3 style='margin-top: 0;'>Booking Details:</h3>
                    <p><strong>Booking ID:</strong> $booking_id</p>
                    <p><strong>Service:</strong> {$input['service']}</p>
                    <p><strong>Customer:</strong> {$input['customer_name']}</p>
                    <p><strong>Email:</strong> {$input['customer_email']}</p>
                    <p><strong>Phone:</strong> {$input['customer_phone']}</p>
                    <p><strong>Address:</strong> {$input['service_address']}</p>
                    <p><strong>Date & Time:</strong> {$input['service_date']} at {$input['service_time']}</p>
                    " . (!empty($service_areas) ? "<p><strong>Areas:</strong> $service_areas</p>" : "") . "
                    <p><strong>Duration:</strong> {$input['duration']} hours</p>
                    <p><strong>Estimated Cost:</strong> $" . number_format($input['estimated_cost'], 2) . "</p>
                    " . (!empty($input['notes']) ? "<p><strong>Customer Notes:</strong> {$input['notes']}</p>" : "") . "
                </div>
                
                <div style='background: #fef3c7; padding: 15px; margin: 15px 0; border-radius: 8px; border-left: 4px solid #f59e0b;'>
                    <h3 style='color: #92400e; margin-top: 0;'>Action Required:</h3>
                    <p style='color: #92400e;'>Please log into the admin panel to <strong>confirm or cancel</strong> this booking.</p>
                    <p style='color: #92400e;'>The customer is waiting for your confirmation.</p>
                </div>
                
                <p style='margin-top: 20px;'>
                    <a href='https://myhomebuddy.ca/admin' style='background: #1e40af; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;'>
                        Go to Admin Panel
                    </a>
                </p>
                
                <hr style='margin: 20px 0;'>
                <p style='color: #6b7280; font-size: 12px;'>
                    This is an automated notification from HomeBuddy Services.<br>
                    Admin Panel: <a href='https://myhomebuddy.ca/admin'>https://myhomebuddy.ca/admin</a>
                </p>
            ";
            
            // Send admin notification using SendGrid
            $ch = curl_init();
            curl_setopt($ch, CURLOPT_URL, 'https://api.sendgrid.com/v3/mail/send');
            curl_setopt($ch, CURLOPT_POST, 1);
            curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
                'personalizations' => [[
                    'to' => [['email' => $admin_email]],
                    'subject' => $admin_subject
                ]],
                'from' => ['email' => 'no.reply@myhomebuddy.ca', 'name' => 'HomeBuddy Services'],
                'content' => [[
                    'type' => 'text/html',
                    'value' => $admin_body
                ]]
            ]));
            curl_setopt($ch, CURLOPT_HTTPHEADER, [
                'Authorization: Bearer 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',
                'Content-Type: application/json'
            ]);
            curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
            
            $response = curl_exec($ch);
            $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
            curl_close($ch);
            
            if ($httpCode == 202) {
                error_log("✅ Admin notification sent successfully for booking: $booking_id");
            } else {
                error_log("❌ Failed to send admin notification for booking: $booking_id. Response: $response");
            }
            
        } catch (Exception $e) {
            error_log("❌ Error sending admin notification: " . $e->getMessage());
        }
        
        echo json_encode([
            'booking_id' => $booking_id,
            'status' => 'pending',
            'message' => 'Booking request submitted successfully! We will review and confirm your booking shortly.'
        ]);
        
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Server error: ' . $e->getMessage()]);
    }
    
} else {
    // GET request - return all bookings (for admin)
    try {
        $pdo = new PDO("mysql:host=$host;dbname=$database;charset=utf8mb4", $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        $stmt = $pdo->prepare("SELECT * FROM bookings ORDER BY created_at DESC LIMIT 1000");
        $stmt->execute();
        $bookings = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        echo json_encode($bookings);
        
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['error' => 'Server error: ' . $e->getMessage()]);
    }
}
?>