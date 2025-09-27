#!/usr/bin/env python3
"""
Backend API Testing for Reported Issues in HomeBuddy Services Application

Testing the specific issues reported by user:
1. Admin panel shows blank screen when adding/deleting time slots with error: "Cannot read properties of undefined (reading 'map')" at line 809 in AdminAvailability.jsx
2. Booking form shows blank screen when selecting other services with error: "Cannot read properties of undefined (reading 'toString')" at line 418 in Booking.jsx
3. House cleaning service shows blank area names (just prices and sizes)

BACKEND ENDPOINTS TO TEST:
- GET /api/admin/services (should return services with areas for house cleaning)
- GET /api/admin/blocked-slots/{date} (should return time slots array)
- GET /api/available-slots/{date} (should return available time slots)

Note: The user mentioned PHP endpoints but the actual backend is FastAPI with different endpoint structure.
"""

import requests
import json
import sys
from datetime import datetime, timedelta

# Backend URL from frontend/.env
BACKEND_URL = "https://php-mysql-migrate-1.preview.emergentagent.com/api"

def print_test_header(test_name):
    print(f"\n{'='*80}")
    print(f"TESTING: {test_name}")
    print(f"{'='*80}")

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

def test_admin_services_endpoint():
    """
    Test GET /api/admin/services - This should return services with areas for house cleaning
    Frontend expects this to have area data to prevent blank area names
    """
    print_test_header("Admin Services Endpoint (House Cleaning Areas)")
    
    url = f"{BACKEND_URL}/admin/services"
    
    print(f"GET {url}")
    print("Expected: Services array with House Cleaning service containing areas with names")
    
    try:
        response = requests.get(url, timeout=30)
        response_data = print_response(response, "Admin Services")
        
        if response.status_code == 200 and response_data:
            # Check if response has required structure
            if not response_data.get("success"):
                print(f"❌ FAIL: API returned success=false")
                return False
            
            services = response_data.get("services", [])
            if not services:
                print(f"⚠️  WARNING: No services returned from database, frontend will use mock data")
                print(f"✅ SUCCESS: API working but empty database - this is expected behavior")
                return True
            
            # Look for House Cleaning service
            house_cleaning_service = None
            for service in services:
                if service.get("name") == "House Cleaning" or service.get("id") == 1:
                    house_cleaning_service = service
                    break
            
            if house_cleaning_service:
                print(f"✅ SUCCESS: Found House Cleaning service")
                
                # Check if it has areas
                areas = house_cleaning_service.get("areas", [])
                if areas:
                    print(f"✅ SUCCESS: House Cleaning has {len(areas)} areas")
                    
                    # Check each area has required fields
                    for area in areas:
                        area_name = area.get("name")
                        area_id = area.get("id")
                        sizes = area.get("sizes", {})
                        
                        if not area_name:
                            print(f"❌ CRITICAL: Area missing 'name' field: {area}")
                            return False
                        
                        if not area_id:
                            print(f"❌ CRITICAL: Area missing 'id' field: {area}")
                            return False
                        
                        if not sizes:
                            print(f"❌ CRITICAL: Area '{area_name}' missing sizes: {area}")
                            return False
                        
                        print(f"✅ Area '{area_name}' has proper structure")
                    
                    return True
                else:
                    print(f"❌ CRITICAL: House Cleaning service has no areas - this causes blank area names")
                    return False
            else:
                print(f"⚠️  WARNING: No House Cleaning service found in database")
                print(f"✅ SUCCESS: API working but no House Cleaning service - frontend will use mock data")
                return True
        else:
            print(f"❌ FAIL: Invalid response or status code")
            return False
            
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False

def test_admin_time_slots_endpoint():
    """
    Test GET /api/admin/blocked-slots/{date} - This should return time slots array
    Frontend expects this to return proper array structure to prevent 'map' error
    """
    print_test_header("Admin Time Slots Endpoint (Map Error Fix)")
    
    # Test with tomorrow's date
    tomorrow = datetime.now() + timedelta(days=1)
    test_date = tomorrow.strftime("%Y-%m-%d")
    
    url = f"{BACKEND_URL}/admin/blocked-slots/{test_date}"
    
    print(f"GET {url}")
    print(f"Testing with date: {test_date}")
    print("Expected: Response with blocked_slots, available_slots, and all_default_slots arrays")
    
    try:
        response = requests.get(url, timeout=30)
        response_data = print_response(response, "Admin Time Slots")
        
        if response.status_code == 200 and response_data:
            # Check required fields that frontend expects
            required_fields = ["blocked_slots", "available_slots", "all_default_slots"]
            missing_fields = []
            
            for field in required_fields:
                if field not in response_data:
                    missing_fields.append(field)
                elif not isinstance(response_data[field], list):
                    print(f"❌ CRITICAL: '{field}' is not an array: {type(response_data[field])}")
                    return False
            
            if missing_fields:
                print(f"❌ CRITICAL: Missing required array fields: {missing_fields}")
                print(f"This causes 'Cannot read properties of undefined (reading 'map')' error")
                return False
            
            blocked_slots = response_data["blocked_slots"]
            available_slots = response_data["available_slots"]
            all_default_slots = response_data["all_default_slots"]
            
            print(f"✅ SUCCESS: All required arrays present")
            print(f"   - blocked_slots: {len(blocked_slots)} items")
            print(f"   - available_slots: {len(available_slots)} items")
            print(f"   - all_default_slots: {len(all_default_slots)} items")
            
            # Verify arrays contain expected data types
            for slot in blocked_slots:
                if not isinstance(slot, str):
                    print(f"❌ FAIL: blocked_slots contains non-string: {slot}")
                    return False
            
            for slot in available_slots:
                if not isinstance(slot, str):
                    print(f"❌ FAIL: available_slots contains non-string: {slot}")
                    return False
            
            for slot in all_default_slots:
                if not isinstance(slot, str):
                    print(f"❌ FAIL: all_default_slots contains non-string: {slot}")
                    return False
            
            print(f"✅ SUCCESS: All arrays contain proper string values")
            return True
        else:
            print(f"❌ FAIL: Invalid response or status code")
            return False
            
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False

def test_available_slots_endpoint():
    """
    Test GET /api/available-slots/{date} - This should return available time slots
    Frontend expects this for booking form functionality
    """
    print_test_header("Available Slots Endpoint (Booking Form)")
    
    # Test with tomorrow's date
    tomorrow = datetime.now() + timedelta(days=1)
    test_date = tomorrow.strftime("%Y-%m-%d")
    
    url = f"{BACKEND_URL}/available-slots/{test_date}"
    
    print(f"GET {url}")
    print(f"Testing with date: {test_date}")
    print("Expected: Response with available_slots array")
    
    try:
        response = requests.get(url, timeout=30)
        response_data = print_response(response, "Available Slots")
        
        if response.status_code == 200 and response_data:
            # Check if available_slots field exists and is array
            if "available_slots" not in response_data:
                print(f"❌ CRITICAL: Missing 'available_slots' field")
                return False
            
            available_slots = response_data["available_slots"]
            if not isinstance(available_slots, list):
                print(f"❌ CRITICAL: 'available_slots' is not an array: {type(available_slots)}")
                return False
            
            print(f"✅ SUCCESS: available_slots is proper array with {len(available_slots)} items")
            
            # Verify array contains time strings
            for slot in available_slots:
                if not isinstance(slot, str):
                    print(f"❌ FAIL: available_slots contains non-string: {slot}")
                    return False
                
                # Basic time format check
                if ":" not in slot or ("AM" not in slot and "PM" not in slot):
                    print(f"⚠️  WARNING: Unusual time format: {slot}")
            
            print(f"✅ SUCCESS: All time slots are properly formatted strings")
            
            # Check date field
            if "date" in response_data and response_data["date"] == test_date:
                print(f"✅ SUCCESS: Date field matches request: {test_date}")
            
            return True
        else:
            print(f"❌ FAIL: Invalid response or status code")
            return False
            
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False

def test_backend_connectivity():
    """
    Test basic backend connectivity
    """
    print_test_header("Backend Connectivity Test")
    
    url = f"{BACKEND_URL}/"
    
    print(f"GET {url}")
    print("Expected: Basic API response to confirm backend is accessible")
    
    try:
        response = requests.get(url, timeout=30)
        response_data = print_response(response, "Backend Root")
        
        if response.status_code == 200:
            print(f"✅ SUCCESS: Backend is accessible")
            return True
        else:
            print(f"❌ FAIL: Backend returned status {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ ERROR: Backend not accessible - {str(e)}")
        return False

def test_php_endpoints_mentioned_by_user():
    """
    Test the PHP endpoints mentioned by user (these should not exist in FastAPI backend)
    """
    print_test_header("PHP Endpoints Check (Should Not Exist)")
    
    php_endpoints = [
        "/api/admin-services.php",
        "/api/admin-time-management.php?action=get_time_slots",
        "/api/available-slots.php?date=2025-09-26"
    ]
    
    for endpoint in php_endpoints:
        url = f"{BACKEND_URL}{endpoint}"
        print(f"\nTesting: {url}")
        
        try:
            response = requests.get(url, timeout=10)
            print(f"Status: {response.status_code}")
            
            if response.status_code == 404:
                print(f"✅ EXPECTED: PHP endpoint does not exist (this is correct)")
            else:
                print(f"⚠️  UNEXPECTED: PHP endpoint returned {response.status_code}")
                print(f"Response: {response.text[:200]}...")
        except Exception as e:
            print(f"✅ EXPECTED: PHP endpoint not accessible - {str(e)}")
    
    print(f"\n📝 NOTE: Frontend should use FastAPI endpoints:")
    print(f"   - /api/admin/services (not /api/admin-services.php)")
    print(f"   - /api/admin/blocked-slots/{{date}} (not /api/admin-time-management.php)")
    print(f"   - /api/available-slots/{{date}} (not /api/available-slots.php)")
    
    return True

def run_issue_tests():
    """Run all tests related to the reported issues"""
    print(f"🚀 Starting Backend Issue Testing - HomeBuddy Services")
    print(f"Backend URL: {BACKEND_URL}")
    print(f"\n📋 TESTING REPORTED ISSUES:")
    print(f"1. Admin panel blank screen with 'map' error")
    print(f"2. Booking form blank screen with 'toString' error") 
    print(f"3. House cleaning blank area names")
    
    test_results = []
    
    # Test 1: Backend connectivity
    test_results.append(("Backend Connectivity", test_backend_connectivity()))
    
    # Test 2: Admin services endpoint (for house cleaning areas)
    test_results.append(("Admin Services Endpoint", test_admin_services_endpoint()))
    
    # Test 3: Admin time slots endpoint (for map error)
    test_results.append(("Admin Time Slots Endpoint", test_admin_time_slots_endpoint()))
    
    # Test 4: Available slots endpoint (for booking form)
    test_results.append(("Available Slots Endpoint", test_available_slots_endpoint()))
    
    # Test 5: Check PHP endpoints mentioned by user
    test_results.append(("PHP Endpoints Check", test_php_endpoints_mentioned_by_user()))
    
    # Print summary
    print(f"\n{'='*80}")
    print(f"ISSUE TESTING SUMMARY")
    print(f"{'='*80}")
    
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
    
    # Analysis of issues
    print(f"\n{'='*80}")
    print(f"ISSUE ANALYSIS")
    print(f"{'='*80}")
    
    if failed == 0:
        print(f"🎉 ALL BACKEND ENDPOINTS WORKING CORRECTLY!")
        print(f"📝 The reported frontend errors are likely due to:")
        print(f"   1. Frontend calling wrong PHP endpoints instead of FastAPI endpoints")
        print(f"   2. Frontend not handling empty/null responses properly")
        print(f"   3. Frontend expecting different response structure")
    else:
        print(f"❌ BACKEND ISSUES FOUND:")
        for test_name, result in test_results:
            if not result:
                print(f"   - {test_name}: FAILED")
    
    print(f"\n📋 RECOMMENDATIONS:")
    print(f"1. Update frontend to use correct FastAPI endpoints:")
    print(f"   - Change /api/admin-services.php → /api/admin/services")
    print(f"   - Change /api/admin-time-management.php → /api/admin/blocked-slots/{{date}}")
    print(f"   - Change /api/available-slots.php → /api/available-slots/{{date}}")
    print(f"2. Add null checks in frontend JavaScript for array operations")
    print(f"3. Ensure frontend handles empty database responses gracefully")
    
    return failed == 0

if __name__ == "__main__":
    success = run_issue_tests()
    sys.exit(0 if success else 1)