<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    
    // Validate required fields
    $requiredFields = ['name', 'email', 'phone', 'services'];
    foreach ($requiredFields as $field) {
        if (!isset($input[$field]) || empty($input[$field])) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'error' => "Field '{$field}' is required"
            ]);
            exit();
        }
    }
    
    // Validate services array
    if (!is_array($input['services']) || count($input['services']) === 0) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'error' => 'Please select at least one service'
        ]);
        exit();
    }
    
    try {
        // Send email to admin using SendGrid
        $admin_email = 'arnav@myhomebuddy.ca';
        $customer_name = htmlspecialchars($input['name']);
        $customer_email = htmlspecialchars($input['email']);
        $customer_phone = htmlspecialchars($input['phone']);
        $customer_address = htmlspecialchars($input['address'] ?? 'Not provided');
        $services = $input['services'];
        $property_type = htmlspecialchars($input['propertyType'] ?? 'Not specified');
        $property_size = htmlspecialchars($input['propertySize'] ?? 'Not specified');
        $frequency = htmlspecialchars($input['frequency'] ?? 'Not specified');
        $urgency = htmlspecialchars($input['urgency'] ?? 'Not specified');
        $budget = htmlspecialchars($input['budget'] ?? 'Not specified');
        $additional_info = htmlspecialchars($input['additionalInfo'] ?? '');
        
        // Format services list
        $services_list = '';
        foreach ($services as $service) {
            $services_list .= "<li>" . htmlspecialchars($service) . "</li>";
        }
        
        $subject = "🎯 New Quote Request from {$customer_name}";
        $html_body = "
            <h2 style='color: #1e40af;'>New Quote Request Received</h2>
            <p>A new quote request has been submitted through the website:</p>
            
            <div style='background: #f3f4f6; padding: 20px; margin: 15px 0; border-radius: 8px;'>
                <h3 style='margin-top: 0;'>Customer Information:</h3>
                <p><strong>Name:</strong> {$customer_name}</p>
                <p><strong>Email:</strong> {$customer_email}</p>
                <p><strong>Phone:</strong> {$customer_phone}</p>
                <p><strong>Address:</strong> {$customer_address}</p>
            </div>
            
            <div style='background: #e0f2fe; padding: 20px; margin: 15px 0; border-radius: 8px; border-left: 4px solid #0277bd;'>
                <h3 style='color: #01579b; margin-top: 0;'>Requested Services:</h3>
                <ul style='color: #01579b; margin: 0; padding-left: 20px;'>
                    {$services_list}
                </ul>
            </div>
            
            <div style='background: #f1f8e9; padding: 20px; margin: 15px 0; border-radius: 8px; border-left: 4px solid #689f38;'>
                <h3 style='color: #33691e; margin-top: 0;'>Project Details:</h3>
                <p style='color: #33691e;'><strong>Property Type:</strong> {$property_type}</p>
                <p style='color: #33691e;'><strong>Property Size:</strong> {$property_size}</p>
                <p style='color: #33691e;'><strong>Service Frequency:</strong> {$frequency}</p>
                <p style='color: #33691e;'><strong>Timeline:</strong> {$urgency}</p>
                <p style='color: #33691e;'><strong>Budget Range:</strong> {$budget}</p>
                " . (!empty($additional_info) ? "<p style='color: #33691e;'><strong>Additional Information:</strong><br>{$additional_info}</p>" : "") . "
            </div>
            
            <div style='background: #fff3e0; padding: 15px; margin: 15px 0; border-radius: 8px; border-left: 4px solid #ff9800;'>
                <h3 style='color: #e65100; margin-top: 0;'>Next Steps:</h3>
                <p style='color: #e65100;'>Please review the request and provide a detailed quote within 24 hours.</p>
                <p style='color: #e65100;'>Contact the customer directly at <a href='mailto:{$customer_email}'>{$customer_email}</a> or <a href='tel:{$customer_phone}'>{$customer_phone}</a></p>
            </div>
            
            <p style='margin-top: 20px;'>
                <a href='https://myhomebuddy.ca/admin' style='background: #1e40af; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;'>
                    Go to Admin Panel
                </a>
            </p>
            
            <hr style='margin: 20px 0;'>
            <p style='color: #6b7280; font-size: 12px;'>
                This is an automated quote request from HomeBuddy Services.<br>
                Website: <a href='https://myhomebuddy.ca'>https://myhomebuddy.ca</a><br>
                Reply directly to the customer: <a href='mailto:{$customer_email}'>{$customer_email}</a>
            </p>
        ";
        
        // Send email using SendGrid
        $ch = curl_init();
        curl_setopt($ch, CURLOPT_URL, 'https://api.sendgrid.com/v3/mail/send');
        curl_setopt($ch, CURLOPT_POST, 1);
        curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
            'personalizations' => [[
                'to' => [['email' => $admin_email]],
                'subject' => $subject
            ]],
            'from' => ['email' => 'no.reply@myhomebuddy.ca', 'name' => 'HomeBuddy Services Quote System'],
            'content' => [[
                'type' => 'text/html',
                'value' => $html_body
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
            echo json_encode([
                'success' => true,
                'message' => 'Quote request submitted successfully! We\'ll get back to you within 24 hours with a detailed estimate.'
            ]);
        } else {
            error_log("SendGrid error for quote request: HTTP {$httpCode}, Response: {$response}");
            echo json_encode([
                'success' => false,
                'error' => 'Failed to send quote request. Please try again or contact us directly at (672) 667-5355.'
            ]);
        }
        
    } catch (Exception $e) {
        error_log("Quote request error: " . $e->getMessage());
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'error' => 'Server error. Please try again later.'
        ]);
    }
    
} else {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
}
?>