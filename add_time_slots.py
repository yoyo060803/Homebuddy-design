#!/usr/bin/env python3
"""
Add additional time slots to HomeBuddy Services
This script adds more popular time slots to give customers more booking options
"""

import requests
import json

# Your domain (change this to myhomebuddy.ca when live)
BACKEND_URL = "https://php-mysql-migrate-1.preview.emergentagent.com/api"

def add_time_slot(time_slot):
    """Add a time slot via the API"""
    url = f"{BACKEND_URL}/admin/time-management"
    data = {
        "action": "add_time_slot",
        "time": time_slot
    }
    
    try:
        response = requests.post(url, json=data, timeout=30)
        result = response.json()
        
        if result.get("success"):
            print(f"✅ Added time slot: {time_slot}")
        else:
            print(f"❌ Failed to add {time_slot}: {result.get('message', 'Unknown error')}")
            
    except Exception as e:
        print(f"❌ Error adding {time_slot}: {str(e)}")

def get_current_time_slots():
    """Get current time slots"""
    url = f"{BACKEND_URL}/admin/time-management?action=get_time_slots"
    
    try:
        response = requests.get(url, timeout=30)
        result = response.json()
        
        if result.get("success"):
            slots = result.get("time_slots", [])
            print(f"Current time slots ({len(slots)}):")
            for slot in slots:
                print(f"  - {slot}")
            return slots
        else:
            print(f"❌ Failed to get time slots: {result.get('message', 'Unknown error')}")
            return []
            
    except Exception as e:
        print(f"❌ Error getting time slots: {str(e)}")
        return []

if __name__ == "__main__":
    print("🕐 HomeBuddy Services - Time Slot Manager")
    print("="*50)
    
    # Get current time slots
    current_slots = get_current_time_slots()
    
    # Additional time slots to add
    new_time_slots = [
        "6:00 AM",
        "7:00 AM", 
        "8:00 AM",
        "6:00 PM",
        "7:00 PM",
        "8:00 PM"
    ]
    
    print(f"\n🔄 Adding {len(new_time_slots)} new time slots...")
    
    for time_slot in new_time_slots:
        if time_slot not in current_slots:
            add_time_slot(time_slot)
        else:
            print(f"⏭️  Skipped {time_slot} (already exists)")
    
    print("\n✅ Time slot addition complete!")
    print("\n📋 Final time slots:")
    get_current_time_slots()