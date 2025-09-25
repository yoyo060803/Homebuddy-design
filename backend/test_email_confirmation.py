#!/usr/bin/env python3
"""
Test script to send a confirmation email to arnav@myhomebuddy.ca
This shows what customers will receive when admin confirms their booking
"""

import os
from emails import send_customer_confirmation_email
from datetime import datetime
import asyncio

# Test booking data - this is what a customer would receive
test_booking_data = {
    "booking_id": "test_booking_12345",
    "service": "House Cleaning",
    "customer_name": "John Doe",
    "customer_email": "arnav@myhomebuddy.ca",  # Sending to admin for testing
    "customer_phone": "(604) 555-0123",
    "service_address": "123 Main Street, Vancouver, BC V6B 2W5",
    "service_date": "2025-09-30",
    "service_time": "10:00 AM", 
    "duration": "1.5 hours",
    "estimated_cost": 75,
    "notes": "Please focus on kitchen and bathroom areas",
    "admin_notes": "Confirmed by admin - looking forward to serving you!",
    "selected_areas": ["kitchen", "bathroom", "living-room"],
    "area_details": ["Kitchen - Medium size", "Bathroom - Small size", "Living Room - Large size"]
}

async def send_test_email():
    """Send a test confirmation email"""
    try:
        print("🔄 Sending test confirmation email to arnav@myhomebuddy.ca...")
        
        # This simulates what happens when admin confirms a booking
        await send_customer_confirmation_email(
            customer_email="arnav@myhomebuddy.ca",
            email_data=test_booking_data
        )
        
        print("✅ Test confirmation email sent successfully!")
        print("\n📧 Email Details:")
        print(f"   • To: arnav@myhomebuddy.ca") 
        print(f"   • Subject: Booking Confirmed - {test_booking_data['service']} on {test_booking_data['service_date']}")
        print(f"   • Service: {test_booking_data['service']}")
        print(f"   • Date & Time: {test_booking_data['service_date']} at {test_booking_data['service_time']}")
        print(f"   • Duration: {test_booking_data['duration']}")
        print(f"   • Cost: ${test_booking_data['estimated_cost']}")
        print(f"   • Areas: {', '.join(test_booking_data['area_details'])}")
        print(f"   • Booking ID: {test_booking_data['booking_id']}")
        print("\n📝 This email includes:")
        print("   • Professional HomeBuddy Services branding")
        print("   • Complete booking confirmation details")
        print("   • Service specifics and pricing") 
        print("   • Admin notes (if provided)")
        print("   • Contact information for support")
        print("   • Next steps for the customer")
        
    except Exception as e:
        print(f"❌ Error sending test email: {str(e)}")

if __name__ == "__main__":
    asyncio.run(send_test_email())