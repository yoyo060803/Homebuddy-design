#!/usr/bin/env python3
"""
Packers Service Pricing Update Test
Tests the update of Packers service pricing in database to correct values as per review request:
- base_price: 120 (for minimum 2 hours) 
- price: "From $120" (display price)
- min_duration: 2 (already correct)
- max_duration: 8 (already correct)

Goal: Packers pricing should be:
- 2 hours = $120 (base price)
- 3 hours = $180 (60 × 3)  
- 4 hours = $240 (60 × 4)
etc.
"""

import requests
import json
import sys
from datetime import datetime

# Backend URL from frontend/.env
BACKEND_URL = "https://php-mysql-migrate-1.preview.emergentagent.com/api"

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

def test_get_current_packers_service():
    """Test GET /api/admin/services - Check current Packers service data"""
    print_test_header("Get Current Packers Service Data")
    
    url = f"{BACKEND_URL}/admin/services"
    
    print(f"GET {url}")
    
    try:
        response = requests.get(url, timeout=30)
        response_data = print_response(response, "Get Current Services")
        
        if response.status_code == 200 and response_data:
            services = response_data.get("services", [])
            
            # Find Packers service
            packers_service = None
            for service in services:
                if "packers" in service.get("name", "").lower():
                    packers_service = service
                    break
            
            if packers_service:
                print(f"\n📊 CURRENT PACKERS SERVICE DATA:")
                print(f"   - ID: {packers_service.get('id')}")
                print(f"   - Name: {packers_service.get('name')}")
                print(f"   - Price: {packers_service.get('price')}")
                print(f"   - Base Price: {packers_service.get('base_price')}")
                print(f"   - Min Duration: {packers_service.get('min_duration')}")
                print(f"   - Max Duration: {packers_service.get('max_duration')}")
                print(f"   - Duration: {packers_service.get('duration')}")
                
                # Check if pricing needs update
                current_base_price = packers_service.get('base_price')
                current_price = packers_service.get('price')
                
                print(f"\n🔍 PRICING ANALYSIS:")
                if current_base_price == 80:
                    print(f"   ❌ ISSUE: Current base_price is $80, should be $120")
                elif current_base_price == 120:
                    print(f"   ✅ CORRECT: Base price is already $120")
                else:
                    print(f"   ⚠️  UNKNOWN: Base price is ${current_base_price}")
                
                if current_price == "From $80":
                    print(f"   ❌ ISSUE: Current price display is 'From $80', should be 'From $120'")
                elif current_price == "From $120":
                    print(f"   ✅ CORRECT: Price display is already 'From $120'")
                else:
                    print(f"   ⚠️  UNKNOWN: Price display is '{current_price}'")
                
                return True, packers_service
            else:
                print(f"❌ FAIL: Packers service not found in database")
                return False, None
        else:
            print(f"❌ FAIL: Could not retrieve services")
            return False, None
            
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False, None

def test_update_packers_pricing():
    """Test PUT /api/admin/services - Update Packers service pricing to correct values"""
    print_test_header("Update Packers Service Pricing")
    
    url = f"{BACKEND_URL}/admin/services"
    payload = {
        "service_id": 3,  # Packers service ID
        "name": "Packers",
        "description": "Professional packing and moving services",
        "price": "From $120",  # Updated display price
        "duration": "2-8 hours",
        "min_duration": 2.0,  # Already correct
        "max_duration": 8.0,  # Already correct
        "base_price": 120.0   # Updated base price for 2-hour minimum
    }
    
    print(f"PUT {url}")
    print(f"Payload: {json.dumps(payload, indent=2)}")
    
    try:
        response = requests.put(url, json=payload, timeout=30)
        response_data = print_response(response, "Update Packers Pricing")
        
        if response.status_code == 200 and response_data:
            if response_data.get("success") == True:
                services = response_data.get("services", [])
                print(f"✅ SUCCESS: Packers service updated successfully")
                print(f"✅ Message: {response_data.get('message')}")
                
                # Find updated Packers service
                updated_packers = None
                for service in services:
                    if service.get("id") == 3 or "packers" in service.get("name", "").lower():
                        updated_packers = service
                        break
                
                if updated_packers:
                    print(f"\n📊 UPDATED PACKERS SERVICE DATA:")
                    print(f"   - ID: {updated_packers.get('id')}")
                    print(f"   - Name: {updated_packers.get('name')}")
                    print(f"   - Price: {updated_packers.get('price')}")
                    print(f"   - Base Price: {updated_packers.get('base_price')}")
                    print(f"   - Min Duration: {updated_packers.get('min_duration')}")
                    print(f"   - Max Duration: {updated_packers.get('max_duration')}")
                    
                    # Verify the updates
                    verification_passed = True
                    
                    if updated_packers.get('base_price') == 120.0:
                        print(f"   ✅ VERIFIED: Base price updated to $120")
                    else:
                        print(f"   ❌ FAIL: Base price not updated correctly. Expected 120.0, got {updated_packers.get('base_price')}")
                        verification_passed = False
                    
                    if updated_packers.get('price') == "From $120":
                        print(f"   ✅ VERIFIED: Display price updated to 'From $120'")
                    else:
                        print(f"   ❌ FAIL: Display price not updated correctly. Expected 'From $120', got '{updated_packers.get('price')}'")
                        verification_passed = False
                    
                    if updated_packers.get('min_duration') == 2.0:
                        print(f"   ✅ VERIFIED: Min duration is correct (2 hours)")
                    else:
                        print(f"   ❌ FAIL: Min duration incorrect. Expected 2.0, got {updated_packers.get('min_duration')}")
                        verification_passed = False
                    
                    if updated_packers.get('max_duration') == 8.0:
                        print(f"   ✅ VERIFIED: Max duration is correct (8 hours)")
                    else:
                        print(f"   ❌ FAIL: Max duration incorrect. Expected 8.0, got {updated_packers.get('max_duration')}")
                        verification_passed = False
                    
                    return verification_passed, updated_packers
                else:
                    print(f"✅ SUCCESS: Packers service update completed")
                    return True, None
            else:
                print(f"❌ FAIL: success=false, message: {response_data.get('message')}")
                return False, None
        else:
            print(f"❌ FAIL: Invalid response or status code")
            return False, None
            
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False, None

def test_verify_packers_pricing_calculation():
    """Test pricing calculation logic with new Packers values"""
    print_test_header("Verify Packers Pricing Calculation Logic")
    
    # Get updated service data first
    url = f"{BACKEND_URL}/admin/services"
    
    try:
        response = requests.get(url, timeout=30)
        response_data = response.json() if response.status_code == 200 else None
        
        if not response_data or not response_data.get("success"):
            print(f"❌ FAIL: Could not retrieve services for calculation test")
            return False
        
        services = response_data.get("services", [])
        packers_service = None
        
        for service in services:
            if "packers" in service.get("name", "").lower():
                packers_service = service
                break
        
        if not packers_service:
            print(f"❌ FAIL: Packers service not found for calculation test")
            return False
        
        base_price = packers_service.get('base_price', 0)
        min_duration = packers_service.get('min_duration', 0)
        max_duration = packers_service.get('max_duration', 0)
        
        print(f"\n📊 PACKERS SERVICE PRICING DATA:")
        print(f"   - Base Price: ${base_price}")
        print(f"   - Min Duration: {min_duration} hours")
        print(f"   - Max Duration: {max_duration} hours")
        
        # Calculate hourly rate
        if min_duration > 0:
            hourly_rate = base_price / min_duration
            print(f"   - Hourly Rate: ${hourly_rate:.2f}/hour")
        else:
            print(f"❌ FAIL: Invalid min_duration for calculation")
            return False
        
        # Test pricing calculations
        print(f"\n🧮 PRICING CALCULATION TESTS:")
        
        test_cases = [
            (2, 120),  # 2 hours = $120 (base price)
            (3, 180),  # 3 hours = $180 (60 × 3)
            (4, 240),  # 4 hours = $240 (60 × 4)
            (5, 300),  # 5 hours = $300 (60 × 5)
            (6, 360),  # 6 hours = $360 (60 × 6)
            (8, 480),  # 8 hours = $480 (60 × 8)
        ]
        
        all_calculations_correct = True
        
        for hours, expected_cost in test_cases:
            if hours < min_duration:
                # Use base price for durations less than minimum
                calculated_cost = base_price
            else:
                # Calculate based on hourly rate
                calculated_cost = hourly_rate * hours
            
            if abs(calculated_cost - expected_cost) < 0.01:  # Allow for floating point precision
                print(f"   ✅ {hours} hours = ${calculated_cost:.0f} (Expected: ${expected_cost})")
            else:
                print(f"   ❌ {hours} hours = ${calculated_cost:.0f} (Expected: ${expected_cost})")
                all_calculations_correct = False
        
        # Verify the hourly rate is $60
        if abs(hourly_rate - 60.0) < 0.01:
            print(f"\n✅ SUCCESS: Hourly rate is correct ($60/hour)")
        else:
            print(f"\n❌ FAIL: Hourly rate is incorrect. Expected $60/hour, got ${hourly_rate:.2f}/hour")
            all_calculations_correct = False
        
        # Verify base price covers minimum duration
        if abs(base_price - (60.0 * min_duration)) < 0.01:
            print(f"✅ SUCCESS: Base price correctly covers {min_duration} hours at $60/hour")
        else:
            print(f"❌ FAIL: Base price doesn't match {min_duration} hours at $60/hour")
            all_calculations_correct = False
        
        return all_calculations_correct
        
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False

def test_get_updated_packers_service():
    """Test GET /api/admin/services - Verify Packers service has updated data"""
    print_test_header("Verify Updated Packers Service Data")
    
    url = f"{BACKEND_URL}/admin/services"
    
    print(f"GET {url}")
    
    try:
        response = requests.get(url, timeout=30)
        response_data = print_response(response, "Get Updated Services")
        
        if response.status_code == 200 and response_data:
            services = response_data.get("services", [])
            
            # Find Packers service
            packers_service = None
            for service in services:
                if "packers" in service.get("name", "").lower():
                    packers_service = service
                    break
            
            if packers_service:
                print(f"\n📊 FINAL PACKERS SERVICE DATA:")
                print(f"   - ID: {packers_service.get('id')}")
                print(f"   - Name: {packers_service.get('name')}")
                print(f"   - Price: {packers_service.get('price')}")
                print(f"   - Base Price: {packers_service.get('base_price')}")
                print(f"   - Min Duration: {packers_service.get('min_duration')}")
                print(f"   - Max Duration: {packers_service.get('max_duration')}")
                print(f"   - Duration: {packers_service.get('duration')}")
                
                # Final verification
                print(f"\n🔍 FINAL VERIFICATION:")
                verification_results = []
                
                # Check base_price
                if packers_service.get('base_price') == 120.0:
                    print(f"   ✅ Base Price: $120 (CORRECT)")
                    verification_results.append(True)
                else:
                    print(f"   ❌ Base Price: ${packers_service.get('base_price')} (SHOULD BE $120)")
                    verification_results.append(False)
                
                # Check display price
                if packers_service.get('price') == "From $120":
                    print(f"   ✅ Display Price: 'From $120' (CORRECT)")
                    verification_results.append(True)
                else:
                    print(f"   ❌ Display Price: '{packers_service.get('price')}' (SHOULD BE 'From $120')")
                    verification_results.append(False)
                
                # Check min_duration
                if packers_service.get('min_duration') == 2.0:
                    print(f"   ✅ Min Duration: 2 hours (CORRECT)")
                    verification_results.append(True)
                else:
                    print(f"   ❌ Min Duration: {packers_service.get('min_duration')} hours (SHOULD BE 2)")
                    verification_results.append(False)
                
                # Check max_duration
                if packers_service.get('max_duration') == 8.0:
                    print(f"   ✅ Max Duration: 8 hours (CORRECT)")
                    verification_results.append(True)
                else:
                    print(f"   ❌ Max Duration: {packers_service.get('max_duration')} hours (SHOULD BE 8)")
                    verification_results.append(False)
                
                all_correct = all(verification_results)
                
                if all_correct:
                    print(f"\n🎉 SUCCESS: All Packers service pricing values are correct!")
                else:
                    print(f"\n❌ ISSUES: Some Packers service values need correction")
                
                return all_correct, packers_service
            else:
                print(f"❌ FAIL: Packers service not found in database")
                return False, None
        else:
            print(f"❌ FAIL: Could not retrieve services")
            return False, None
            
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False, None

def run_packers_pricing_tests():
    """Run all Packers service pricing update tests"""
    print(f"🚀 Starting Packers Service Pricing Update Tests")
    print(f"Backend URL: {BACKEND_URL}")
    print(f"\n📋 REVIEW REQUEST REQUIREMENTS:")
    print(f"   - Update Packers service base_price: 120 (for minimum 2 hours)")
    print(f"   - Update display price: 'From $120'")
    print(f"   - Keep min_duration: 2 hours")
    print(f"   - Keep max_duration: 8 hours")
    print(f"   - Pricing should be: 2h=$120, 3h=$180, 4h=$240, etc. ($60/hour)")
    
    test_results = []
    
    # Test 1: Get current Packers service data
    print(f"\n🔍 STEP 1: CHECK CURRENT PACKERS SERVICE DATA")
    current_result, current_service = test_get_current_packers_service()
    test_results.append(("Get Current Packers Service", current_result))
    
    # Test 2: Update Packers service pricing
    print(f"\n🔧 STEP 2: UPDATE PACKERS SERVICE PRICING")
    update_result, updated_service = test_update_packers_pricing()
    test_results.append(("Update Packers Service Pricing", update_result))
    
    # Test 3: Verify updated Packers service data
    print(f"\n✅ STEP 3: VERIFY UPDATED PACKERS SERVICE DATA")
    verify_result, final_service = test_get_updated_packers_service()
    test_results.append(("Verify Updated Packers Service", verify_result))
    
    # Test 4: Test pricing calculation logic
    print(f"\n🧮 STEP 4: TEST PRICING CALCULATION LOGIC")
    calculation_result = test_verify_packers_pricing_calculation()
    test_results.append(("Verify Pricing Calculation Logic", calculation_result))
    
    # Print summary
    print(f"\n{'='*60}")
    print(f"PACKERS SERVICE PRICING UPDATE TEST SUMMARY")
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
        print(f"\n🎉 ALL TESTS PASSED! Packers service pricing updated successfully.")
        print(f"✅ Packers service now shows:")
        print(f"   - Base price: $120 for 2-hour minimum")
        print(f"   - Display price: 'From $120'")
        print(f"   - Hourly rate: $60/hour")
        print(f"   - Pricing: 2h=$120, 3h=$180, 4h=$240, etc.")
        return True
    else:
        print(f"\n❌ SOME TESTS FAILED: Packers service pricing update has issues.")
        print(f"Please check the failures above and retry the update.")
        return False

if __name__ == "__main__":
    success = run_packers_pricing_tests()
    sys.exit(0 if success else 1)