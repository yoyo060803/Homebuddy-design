#!/usr/bin/env python3
"""
Test script to send a cancellation email to arnav@myhomebuddy.ca
This shows what customers will receive when admin cancels their booking
"""

import os
from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

def send_test_cancellation_email():
    """Send a test cancellation email to show customer experience"""
    
    # Test booking data - this is what a customer would receive when booking is cancelled
    booking_data = {
        "booking_id": "test_booking_67890",
        "service": "Lawn Mowing",
        "customer_name": "Jane Smith", 
        "service_date": "2025-10-05",
        "service_time": "2:00 PM",
        "admin_notes": "Unfortunately we need to reschedule due to weather conditions. Please contact us to book a new appointment."
    }
    
    # Create cancellation email content
    subject = f"Booking Cancelled - {booking_data['service']} on {booking_data['service_date']}"
    
    html_content = f"""
    <html>
    <body style='font-family: Arial, sans-serif; color: #333;'>
        <div style='max-width: 600px; margin: 0 auto; padding: 20px;'>
            <h2 style='color: #DC2626;'>Booking Cancellation Notice - HomeBuddy Services</h2>
            
            <p>Dear {booking_data['customer_name']},</p>
            
            <p>We regret to inform you that your HomeBuddy Services booking has been <strong>cancelled</strong>.</p>
            
            <div style='background: #FEE2E2; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #DC2626;'>
                <h3 style='margin-top: 0; color: #991B1B;'>❌ Cancelled Booking Details:</h3>
                <p><strong>Service:</strong> {booking_data['service']}</p>
                <p><strong>Date:</strong> {booking_data['service_date']}</p>
                <p><strong>Time:</strong> {booking_data['service_time']}</p>
                <p><strong>Booking ID:</strong> {booking_data['booking_id']}</p>
            </div>
            
            {f'''
            <div style='background: #FEF3C7; padding: 15px; border-radius: 8px; margin: 20px 0;'>
                <h4 style='margin-top: 0; color: #92400E;'>📝 Reason for Cancellation:</h4>
                <p style='margin-bottom: 0;'>{booking_data['admin_notes']}</p>
            </div>
            ''' if booking_data['admin_notes'] else ''}
            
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
    </html>
    """
    
    try:
        print("🔄 Sending test cancellation email to arnav@myhomebuddy.ca...")
        
        # Send via SendGrid
        api_key = os.environ.get('SENDGRID_API_KEY')
        
        message = Mail(
            from_email='no.reply@myhomebuddy.ca',
            to_emails='arnav@myhomebuddy.ca',
            subject=subject,
            html_content=html_content
        )
        
        sg = SendGridAPIClient(api_key)
        response = sg.send(message)
        
        print("✅ Test cancellation email sent successfully!")
        print(f"\n📧 Email Details:")
        print(f"   • To: arnav@myhomebuddy.ca")
        print(f"   • Subject: {subject}")
        print(f"   • Service: {booking_data['service']}")
        print(f"   • Date & Time: {booking_data['service_date']} at {booking_data['service_time']}")
        print(f"   • Booking ID: {booking_data['booking_id']}")
        print(f"\n📝 This cancellation email includes:")
        print(f"   • Professional apology and explanation")
        print(f"   • Clear cancellation details with red styling")
        print(f"   • Admin's reason for cancellation")
        print(f"   • Next steps and rebooking options")
        print(f"   • Direct link to book new service")
        print(f"   • Complete contact information")
        print(f"   • Professional HomeBuddy Services branding")
        
        return True
        
    except Exception as e:
        print(f"❌ Error sending cancellation email: {str(e)}")
        return False

if __name__ == "__main__":
    send_test_cancellation_email()