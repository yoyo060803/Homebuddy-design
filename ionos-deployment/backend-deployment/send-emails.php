<?php
// SendGrid Email Handler for HomeBuddy Services
// Updated with new API key

function sendBookingEmails($bookingData) {
    $apiKey = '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';
    $fromEmail = 'no.reply@myhomebuddy.ca';
    $adminEmail = 'arnav@myhomebuddy.ca';
    
    // Customer confirmation email
    $customerSubject = "Booking Confirmed - {$bookingData['service']} on {$bookingData['service_date']}";
    $customerContent = "
    <html>
    <body style='font-family: Arial, sans-serif; color: #333;'>
        <div style='max-width: 600px; margin: 0 auto; padding: 20px;'>
            <h2 style='color: #D97706;'>Booking Confirmation - HomeBuddy Services</h2>
            
            <p>Dear {$bookingData['customer_name']},</p>
            
            <p>Your HomeBuddy Services booking has been confirmed!</p>
            
            <div style='background: #FEF3C7; padding: 15px; border-radius: 8px; margin: 20px 0;'>
                <h3 style='margin-top: 0; color: #92400E;'>Booking Details:</h3>
                <p><strong>Service:</strong> {$bookingData['service']}</p>
                <p><strong>Date:</strong> {$bookingData['service_date']}</p>
                <p><strong>Time:</strong> {$bookingData['service_time']}</p>
                <p><strong>Duration:</strong> {$bookingData['duration']} hour(s)</p>
                <p><strong>Address:</strong> {$bookingData['service_address']}</p>
                <p><strong>Estimated Cost:</strong> \${$bookingData['estimated_cost']}</p>
                <p><strong>Booking ID:</strong> {$bookingData['booking_id']}</p>
            </div>
            
            <p>Our professional team will arrive at the scheduled time. If you have any questions or need to reschedule, please contact us at support@myhomebuddy.ca or call (778) 710-4574.</p>
            
            <p>Thank you for choosing HomeBuddy Services!</p>
            
            <p style='margin-top: 30px; font-size: 12px; color: #666;'>
                HomeBuddy Services<br>
                Vancouver, BC<br>
                support@myhomebuddy.ca<br>
                (778) 710-4574
            </p>
        </div>
    </body>
    </html>";
    
    // Admin notification email
    $adminSubject = "New Service Booking - {$bookingData['service']}";
    $adminContent = "
    <html>
    <body style='font-family: Arial, sans-serif; color: #333;'>
        <div style='max-width: 600px; margin: 0 auto; padding: 20px;'>
            <h2 style='color: #DC2626;'>New Booking Received - HomeBuddy Services</h2>
            
            <div style='background: #FEE2E2; padding: 15px; border-radius: 8px; margin: 20px 0;'>
                <h3 style='margin-top: 0; color: #991B1B;'>Booking Details:</h3>
                <p><strong>Booking ID:</strong> {$bookingData['booking_id']}</p>
                <p><strong>Service:</strong> {$bookingData['service']}</p>
                <p><strong>Date:</strong> {$bookingData['service_date']}</p>
                <p><strong>Time:</strong> {$bookingData['service_time']}</p>
                <p><strong>Duration:</strong> {$bookingData['duration']} hour(s)</p>
                <p><strong>Estimated Cost:</strong> \${$bookingData['estimated_cost']}</p>
            </div>
            
            <div style='background: #E0F2FE; padding: 15px; border-radius: 8px; margin: 20px 0;'>
                <h3 style='margin-top: 0; color: #0C4A6E;'>Customer Information:</h3>
                <p><strong>Name:</strong> {$bookingData['customer_name']}</p>
                <p><strong>Email:</strong> {$bookingData['customer_email']}</p>
                <p><strong>Phone:</strong> {$bookingData['customer_phone']}</p>
                <p><strong>Address:</strong> {$bookingData['service_address']}</p>
                <p><strong>Notes:</strong> " . ($bookingData['notes'] ?: 'None') . "</p>
            </div>
            
            <p>Please contact the customer to confirm service details and schedule.</p>
        </div>
    </body>
    </html>";
    
    // Send emails using cURL to SendGrid API
    $results = [];
    
    // Send customer email
    $results['customer'] = sendEmailViaSendGrid($apiKey, $fromEmail, $bookingData['customer_email'], $customerSubject, $customerContent);
    
    // Send admin email
    $results['admin'] = sendEmailViaSendGrid($apiKey, $fromEmail, $adminEmail, $adminSubject, $adminContent);
    
    return $results;
}

function sendEmailViaSendGrid($apiKey, $fromEmail, $toEmail, $subject, $content) {
    $url = 'https://api.sendgrid.com/v3/mail/send';
    
    $data = [
        'personalizations' => [
            [
                'to' => [
                    ['email' => $toEmail]
                ]
            ]
        ],
        'from' => ['email' => $fromEmail],
        'subject' => $subject,
        'content' => [
            [
                'type' => 'text/html',
                'value' => $content
            ]
        ]
    ];
    
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $url);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Authorization: Bearer ' . $apiKey,
        'Content-Type: application/json'
    ]);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    
    return [
        'success' => $httpCode >= 200 && $httpCode < 300,
        'http_code' => $httpCode,
        'response' => $response
    ];
}
?>