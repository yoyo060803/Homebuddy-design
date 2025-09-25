#!/usr/bin/env python3
"""
Direct test to send confirmation email using SendGrid API directly
This bypasses any mock configurations
"""

import os
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail

def send_direct_confirmation_email():
    """Send confirmation email directly via SendGrid"""
    
    # Test booking data
    booking_data = {
        "booking_id": "test_confirmation_12345",
        "service": "House Cleaning",
        "customer_name": "Test Customer",
        "service_date": "2025-10-01",
        "service_time": "11:00 AM",
        "duration": "1.5 hours",
        "estimated_cost": 75,
        "service_address": "456 Test Avenue, Vancouver, BC",
        "customer_phone": "(604) 555-9876",
        "notes": "Focus on kitchen and bathrooms",
        "admin_notes": "Confirmed by admin - we're excited to serve you!"
    }
    
    # Create professional confirmation email
    subject = f"🎉 Booking Confirmed - {booking_data['service']} on {booking_data['service_date']}"
    
    html_content = f"""
    <html>
    <body style='font-family: Arial, sans-serif; color: #333; line-height: 1.6;'>
        <div style='max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;'>
            <!-- Header -->
            <div style='background: linear-gradient(135deg, #f59e0b, #d97706); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;'>
                <h1 style='color: white; margin: 0; font-size: 28px; font-weight: bold;'>
                    🎉 Booking Confirmed!
                </h1>
                <p style='color: #fef3c7; margin: 10px 0 0 0; font-size: 18px;'>
                    HomeBuddy Services - Your Home's Buddy
                </p>
            </div>
            
            <!-- Main Content -->
            <div style='background: white; padding: 30px; border-radius: 0 0 12px 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);'>
                <p style='font-size: 18px; margin-bottom: 25px;'>
                    Dear {booking_data['customer_name']},
                </p>
                
                <div style='background: #dcfce7; border-left: 4px solid #16a34a; padding: 20px; margin: 25px 0; border-radius: 6px;'>
                    <h2 style='color: #166534; margin-top: 0; font-size: 22px;'>
                        ✅ Your booking has been confirmed!
                    </h2>
                    <p style='margin-bottom: 0; color: #15803d; font-size: 16px;'>
                        We're excited to provide you with excellent service. Our professional team is ready to help!
                    </p>
                </div>
                
                <!-- Booking Details -->
                <div style='background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 25px; margin: 25px 0;'>
                    <h3 style='color: #1e293b; margin-top: 0; margin-bottom: 20px; font-size: 20px; border-bottom: 2px solid #f59e0b; padding-bottom: 10px;'>
                        📋 Booking Details
                    </h3>
                    
                    <table style='width: 100%; border-spacing: 0;'>
                        <tr>
                            <td style='padding: 8px 0; font-weight: bold; color: #374151; width: 140px;'>Service:</td>
                            <td style='padding: 8px 0; color: #1f2937;'>{booking_data['service']}</td>
                        </tr>
                        <tr>
                            <td style='padding: 8px 0; font-weight: bold; color: #374151;'>Date & Time:</td>
                            <td style='padding: 8px 0; color: #1f2937;'>{booking_data['service_date']} at {booking_data['service_time']}</td>
                        </tr>
                        <tr>
                            <td style='padding: 8px 0; font-weight: bold; color: #374151;'>Duration:</td>
                            <td style='padding: 8px 0; color: #1f2937;'>{booking_data['duration']}</td>
                        </tr>
                        <tr>
                            <td style='padding: 8px 0; font-weight: bold; color: #374151;'>Address:</td>
                            <td style='padding: 8px 0; color: #1f2937;'>{booking_data['service_address']}</td>
                        </tr>
                        <tr>
                            <td style='padding: 8px 0; font-weight: bold; color: #374151;'>Phone:</td>
                            <td style='padding: 8px 0; color: #1f2937;'>{booking_data['customer_phone']}</td>
                        </tr>
                        <tr>
                            <td style='padding: 8px 0; font-weight: bold; color: #374151;'>Estimated Cost:</td>
                            <td style='padding: 8px 0; color: #16a34a; font-weight: bold; font-size: 18px;'>${booking_data['estimated_cost']}</td>
                        </tr>
                        <tr>
                            <td style='padding: 8px 0; font-weight: bold; color: #374151;'>Booking ID:</td>
                            <td style='padding: 8px 0; color: #6b7280; font-family: monospace;'>{booking_data['booking_id']}</td>
                        </tr>
                    </table>
                </div>
                
                {f'''
                <!-- Customer Notes -->
                <div style='background: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; margin: 25px 0; border-radius: 6px;'>
                    <h4 style='color: #92400e; margin-top: 0; margin-bottom: 10px;'>📝 Your Notes:</h4>
                    <p style='margin-bottom: 0; color: #78350f;'>{booking_data['notes']}</p>
                </div>
                ''' if booking_data.get('notes') else ''}
                
                {f'''
                <!-- Admin Notes -->
                <div style='background: #dbeafe; border-left: 4px solid #3b82f6; padding: 15px; margin: 25px 0; border-radius: 6px;'>
                    <h4 style='color: #1d4ed8; margin-top: 0; margin-bottom: 10px;'>💬 Message from Our Team:</h4>
                    <p style='margin-bottom: 0; color: #1e40af;'>{booking_data['admin_notes']}</p>
                </div>
                ''' if booking_data.get('admin_notes') else ''}
                
                <!-- What to Expect -->
                <div style='background: #f0f9ff; border: 1px solid #0ea5e9; border-radius: 8px; padding: 20px; margin: 25px 0;'>
                    <h4 style='color: #0c4a6e; margin-top: 0; margin-bottom: 15px; font-size: 18px;'>
                        🏠 What to Expect
                    </h4>
                    <ul style='margin: 0; padding-left: 20px; color: #0f172a;'>
                        <li style='margin-bottom: 8px;'>Our professional team will arrive on time</li>
                        <li style='margin-bottom: 8px;'>All necessary equipment and supplies provided</li>
                        <li style='margin-bottom: 8px;'>Quality service with attention to detail</li>
                        <li style='margin-bottom: 0;'>100% satisfaction guarantee</li>
                    </ul>
                </div>
                
                <!-- Contact Info -->
                <div style='text-align: center; margin: 30px 0;'>
                    <p style='margin-bottom: 15px; color: #374151; font-size: 16px;'>
                        Need to make changes or have questions?
                    </p>
                    <div style='background: #f59e0b; color: white; padding: 15px; border-radius: 8px; display: inline-block;'>
                        <p style='margin: 0; font-weight: bold;'>📞 Contact Us</p>
                        <p style='margin: 5px 0 0 0;'>support@myhomebuddy.ca | (778) 710-4574</p>
                    </div>
                </div>
                
                <p style='font-size: 18px; color: #059669; font-weight: bold; text-align: center; margin: 30px 0;'>
                    Thank you for choosing HomeBuddy Services!
                </p>
            </div>
            
            <!-- Footer -->
            <div style='text-align: center; margin-top: 20px; padding: 20px; color: #6b7280; font-size: 14px;'>
                <p style='margin: 0;'>
                    HomeBuddy Services - Your Home's Buddy<br>
                    Vancouver, BC<br>
                    support@myhomebuddy.ca | (778) 710-4574
                </p>
                <p style='margin: 10px 0 0 0; font-size: 12px; color: #9ca3af;'>
                    This is an automated confirmation email. Please do not reply directly to this email.
                </p>
            </div>
        </div>
    </body>
    </html>
    """
    
    try:
        print("🔄 Sending direct confirmation email to arnav@myhomebuddy.ca...")
        
        # Use the working SendGrid API key
        api_key = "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"
        
        message = Mail(
            from_email='no.reply@myhomebuddy.ca',
            to_emails='arnav@myhomebuddy.ca',
            subject=subject,
            html_content=html_content
        )
        
        sg = SendGridAPIClient(api_key)
        response = sg.send(message)
        
        print("✅ Direct confirmation email sent successfully!")
        print(f"📧 Email Details:")
        print(f"   • To: arnav@myhomebuddy.ca")
        print(f"   • Subject: {subject}")
        print(f"   • Response Status: {response.status_code}")
        print(f"   • Message ID: {response.headers.get('X-Message-Id', 'N/A')}")
        
        print(f"\n📝 This confirmation email includes:")
        print(f"   • Professional HomeBuddy Services header with gradient")
        print(f"   • Complete booking details in organized table format")
        print(f"   • Customer notes and admin notes sections")
        print(f"   • 'What to Expect' section with service details")
        print(f"   • Contact information and support details")
        print(f"   • Professional footer with company information")
        print(f"   • Mobile-responsive design with professional styling")
        
        return True
        
    except Exception as e:
        print(f"❌ Error sending direct confirmation email: {str(e)}")
        return False

if __name__ == "__main__":
    send_direct_confirmation_email()