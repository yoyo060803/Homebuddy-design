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
    $requiredFields = ['name', 'email', 'message'];
    foreach ($requiredFields as $field) {
        if (!isset($input[$field]) || empty(trim($input[$field]))) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'error' => "Field '{$field}' is required"
            ]);
            exit();
        }
    }
    
    try {
        // Send email to admin using SendGrid
        $admin_email = 'arnav@myhomebuddy.ca';
        $customer_name = htmlspecialchars($input['name']);
        $customer_email = htmlspecialchars($input['email']);
        $customer_phone = htmlspecialchars($input['phone'] ?? 'Not provided');
        $subject_line = htmlspecialchars($input['subject'] ?? 'General Inquiry');
        $message_content = htmlspecialchars($input['message']);
        
        $subject = "Contact Form Submission from {$customer_name}";
        $html_body = "
            <h2 style='color: #1e40af;'>New Contact Form Submission</h2>
            <p>A new message has been received through the website contact form:</p>
            
            <div style='background: #f3f4f6; padding: 20px; margin: 15px 0; border-radius: 8px;'>
                <h3 style='margin-top: 0;'>Customer Details:</h3>
                <p><strong>Name:</strong> {$customer_name}</p>
                <p><strong>Email:</strong> {$customer_email}</p>
                <p><strong>Phone:</strong> {$customer_phone}</p>
                <p><strong>Subject:</strong> {$subject_line}</p>
            </div>
            
            <div style='background: #fef3c7; padding: 15px; margin: 15px 0; border-radius: 8px; border-left: 4px solid #f59e0b;'>
                <h3 style='color: #92400e; margin-top: 0;'>Message:</h3>
                <p style='color: #92400e; white-space: pre-wrap;'>{$message_content}</p>
            </div>
            
            <p style='margin-top: 20px;'>
                <strong>Reply to:</strong> <a href='mailto:{$customer_email}'>{$customer_email}</a>
            </p>
            
            <hr style='margin: 20px 0;'>
            <p style='color: #6b7280; font-size: 12px;'>
                This message was sent through the HomeBuddy Services contact form.<br>
                Website: <a href='https://myhomebuddy.ca'>https://myhomebuddy.ca</a>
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
            'from' => ['email' => 'no.reply@myhomebuddy.ca', 'name' => 'HomeBuddy Services Contact Form'],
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
                'message' => 'Message sent successfully! We\'ll get back to you within 24 hours.'
            ]);
        } else {
            error_log("SendGrid error: HTTP {$httpCode}, Response: {$response}");
            echo json_encode([
                'success' => false,
                'error' => 'Failed to send message. Please try again or contact us directly.'
            ]);
        }
        
    } catch (Exception $e) {
        error_log("Contact form error: " . $e->getMessage());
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