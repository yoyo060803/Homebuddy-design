from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail
import os
from typing import Optional, Dict, Any
import logging

logger = logging.getLogger(__name__)

class EmailDeliveryError(Exception):
    pass

def send_booking_confirmation_email(booking_data: Dict[str, Any]):
    """
    Send booking confirmation email to support@myhomebuddy.ca
    
    Args:
        booking_data: Dictionary containing booking information
    """
    try:
        # Format the booking details
        subject = f"New Service Booking - {booking_data.get('service', 'Unknown Service')}"
        
        # Create HTML content for the email
        html_content = f"""
        <html>
            <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                    <h2 style="color: #059669; border-bottom: 2px solid #059669; padding-bottom: 10px;">
                        New Service Booking Received
                    </h2>
                    
                    <div style="background-color: #f0fdf4; padding: 15px; border-radius: 8px; margin: 20px 0;">
                        <h3 style="color: #059669; margin-top: 0;">Customer Information:</h3>
                        <p><strong>Name:</strong> {booking_data.get('customer_name', 'N/A')}</p>
                        <p><strong>Email:</strong> {booking_data.get('customer_email', 'N/A')}</p>
                        <p><strong>Phone:</strong> {booking_data.get('customer_phone', 'N/A')}</p>
                        <p><strong>Address:</strong> {booking_data.get('service_address', 'N/A')}</p>
                    </div>
                    
                    <div style="background-color: #eff6ff; padding: 15px; border-radius: 8px; margin: 20px 0;">
                        <h3 style="color: #2563eb; margin-top: 0;">Service Details:</h3>
                        <p><strong>Service:</strong> {booking_data.get('service', 'N/A')}</p>
                        <p><strong>Date:</strong> {booking_data.get('service_date', 'N/A')}</p>
                        <p><strong>Time:</strong> {booking_data.get('service_time', 'N/A')}</p>
                        <p><strong>Duration:</strong> {booking_data.get('duration', 'N/A')}</p>
                        <p><strong>Estimated Cost:</strong> ${booking_data.get('estimated_cost', 0)}</p>
        """
        
        # Add service-specific details
        if booking_data.get('service') == 'House Cleaning':
            if booking_data.get('selected_areas'):
                html_content += f"""
                    <div style="margin-top: 15px;">
                        <strong>Selected Areas & Sizes:</strong>
                        <ul>
                """
                for area_info in booking_data.get('area_details', []):
                    html_content += f"<li>{area_info}</li>"
                html_content += "</ul></div>"
        
        html_content += f"""
                    </div>
                    
                    <div style="background-color: #fef3c7; padding: 15px; border-radius: 8px; margin: 20px 0;">
                        <h3 style="color: #d97706; margin-top: 0;">Additional Information:</h3>
                        <p><strong>Special Instructions:</strong> {booking_data.get('notes', 'None')}</p>
                        <p><strong>Booking ID:</strong> {booking_data.get('booking_id', 'N/A')}</p>
                        <p><strong>Status:</strong> <span style="color: #059669; font-weight: bold;">CONFIRMED</span></p>
                    </div>
                    
                    <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0; text-align: center;">
                        <p style="margin: 0; color: #6b7280;">
                            This booking has been automatically confirmed and the time slot has been blocked.
                        </p>
                    </div>
                    
                    <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; text-align: center; color: #6b7280;">
                        <p>Sent from HomeBuddy Services Booking System</p>
                    </div>
                </div>
            </body>
        </html>
        """
        
        # Send the email
        message = Mail(
            from_email='no.reply@myhomebuddy.ca',  # Updated sender address
            to_emails='arnav@myhomebuddy.ca',  # Admin receives at arnav@myhomebuddy.ca
            subject=subject,
            html_content=html_content
        )
        
        # For development, we'll use a mock key or environment variable
        api_key = os.getenv('SENDGRID_API_KEY', 'mock_key_for_development')
        
        if api_key == 'mock_key_for_development':
            # Mock email sending for development
            logger.info(f"MOCK EMAIL SENT - Subject: {subject}")
            logger.info(f"MOCK EMAIL CONTENT: {booking_data}")
            return True
        
        sg = SendGridAPIClient(api_key)
        response = sg.send(message)
        
        if response.status_code == 202:
            logger.info(f"Booking confirmation email sent successfully for booking {booking_data.get('booking_id')}")
            return True
        else:
            logger.error(f"Failed to send email. Status code: {response.status_code}")
            return False
            
    except Exception as e:
        logger.error(f"Error sending booking confirmation email: {str(e)}")
        raise EmailDeliveryError(f"Failed to send booking confirmation email: {str(e)}")

def send_customer_confirmation_email(customer_email: str, booking_data: Dict[str, Any]):
    """
    Send booking confirmation email to the customer
    """
    try:
        subject = f"Booking Confirmed - {booking_data.get('service')} on {booking_data.get('service_date')}"
        
        html_content = f"""
        <html>
            <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                    <h2 style="color: #059669; text-align: center;">Booking Confirmation</h2>
                    
                    <p>Dear {booking_data.get('customer_name', 'Valued Customer')},</p>
                    
                    <p>Thank you for choosing HomeBuddy Services! Your booking has been confirmed.</p>
                    
                    <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <h3 style="color: #059669; margin-top: 0;">Your Booking Details:</h3>
                        <p><strong>Service:</strong> {booking_data.get('service')}</p>
                        <p><strong>Date & Time:</strong> {booking_data.get('service_date')} at {booking_data.get('service_time')}</p>
                        <p><strong>Address:</strong> {booking_data.get('service_address')}</p>
                        <p><strong>Estimated Cost:</strong> ${booking_data.get('estimated_cost', 0)}</p>
                        <p><strong>Booking ID:</strong> {booking_data.get('booking_id')}</p>
                    </div>
                    
                    <p>Our professional team will arrive at the scheduled time. If you have any questions or need to reschedule, please contact us at support@myhomebuddy.ca or call (555) 123-4567.</p>
                    
                    <p>Thank you for your business!</p>
                    
                    <p>Best regards,<br>The HomeBuddy Services Team</p>
                </div>
            </body>
        </html>
        """
        
        message = Mail(
            from_email='no.reply@myhomebuddy.ca',  # Updated sender address
            to_emails=customer_email,
            subject=subject,
            html_content=html_content
        )
        
        api_key = os.getenv('SENDGRID_API_KEY', 'mock_key_for_development')
        
        if api_key == 'mock_key_for_development':
            logger.info(f"MOCK CUSTOMER EMAIL SENT to {customer_email} - Subject: {subject}")
            return True
        
        sg = SendGridAPIClient(api_key)
        response = sg.send(message)
        
        return response.status_code == 202
        
    except Exception as e:
        logger.error(f"Error sending customer confirmation email: {str(e)}")
        return False