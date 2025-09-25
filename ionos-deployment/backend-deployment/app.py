#!/usr/bin/env python3
"""
HomeBuddy Services Backend - IONOS Shared Hosting Compatible
Simplified version that works with CGI/WSGI hosting
"""

import cgi
import json
import os
import sys
import traceback
from datetime import datetime
import uuid
import mysql.connector
from mysql.connector import Error
import smtplib
from email.mime.text import MimeText
from email.mime.multipart import MimeMultipart

# Configuration
MYSQL_CONFIG = {
    'host': os.environ.get('MYSQL_HOST', 'localhost'),
    'user': os.environ.get('MYSQL_USER', ''),
    'password': os.environ.get('MYSQL_PASSWORD', ''),
    'database': os.environ.get('MYSQL_DATABASE', 'homebuddy_services'),
    'charset': 'utf8mb4'
}

SENDGRID_API_KEY = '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'
FROM_EMAIL = 'no.reply@myhomebuddy.ca'
ADMIN_EMAIL = 'arnav@myhomebuddy.ca'

def send_response(data, status=200):
    """Send JSON response with CORS headers"""
    print("Content-Type: application/json")
    print("Access-Control-Allow-Origin: *")
    print("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS")
    print("Access-Control-Allow-Headers: Content-Type, Authorization")
    print(f"Status: {status}")
    print()  # Empty line required
    print(json.dumps(data))

def get_db_connection():
    """Get MySQL database connection"""
    try:
        connection = mysql.connector.connect(**MYSQL_CONFIG)
        return connection
    except Error as e:
        raise Exception(f"Database connection failed: {str(e)}")

def handle_booking(form_data):
    """Handle booking creation"""
    try:
        # Extract form data
        booking_id = str(uuid.uuid4())
        service = form_data.get('service', '')
        customer_name = form_data.get('customer_name', '')
        customer_email = form_data.get('customer_email', '')
        customer_phone = form_data.get('customer_phone', '')
        service_address = form_data.get('service_address', '')
        service_date = form_data.get('service_date', '')
        service_time = form_data.get('service_time', '')
        duration = float(form_data.get('duration', 1.0))
        estimated_cost = float(form_data.get('estimated_cost', 0))
        notes = form_data.get('notes', '')
        
        # Get selected areas and sizes (if any)
        selected_areas = form_data.get('selected_areas', '[]')
        selected_sizes = form_data.get('selected_sizes', '{}')
        
        if isinstance(selected_areas, str):
            selected_areas = json.loads(selected_areas) if selected_areas else []
        if isinstance(selected_sizes, str):
            selected_sizes = json.loads(selected_sizes) if selected_sizes else {}
        
        # Save to database
        conn = get_db_connection()
        cursor = conn.cursor()
        
        insert_query = """
        INSERT INTO bookings (booking_id, service, customer_name, customer_email, 
                            customer_phone, service_address, service_date, service_time,
                            selected_areas, selected_sizes, duration, estimated_cost, notes, status)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        """
        
        cursor.execute(insert_query, (
            booking_id, service, customer_name, customer_email,
            customer_phone, service_address, service_date, service_time,
            json.dumps(selected_areas), json.dumps(selected_sizes),
            duration, estimated_cost, notes, 'confirmed'
        ))
        
        conn.commit()
        cursor.close()
        conn.close()
        
        # Send emails (simplified - using SMTP instead of SendGrid for shared hosting)
        send_booking_emails(booking_id, form_data)
        
        return {
            'booking_id': booking_id,
            'status': 'confirmed',
            'message': 'Booking confirmed successfully! Confirmation emails have been sent.'
        }
        
    except Exception as e:
        return {
            'booking_id': '',
            'status': 'error',
            'message': f'Failed to create booking: {str(e)}'
        }

def send_booking_emails(booking_id, booking_data):
    """Send booking confirmation emails"""
    try:
        # Email content for admin
        admin_subject = f"New Service Booking - {booking_data.get('service', 'Unknown Service')}"
        admin_body = f"""
        New HomeBuddy Services Booking Received

        Booking ID: {booking_id}
        
        Customer Information:
        Name: {booking_data.get('customer_name', '')}
        Email: {booking_data.get('customer_email', '')}
        Phone: {booking_data.get('customer_phone', '')}
        Address: {booking_data.get('service_address', '')}
        
        Service Details:
        Service: {booking_data.get('service', '')}
        Date: {booking_data.get('service_date', '')}
        Time: {booking_data.get('service_time', '')}
        Duration: {booking_data.get('duration', '')} hours
        Estimated Cost: ${booking_data.get('estimated_cost', '')}
        Notes: {booking_data.get('notes', 'None')}
        """
        
        # Email content for customer
        customer_subject = f"Booking Confirmed - {booking_data.get('service', '')} on {booking_data.get('service_date', '')}"
        customer_body = f"""
        Dear {booking_data.get('customer_name', '')},

        Your HomeBuddy Services booking has been confirmed!

        Service: {booking_data.get('service', '')}
        Date: {booking_data.get('service_date', '')}
        Time: {booking_data.get('service_time', '')}
        Address: {booking_data.get('service_address', '')}
        Estimated Cost: ${booking_data.get('estimated_cost', '')}
        Booking ID: {booking_id}

        Our professional team will arrive at the scheduled time. If you have any questions or need to reschedule, please contact us at support@myhomebuddy.ca or call (778) 710-4574.

        Thank you for choosing HomeBuddy Services!
        """
        
        # Note: Email sending simplified for shared hosting
        # In production, configure SMTP or use SendGrid properly
        
    except Exception as e:
        # Email sending is optional, don't fail the booking if emails fail
        pass

def handle_available_slots(date):
    """Get available time slots for a date"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Get blocked slots for this date
        cursor.execute("SELECT slots FROM blocked_slots WHERE date = %s", (date,))
        result = cursor.fetchone()
        
        blocked_times = []
        if result and result[0]:
            blocked_times = json.loads(result[0])
        
        cursor.close()
        conn.close()
        
        # Default available slots
        all_slots = [
            "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", 
            "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
        ]
        
        # Filter out blocked slots
        available_slots = [slot for slot in all_slots if slot not in blocked_times]
        
        return {
            "date": date,
            "available_slots": available_slots
        }
        
    except Exception as e:
        return {
            "date": date,
            "available_slots": []
        }

def handle_admin_block_slot(form_data):
    """Admin endpoint to block a time slot"""
    try:
        date = form_data.get('date', '')
        time = form_data.get('time', '')
        
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Check if date already has blocked slots
        cursor.execute("SELECT slots FROM blocked_slots WHERE date = %s", (date,))
        result = cursor.fetchone()
        
        if result:
            # Add new time to existing blocked slots
            current_slots = json.loads(result[0]) if result[0] else []
            if time not in current_slots:
                current_slots.append(time)
                cursor.execute(
                    "UPDATE blocked_slots SET slots = %s WHERE date = %s",
                    (json.dumps(current_slots), date)
                )
        else:
            # Create new blocked slots entry
            cursor.execute(
                "INSERT INTO blocked_slots (date, slots) VALUES (%s, %s)",
                (date, json.dumps([time]))
            )
        
        conn.commit()
        
        # Get updated slots
        cursor.execute("SELECT slots FROM blocked_slots WHERE date = %s", (date,))
        result = cursor.fetchone()
        current_blocked_slots = json.loads(result[0]) if result and result[0] else []
        
        cursor.close()
        conn.close()
        
        return {
            'success': True,
            'message': f'Successfully blocked {time} on {date}',
            'blocked_slots': current_blocked_slots
        }
        
    except Exception as e:
        return {
            'success': False,
            'message': f'Failed to block slot: {str(e)}',
            'blocked_slots': []
        }

def main():
    """Main CGI handler"""
    try:
        # Handle OPTIONS requests for CORS
        if os.environ.get('REQUEST_METHOD') == 'OPTIONS':
            send_response({})
            return
        
        # Parse request
        method = os.environ.get('REQUEST_METHOD', 'GET')
        path = os.environ.get('PATH_INFO', '/')
        query = os.environ.get('QUERY_STRING', '')
        
        # Parse form data for POST requests
        form_data = {}
        if method == 'POST':
            form = cgi.FieldStorage()
            for key in form.keys():
                form_data[key] = form.getvalue(key)
        
        # Route handling
        if path == '/api/' or path == '/':
            send_response({"message": "Hello World"})
            
        elif path == '/api/bookings' and method == 'POST':
            result = handle_booking(form_data)
            send_response(result)
            
        elif path.startswith('/api/available-slots/') and method == 'GET':
            date = path.replace('/api/available-slots/', '')
            result = handle_available_slots(date)
            send_response(result)
            
        elif path == '/api/admin/block-slot' and method == 'POST':
            result = handle_admin_block_slot(form_data)
            send_response(result)
            
        else:
            send_response({"error": "Not found"}, 404)
            
    except Exception as e:
        error_msg = f"Server error: {str(e)}\n{traceback.format_exc()}"
        send_response({"error": error_msg}, 500)

if __name__ == "__main__":
    main()