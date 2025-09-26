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
            
            <p>Our professional team will arrive at the scheduled time. If you have any questions or need to reschedule, please contact us at support@myhomebuddy.ca or call (672) 667-5355.</p>
            
            <p>Thank you for choosing HomeBuddy Services!</p>
            
            <p style='margin-top: 30px; font-size: 12px; color: #666;'>
                HomeBuddy Services<br>
                Vancouver, BC<br>
                support@myhomebuddy.ca<br>
                (672) 667-5355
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

// New function for sending confirmation email (when admin confirms booking)
function sendConfirmationEmail($bookingData) {
    $apiKey = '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';
    $fromEmail = 'no.reply@myhomebuddy.ca';
    
    $subject = "Booking Confirmed - {$bookingData['service']} on {$bookingData['service_date']}";
    $content = "
    <html>
    <body style='font-family: Arial, sans-serif; color: #333;'>
        <div style='max-width: 600px; margin: 0 auto; padding: 20px;'>
            <h2 style='color: #059669;'>🎉 Your Booking is Confirmed! - HomeBuddy Services</h2>
            
            <p>Dear {$bookingData['customer_name']},</p>
            
            <p>Great news! Your HomeBuddy Services booking has been <strong>confirmed</strong> by our team!</p>
            
            <div style='background: #D1FAE5; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #059669;'>
                <h3 style='margin-top: 0; color: #047857;'>✅ Confirmed Booking Details:</h3>
                <p><strong>Service:</strong> {$bookingData['service']}</p>
                <p><strong>Date:</strong> {$bookingData['service_date']}</p>
                <p><strong>Time:</strong> {$bookingData['service_time']}</p>
                <p><strong>Duration:</strong> {$bookingData['duration']} hour(s)</p>
                <p><strong>Address:</strong> {$bookingData['service_address']}</p>
                <p><strong>Estimated Cost:</strong> \${$bookingData['estimated_cost']}</p>
                <p><strong>Booking ID:</strong> {$bookingData['booking_id']}</p>
            </div>
            
            " . ($bookingData['admin_notes'] ? "
            <div style='background: #FEF3C7; padding: 15px; border-radius: 8px; margin: 20px 0;'>
                <h4 style='margin-top: 0; color: #92400E;'>📝 Additional Notes from Our Team:</h4>
                <p style='margin-bottom: 0;'>{$bookingData['admin_notes']}</p>
            </div>
            " : "") . "
            
            <div style='background: #DBEAFE; padding: 15px; border-radius: 8px; margin: 20px 0;'>
                <h4 style='margin-top: 0; color: #1E40AF;'>📋 What to Expect:</h4>
                <ul style='margin-bottom: 0;'>
                    <li>Our professional team will arrive at your scheduled time</li>
                    <li>All necessary equipment and supplies will be provided</li>
                    <li>We'll complete the service efficiently and to your satisfaction</li>
                </ul>
            </div>
            
            <p>If you need to make any changes or have questions, please contact us at support@myhomebuddy.ca or call (672) 667-5355 as soon as possible.</p>
            
            <p><strong>Thank you for choosing HomeBuddy Services! We look forward to serving you.</strong></p>
            
            <p style='margin-top: 30px; font-size: 12px; color: #666;'>
                HomeBuddy Services - Your Home's Buddy<br>
                Vancouver, BC<br>
                support@myhomebuddy.ca<br>
                (778) 710-4574
            </p>
        </div>
    </body>
    </html>";
    
    return sendEmailViaSendGrid($apiKey, $fromEmail, $bookingData['customer_email'], $subject, $content);
}

// New function for sending cancellation email (when admin cancels booking)
function sendCancellationEmail($bookingData) {
    $apiKey = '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';
    $fromEmail = 'no.reply@myhomebuddy.ca';
    
    $subject = "Booking Cancelled - {$bookingData['service']} on {$bookingData['service_date']}";
    $content = "
    <html>
    <body style='font-family: Arial, sans-serif; color: #333;'>
        <div style='max-width: 600px; margin: 0 auto; padding: 20px;'>
            <h2 style='color: #DC2626;'>Booking Cancellation Notice - HomeBuddy Services</h2>
            
            <p>Dear {$bookingData['customer_name']},</p>
            
            <p>We regret to inform you that your HomeBuddy Services booking has been <strong>cancelled</strong>.</p>
            
            <div style='background: #FEE2E2; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #DC2626;'>
                <h3 style='margin-top: 0; color: #991B1B;'>❌ Cancelled Booking Details:</h3>
                <p><strong>Service:</strong> {$bookingData['service']}</p>
                <p><strong>Date:</strong> {$bookingData['service_date']}</p>
                <p><strong>Time:</strong> {$bookingData['service_time']}</p>
                <p><strong>Booking ID:</strong> {$bookingData['booking_id']}</p>
            </div>
            
            " . ($bookingData['admin_notes'] ? "
            <div style='background: #FEF3C7; padding: 15px; border-radius: 8px; margin: 20px 0;'>
                <h4 style='margin-top: 0; color: #92400E;'>📝 Reason for Cancellation:</h4>
                <p style='margin-bottom: 0;'>{$bookingData['admin_notes']}</p>
            </div>
            " : "") . "
            
            <div style='background: #E0F2FE; padding: 15px; border-radius: 8px; margin: 20px 0;'>
                <h4 style='margin-top: 0; color: #0C4A6E;'>🔄 What's Next:</h4>
                <ul style='margin-bottom: 0;'>
                    <li>Your time slot has been released and is now available for rebooking</li>
                    <li>No charges will be applied to your account</li>
                    <li>You're welcome to book a new service at your convenience</li>
                </ul>
            </div>
            
            <p>We sincerely apologize for any inconvenience this may cause. If you'd like to reschedule or book a different service, please visit our website or contact us directly.</p>
            
            <div style='text-align: center; margin: 30px 0;'>
                <a href='https://myhomebuddy.ca/booking' style='display: inline-block; background: #D97706; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;'>
                    Book New Service
                </a>
            </div>
            
            <p>For any questions or concerns, please contact us at support@myhomebuddy.ca or call (778) 710-4574.</p>
            
            <p><strong>Thank you for your understanding, and we hope to serve you in the future.</strong></p>
            
            <p style='margin-top: 30px; font-size: 12px; color: #666;'>
                HomeBuddy Services - Your Home's Buddy<br>
                Vancouver, BC<br>
                support@myhomebuddy.ca<br>
                (778) 710-4574
            </p>
        </div>
    </body>
    </html>";
    
    return sendEmailViaSendGrid($apiKey, $fromEmail, $bookingData['customer_email'], $subject, $content);
}
?>