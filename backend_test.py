#!/usr/bin/env python3
"""
Backend API Testing for Admin Availability Management
Tests the new Admin API endpoints for blocking/unblocking time slots
"""

import requests
import json
import sys
from datetime import datetime

# Backend URL from frontend/.env
BACKEND_URL = "https://homebuddy-app.preview.emergentagent.com/api"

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

def run_all_tests():
    """Run all admin availability management tests"""
    print(f"🚀 Starting Admin Availability Management API Tests")
    print(f"Backend URL: {BACKEND_URL}")
    print(f"Test Date: 2025-09-25")
    print(f"Test Time: 10:00 AM")
    
    test_results = []
    
    # Test 1: Block Time Slot
    test_results.append(("Block Time Slot API", test_block_time_slot()))
    
    # Test 2: Get Blocked Slots for Date
    test_results.append(("Get Blocked Slots for Date", test_get_blocked_slots_for_date()))
    
    # Test 3: Unblock Time Slot
    test_results.append(("Unblock Time Slot API", test_unblock_time_slot()))
    
    # Test 4: Get All Blocked Slots
    test_results.append(("Get All Blocked Slots", test_get_all_blocked_slots()))
    
    # Test 5: Clear All Blocked Slots for Date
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
        print(f"\n🎉 ALL TESTS PASSED! Admin Availability Management APIs are working correctly.")
        return True
    else:
        print(f"\n⚠️  {failed} TEST(S) FAILED. Please check the issues above.")
        return False

if __name__ == "__main__":
    success = run_all_tests()
    sys.exit(0 if success else 1)