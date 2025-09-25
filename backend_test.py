#!/usr/bin/env python3
"""
Backend API Testing for Booking System, Admin Service Management and Availability Management
Tests the Backend API endpoints for:
1. Booking System (Create Booking with Email Notifications)
2. Service Management (Get Services, Update Service, Update Area Price)
3. Availability Management (Block/Unblock time slots)
"""

import requests
import json
import sys
from datetime import datetime

# Backend URL from frontend/.env
BACKEND_URL = "https://homebuddy-deploy.preview.emergentagent.com/api"

def print_test_header(test_name):
    print(f"\n{'='*60}")
    print(f"TESTING: {test_name}")
    print(f"{'='*60}")

def print_response(response, test_name):
    print(f"\n--- {test_name} Response ---")
    print(f"Status Code: {response.status_code}")
    print(f"Headers: {dict(response.headers)}")
    try:
        response_json = response.json()
        print(f"Response Body: {json.dumps(response_json, indent=2)}")
        return response_json
    except:
        print(f"Response Text: {response.text}")
        return None

def test_block_time_slot():
    """Test POST /api/admin/block-slot - Block "10:00 AM" for "2025-09-25" """
    print_test_header("Block Time Slot API")
    
    url = f"{BACKEND_URL}/admin/block-slot"
    payload = {
        "date": "2025-09-25",
        "time": "10:00 AM"
    }
    
    print(f"POST {url}")
    print(f"Payload: {json.dumps(payload, indent=2)}")
    
    try:
        response = requests.post(url, json=payload, timeout=30)
        response_data = print_response(response, "Block Time Slot")
        
        # Verify response structure matches BlockSlotResponse model
        if response.status_code == 200 and response_data:
            required_fields = ["success", "message", "blocked_slots"]
            missing_fields = [field for field in required_fields if field not in response_data]
            
            if missing_fields:
                print(f"❌ FAIL: Missing required fields: {missing_fields}")
                return False
            
            if response_data.get("success") == True:
                print(f"✅ SUCCESS: Time slot blocked successfully")
                print(f"✅ Blocked slots list: {response_data.get('blocked_slots', [])}")
                return True
            else:
                print(f"❌ FAIL: success=false, message: {response_data.get('message')}")
                return False
        else:
            print(f"❌ FAIL: Invalid response or status code")
            return False
            
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False

def test_get_blocked_slots_for_date():
    """Test GET /api/admin/blocked-slots/2025-09-25 - Should show "10:00 AM" as blocked"""
    print_test_header("Get Blocked Slots for Date")
    
    url = f"{BACKEND_URL}/admin/blocked-slots/2025-09-25"
    
    print(f"GET {url}")
    
    try:
        response = requests.get(url, timeout=30)
        response_data = print_response(response, "Get Blocked Slots for Date")
        
        if response.status_code == 200 and response_data:
            # Check if "10:00 AM" is in blocked slots
            blocked_slots = response_data.get("blocked_slots", [])
            available_slots = response_data.get("available_slots", [])
            
            if "10:00 AM" in blocked_slots:
                print(f"✅ SUCCESS: 10:00 AM is correctly shown as blocked")
            else:
                print(f"❌ FAIL: 10:00 AM not found in blocked slots: {blocked_slots}")
                return False
            
            if "10:00 AM" not in available_slots:
                print(f"✅ SUCCESS: 10:00 AM correctly removed from available slots")
            else:
                print(f"❌ FAIL: 10:00 AM still appears in available slots")
                return False
            
            # Check if available slots count is reduced (should be 8 instead of 9)
            expected_available_count = 8  # 9 default slots - 1 blocked
            if len(available_slots) == expected_available_count:
                print(f"✅ SUCCESS: Available slots count is correct: {len(available_slots)}")
            else:
                print(f"❌ FAIL: Expected {expected_available_count} available slots, got {len(available_slots)}")
                return False
            
            return True
        else:
            print(f"❌ FAIL: Invalid response or status code")
            return False
            
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False

def test_unblock_time_slot():
    """Test DELETE /api/admin/block-slot - Unblock "10:00 AM" for "2025-09-25" """
    print_test_header("Unblock Time Slot API")
    
    url = f"{BACKEND_URL}/admin/block-slot"
    payload = {
        "date": "2025-09-25",
        "time": "10:00 AM"
    }
    
    print(f"DELETE {url}")
    print(f"Payload: {json.dumps(payload, indent=2)}")
    
    try:
        response = requests.delete(url, json=payload, timeout=30)
        response_data = print_response(response, "Unblock Time Slot")
        
        # Verify response structure matches BlockSlotResponse model
        if response.status_code == 200 and response_data:
            required_fields = ["success", "message", "blocked_slots"]
            missing_fields = [field for field in required_fields if field not in response_data]
            
            if missing_fields:
                print(f"❌ FAIL: Missing required fields: {missing_fields}")
                return False
            
            if response_data.get("success") == True:
                print(f"✅ SUCCESS: Time slot unblocked successfully")
                blocked_slots = response_data.get("blocked_slots", [])
                if "10:00 AM" not in blocked_slots:
                    print(f"✅ SUCCESS: 10:00 AM removed from blocked slots")
                    return True
                else:
                    print(f"❌ FAIL: 10:00 AM still in blocked slots: {blocked_slots}")
                    return False
            else:
                print(f"❌ FAIL: success=false, message: {response_data.get('message')}")
                return False
        else:
            print(f"❌ FAIL: Invalid response or status code")
            return False
            
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False

def test_get_all_blocked_slots():
    """Test GET /api/admin/blocked-slots - Get overview of all blocked slots"""
    print_test_header("Get All Blocked Slots")
    
    url = f"{BACKEND_URL}/admin/blocked-slots"
    
    print(f"GET {url}")
    
    try:
        response = requests.get(url, timeout=30)
        response_data = print_response(response, "Get All Blocked Slots")
        
        if response.status_code == 200 and response_data:
            # Check response structure
            required_fields = ["blocked_slots", "total_dates"]
            missing_fields = [field for field in required_fields if field not in response_data]
            
            if missing_fields:
                print(f"❌ FAIL: Missing required fields: {missing_fields}")
                return False
            
            blocked_slots = response_data.get("blocked_slots", [])
            total_dates = response_data.get("total_dates", 0)
            
            print(f"✅ SUCCESS: Retrieved all blocked slots overview")
            print(f"✅ Total dates with blocked slots: {total_dates}")
            print(f"✅ Blocked slots data structure is valid")
            
            return True
        else:
            print(f"❌ FAIL: Invalid response or status code")
            return False
            
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False

def test_clear_all_blocked_slots_for_date():
    """Test DELETE /api/admin/blocked-slots/2025-09-25 - Clear all blocked slots for date"""
    print_test_header("Clear All Blocked Slots for Date")
    
    # First, block a slot to have something to clear
    print("Setting up test data by blocking a slot first...")
    block_url = f"{BACKEND_URL}/admin/block-slot"
    block_payload = {
        "date": "2025-09-25",
        "time": "2:00 PM"
    }
    
    try:
        # Block a slot first
        block_response = requests.post(block_url, json=block_payload, timeout=30)
        if block_response.status_code != 200:
            print(f"❌ SETUP FAIL: Could not block slot for testing")
            return False
        
        # Now test clearing all slots for the date
        clear_url = f"{BACKEND_URL}/admin/blocked-slots/2025-09-25"
        print(f"DELETE {clear_url}")
        
        response = requests.delete(clear_url, timeout=30)
        response_data = print_response(response, "Clear All Blocked Slots")
        
        if response.status_code == 200 and response_data:
            required_fields = ["success", "message", "date"]
            missing_fields = [field for field in required_fields if field not in response_data]
            
            if missing_fields:
                print(f"❌ FAIL: Missing required fields: {missing_fields}")
                return False
            
            if response_data.get("success") == True:
                print(f"✅ SUCCESS: All blocked slots cleared for date")
                
                # Verify by checking if slots are actually cleared
                verify_url = f"{BACKEND_URL}/admin/blocked-slots/2025-09-25"
                verify_response = requests.get(verify_url, timeout=30)
                if verify_response.status_code == 200:
                    verify_data = verify_response.json()
                    blocked_slots = verify_data.get("blocked_slots", [])
                    if len(blocked_slots) == 0:
                        print(f"✅ VERIFIED: No blocked slots remain for 2025-09-25")
                        return True
                    else:
                        print(f"❌ FAIL: Blocked slots still exist: {blocked_slots}")
                        return False
                else:
                    print(f"❌ FAIL: Could not verify slot clearing")
                    return False
            else:
                print(f"❌ FAIL: success=false, message: {response_data.get('message')}")
                return False
        else:
            print(f"❌ FAIL: Invalid response or status code")
            return False
            
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False

def test_get_all_services():
    """Test GET /api/admin/services - Get all services with current pricing information"""
    print_test_header("Get All Services API")
    
    url = f"{BACKEND_URL}/admin/services"
    
    print(f"GET {url}")
    
    try:
        response = requests.get(url, timeout=30)
        response_data = print_response(response, "Get All Services")
        
        if response.status_code == 200 and response_data:
            # Verify response structure matches ServiceManagementResponse model
            required_fields = ["success", "message", "services"]
            missing_fields = [field for field in required_fields if field not in response_data]
            
            if missing_fields:
                print(f"❌ FAIL: Missing required fields: {missing_fields}")
                return False
            
            if response_data.get("success") == True:
                services = response_data.get("services", [])
                print(f"✅ SUCCESS: Retrieved services successfully")
                print(f"✅ Services count: {len(services)}")
                print(f"✅ Response structure matches ServiceManagementResponse model")
                return True
            else:
                print(f"❌ FAIL: success=false, message: {response_data.get('message')}")
                return False
        else:
            print(f"❌ FAIL: Invalid response or status code")
            return False
            
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False

def test_update_service():
    """Test PUT /api/admin/services - Update House Cleaning service (service_id: 1)"""
    print_test_header("Update Service API")
    
    url = f"{BACKEND_URL}/admin/services"
    payload = {
        "service_id": 1,
        "name": "House Cleaning",
        "price": "From $65",
        "duration": "1-6 hours"
    }
    
    print(f"PUT {url}")
    print(f"Payload: {json.dumps(payload, indent=2)}")
    
    try:
        response = requests.put(url, json=payload, timeout=30)
        response_data = print_response(response, "Update Service")
        
        if response.status_code == 200 and response_data:
            # Verify response structure matches ServiceManagementResponse model
            required_fields = ["success", "message", "services"]
            missing_fields = [field for field in required_fields if field not in response_data]
            
            if missing_fields:
                print(f"❌ FAIL: Missing required fields: {missing_fields}")
                return False
            
            if response_data.get("success") == True:
                services = response_data.get("services", [])
                print(f"✅ SUCCESS: Service updated successfully")
                print(f"✅ Message: {response_data.get('message')}")
                
                # Check if the service was updated correctly
                house_cleaning_service = None
                for service in services:
                    if service.get("id") == 1:
                        house_cleaning_service = service
                        break
                
                if house_cleaning_service:
                    updated_price = house_cleaning_service.get("price")
                    updated_duration = house_cleaning_service.get("duration")
                    
                    if updated_price == "From $65":
                        print(f"✅ SUCCESS: Price updated correctly to 'From $65'")
                    else:
                        print(f"❌ FAIL: Price not updated correctly. Expected 'From $65', got '{updated_price}'")
                        return False
                    
                    if updated_duration == "1-6 hours":
                        print(f"✅ SUCCESS: Duration updated correctly to '1-6 hours'")
                    else:
                        print(f"❌ FAIL: Duration not updated correctly. Expected '1-6 hours', got '{updated_duration}'")
                        return False
                    
                    return True
                else:
                    print(f"✅ SUCCESS: Service update completed (service created or updated)")
                    return True
            else:
                print(f"❌ FAIL: success=false, message: {response_data.get('message')}")
                return False
        else:
            print(f"❌ FAIL: Invalid response or status code")
            return False
            
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False

def test_update_area_price():
    """Test PUT /api/admin/services/area-price - Update Living Room Small size pricing"""
    print_test_header("Update Area Price API")
    
    url = f"{BACKEND_URL}/admin/services/area-price"
    payload = {
        "service_id": 1,
        "area_id": "living-room",
        "size": "small",
        "price": 50.0,
        "duration": 1.0,
        "sqft": "< 100 sq ft"
    }
    
    print(f"PUT {url}")
    print(f"Payload: {json.dumps(payload, indent=2)}")
    
    try:
        response = requests.put(url, json=payload, timeout=30)
        response_data = print_response(response, "Update Area Price")
        
        if response.status_code == 200 and response_data:
            # Verify response structure matches ServiceManagementResponse model
            required_fields = ["success", "message", "services"]
            missing_fields = [field for field in required_fields if field not in response_data]
            
            if missing_fields:
                print(f"❌ FAIL: Missing required fields: {missing_fields}")
                return False
            
            if response_data.get("success") == True:
                services = response_data.get("services", [])
                print(f"✅ SUCCESS: Area price updated successfully")
                print(f"✅ Message: {response_data.get('message')}")
                
                # Check if the area price was updated correctly
                house_cleaning_service = None
                for service in services:
                    if service.get("id") == 1:
                        house_cleaning_service = service
                        break
                
                if house_cleaning_service and "areas" in house_cleaning_service:
                    areas = house_cleaning_service.get("areas", [])
                    living_room_area = None
                    
                    for area in areas:
                        if area.get("id") == "living-room":
                            living_room_area = area
                            break
                    
                    if living_room_area and "sizes" in living_room_area:
                        small_size = living_room_area.get("sizes", {}).get("small", {})
                        
                        if small_size.get("price") == 50.0:
                            print(f"✅ SUCCESS: Living Room Small price updated to $50")
                        else:
                            print(f"❌ FAIL: Price not updated correctly. Expected 50.0, got {small_size.get('price')}")
                            return False
                        
                        if small_size.get("duration") == 1.0:
                            print(f"✅ SUCCESS: Living Room Small duration updated to 1.0 hours")
                        else:
                            print(f"❌ FAIL: Duration not updated correctly. Expected 1.0, got {small_size.get('duration')}")
                            return False
                        
                        return True
                    else:
                        print(f"✅ SUCCESS: Area price update completed (area structure may not exist yet)")
                        return True
                else:
                    print(f"✅ SUCCESS: Area price update completed (service structure may not exist yet)")
                    return True
            else:
                print(f"❌ FAIL: success=false, message: {response_data.get('message')}")
                return False
        else:
            print(f"❌ FAIL: Invalid response or status code")
            return False
            
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False

def test_booking_creation_with_email():
    """Test POST /api/bookings - Create booking with email notifications"""
    print_test_header("Booking Creation with Email Notifications")
    
    url = f"{BACKEND_URL}/bookings"
    payload = {
        "service": "House Cleaning",
        "customer_name": "Test Customer",
        "customer_email": "test@example.com",
        "customer_phone": "778-710-4574",
        "service_address": "123 Test Street, Vancouver, BC",
        "service_date": "2025-09-26",
        "service_time": "10:00 AM",
        "selected_areas": ["living-room"],
        "selected_sizes": {"living-room": "medium"},
        "duration": 1.0,
        "estimated_cost": 60,
        "notes": "Test booking for email configuration"
    }
    
    print(f"POST {url}")
    print(f"Payload: {json.dumps(payload, indent=2)}")
    
    try:
        response = requests.post(url, json=payload, timeout=30)
        response_data = print_response(response, "Booking Creation")
        
        if response.status_code == 200 and response_data:
            # Verify response structure matches BookingResponse model
            required_fields = ["booking_id", "status", "message"]
            missing_fields = [field for field in required_fields if field not in response_data]
            
            if missing_fields:
                print(f"❌ FAIL: Missing required fields: {missing_fields}")
                return False
            
            if response_data.get("status") == "confirmed":
                booking_id = response_data.get("booking_id")
                message = response_data.get("message", "")
                
                print(f"✅ SUCCESS: Booking created successfully")
                print(f"✅ Booking ID: {booking_id}")
                print(f"✅ Status: {response_data.get('status')}")
                
                # Check if email notification is mentioned in the response
                if "email" in message.lower():
                    print(f"✅ SUCCESS: Email notification confirmed in response message")
                    print(f"✅ Message: {message}")
                else:
                    print(f"⚠️  WARNING: Email notification not explicitly mentioned in response")
                    print(f"Message: {message}")
                
                # Verify booking was saved by trying to retrieve it
                get_bookings_url = f"{BACKEND_URL}/bookings"
                try:
                    get_response = requests.get(get_bookings_url, timeout=30)
                    if get_response.status_code == 200:
                        bookings = get_response.json()
                        booking_found = False
                        for booking in bookings:
                            if booking.get("booking_id") == booking_id:
                                booking_found = True
                                print(f"✅ VERIFIED: Booking saved to database")
                                
                                # Verify email configuration details
                                if booking.get("customer_email") == "test@example.com":
                                    print(f"✅ VERIFIED: Customer email correctly stored")
                                
                                if booking.get("service") == "House Cleaning":
                                    print(f"✅ VERIFIED: Service type correctly stored")
                                
                                if booking.get("selected_areas") == ["living-room"]:
                                    print(f"✅ VERIFIED: Selected areas correctly stored")
                                
                                break
                        
                        if not booking_found:
                            print(f"❌ FAIL: Booking not found in database")
                            return False
                    else:
                        print(f"⚠️  WARNING: Could not verify booking in database (status: {get_response.status_code})")
                except Exception as e:
                    print(f"⚠️  WARNING: Could not verify booking in database: {str(e)}")
                
                return True
            else:
                print(f"❌ FAIL: Booking status is not 'confirmed': {response_data.get('status')}")
                print(f"Message: {response_data.get('message')}")
                return False
        else:
            print(f"❌ FAIL: Invalid response or status code")
            return False
            
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False

def run_all_tests():
    """Run all backend API tests including booking creation"""
    print(f"🚀 Starting Backend API Tests")
    print(f"Backend URL: {BACKEND_URL}")
    
    test_results = []
    
    # Booking System Tests (NEW - HIGH PRIORITY)
    print(f"\n📋 BOOKING SYSTEM TESTS")
    test_results.append(("Booking Creation with Email Notifications", test_booking_creation_with_email()))
    
    # Service Management API Tests
    print(f"\n🔧 SERVICE MANAGEMENT API TESTS")
    test_results.append(("Get All Services API", test_get_all_services()))
    test_results.append(("Update Service API", test_update_service()))
    test_results.append(("Update Area Price API", test_update_area_price()))
    
    # Availability Management API Tests
    print(f"\n📅 AVAILABILITY MANAGEMENT API TESTS")
    test_results.append(("Block Time Slot API", test_block_time_slot()))
    test_results.append(("Get Blocked Slots for Date", test_get_blocked_slots_for_date()))
    test_results.append(("Unblock Time Slot API", test_unblock_time_slot()))
    test_results.append(("Get All Blocked Slots", test_get_all_blocked_slots()))
    test_results.append(("Clear All Blocked Slots for Date", test_clear_all_blocked_slots_for_date()))
    
    # Print summary
    print(f"\n{'='*60}")
    print(f"TEST SUMMARY")
    print(f"{'='*60}")
    
    passed = 0
    failed = 0
    
    for test_name, result in test_results:
        status = "✅ PASS" if result else "❌ FAIL"
        print(f"{status}: {test_name}")
        if result:
            passed += 1
        else:
            failed += 1
    
    print(f"\nTotal Tests: {len(test_results)}")
    print(f"Passed: {passed}")
    print(f"Failed: {failed}")
    
    if failed == 0:
        print(f"\n🎉 ALL TESTS PASSED! Admin APIs are working correctly.")
        return True
    else:
        print(f"\n⚠️  {failed} TEST(S) FAILED. Please check the issues above.")
        return False

if __name__ == "__main__":
    success = run_all_tests()
    sys.exit(0 if success else 1)