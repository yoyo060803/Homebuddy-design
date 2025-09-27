#!/usr/bin/env python3
"""
House Cleaning Pricing Structure Update Test
Tests and implements the new pricing structure as per review request:

REVIEW REQUEST REQUIREMENTS:
1. Main service price: Change to "From $20"
2. Bedroom pricing: Small $25, Medium $32, Large $39
3. Kitchen pricing: Small $23, Medium $36, Large $49  
4. Living Room pricing: Small $30, Medium $42, Large $54
5. Washroom pricing: Small $40, Medium $50, Large $60
6. Full House pricing: Small $175, Medium $250, Large $400
"""

import requests
import json
import sys
from datetime import datetime

# Backend URL - use internal localhost for testing
BACKEND_URL = "http://localhost:8001/api"

def print_test_header(test_name):
    print(f"\n{'='*60}")
    print(f"TESTING: {test_name}")
    print(f"{'='*60}")

def print_response(response, test_name):
    print(f"\n--- {test_name} Response ---")
    print(f"Status Code: {response.status_code}")
    try:
        response_json = response.json()
        print(f"Response Body: {json.dumps(response_json, indent=2)}")
        return response_json
    except:
        print(f"Response Text: {response.text}")
        return None

def test_current_house_cleaning_pricing():
    """Test current House Cleaning pricing structure before updates"""
    print_test_header("Current House Cleaning Pricing Structure")
    
    try:
        # Get current services
        url = f"{BACKEND_URL}/admin/services"
        print(f"GET {url}")
        
        response = requests.get(url, timeout=30)
        response_data = print_response(response, "Current House Cleaning Pricing")
        
        if response.status_code != 200 or not response_data:
            print(f"❌ FAIL: Could not retrieve current services")
            return False, None
        
        services = response_data.get("services", [])
        house_cleaning_service = None
        
        # Find House Cleaning service
        for service in services:
            if "house cleaning" in service.get("name", "").lower():
                house_cleaning_service = service
                break
        
        if not house_cleaning_service:
            print(f"❌ FAIL: House Cleaning service not found")
            return False, None
        
        print(f"\n📊 CURRENT HOUSE CLEANING PRICING:")
        print(f"   - Service ID: {house_cleaning_service.get('id')}")
        print(f"   - Main Price: {house_cleaning_service.get('price')}")
        print(f"   - Duration: {house_cleaning_service.get('duration')}")
        
        areas = house_cleaning_service.get("areas", [])
        current_pricing = {}
        
        for area in areas:
            area_id = area.get("id")
            area_name = area.get("name")
            sizes = area.get("sizes", {})
            
            print(f"\n   - {area_name} ({area_id}):")
            current_pricing[area_id] = {"name": area_name, "sizes": {}}
            
            for size, details in sizes.items():
                price = details.get("price")
                duration = details.get("duration")
                sqft = details.get("sqft")
                print(f"     └─ {size.title()}: ${price} ({sqft})")
                current_pricing[area_id]["sizes"][size] = {
                    "price": price,
                    "duration": duration,
                    "sqft": sqft
                }
        
        return True, current_pricing
        
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False, None

def test_update_house_cleaning_main_price():
    """Update House Cleaning main service price to 'From $20'"""
    print_test_header("Update House Cleaning Main Price")
    
    try:
        url = f"{BACKEND_URL}/admin/services"
        payload = {
            "service_id": 1,
            "name": "House Cleaning",
            "price": "From $20",
            "duration": "30min-6 hours",
            "min_duration": 0.5,
            "max_duration": 6.0,
            "base_price": 20.0
        }
        
        print(f"PUT {url}")
        print(f"Payload: {json.dumps(payload, indent=2)}")
        
        response = requests.put(url, json=payload, timeout=30)
        response_data = print_response(response, "Update Main Price")
        
        if response.status_code != 200 or not response_data:
            print(f"❌ FAIL: Could not update main service price")
            return False
        
        if not response_data.get("success"):
            print(f"❌ FAIL: Main price update failed: {response_data.get('message')}")
            return False
        
        print(f"✅ SUCCESS: House Cleaning main price updated to 'From $20'")
        return True
        
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False

def test_update_area_pricing():
    """Update all area pricing according to review request"""
    print_test_header("Update House Cleaning Area Pricing")
    
    # Review request pricing structure
    new_pricing = {
        "bedroom": {
            "name": "Bedroom",
            "sizes": {
                "small": {"price": 25.0, "duration": 0.5, "sqft": "less than 100 sq ft."},
                "medium": {"price": 32.0, "duration": 0.75, "sqft": "101-200 sq ft."},
                "large": {"price": 39.0, "duration": 1.0, "sqft": "more than 200-300 sq ft."}
            }
        },
        "kitchen": {
            "name": "Kitchen", 
            "sizes": {
                "small": {"price": 23.0, "duration": 0.5, "sqft": "less than 100 sq ft."},
                "medium": {"price": 36.0, "duration": 0.75, "sqft": "101-200 sq ft."},
                "large": {"price": 49.0, "duration": 1.0, "sqft": "more than 200-300 sq ft."}
            }
        },
        "living-room": {
            "name": "Living Room",
            "sizes": {
                "small": {"price": 30.0, "duration": 0.5, "sqft": "less than 100 sq ft."},
                "medium": {"price": 42.0, "duration": 0.75, "sqft": "101-200 sq ft."},
                "large": {"price": 54.0, "duration": 1.0, "sqft": "more than 200-300 sq ft."}
            }
        },
        "bathroom": {  # Note: Review request says "Washroom" but database has "bathroom"
            "name": "Washroom",  # Update name to match review request
            "sizes": {
                "small": {"price": 40.0, "duration": 0.5, "sqft": "less than 50 sq ft."},
                "medium": {"price": 50.0, "duration": 0.75, "sqft": "50-100 sq ft."},
                "large": {"price": 60.0, "duration": 1.0, "sqft": "more than 100-200 sq ft."}
            }
        },
        "full-house": {
            "name": "Full House",
            "sizes": {
                "small": {"price": 175.0, "duration": 3.0, "sqft": "1 bed bath"},
                "medium": {"price": 250.0, "duration": 4.5, "sqft": "2 bed bath"},
                "large": {"price": 400.0, "duration": 6.0, "sqft": "2-5 bed bath"}
            }
        }
    }
    
    success_count = 0
    total_updates = 0
    
    try:
        for area_id, area_data in new_pricing.items():
            area_name = area_data["name"]
            print(f"\n🔄 Updating {area_name} ({area_id}) pricing...")
            
            for size, size_data in area_data["sizes"].items():
                total_updates += 1
                price = size_data["price"]
                duration = size_data["duration"]
                sqft = size_data["sqft"]
                
                print(f"   └─ {size.title()}: ${price} ({sqft})")
                
                # Update area price via API
                url = f"{BACKEND_URL}/admin/services/area-price"
                payload = {
                    "service_id": 1,
                    "area_id": area_id,
                    "size": size,
                    "price": price,
                    "duration": duration,
                    "sqft": sqft
                }
                
                response = requests.put(url, json=payload, timeout=30)
                
                if response.status_code == 200:
                    response_data = response.json()
                    if response_data.get("success"):
                        print(f"      ✅ SUCCESS: {area_name} {size} updated to ${price}")
                        success_count += 1
                    else:
                        print(f"      ❌ FAIL: {area_name} {size} update failed: {response_data.get('message')}")
                else:
                    print(f"      ❌ FAIL: {area_name} {size} HTTP error: {response.status_code}")
        
        print(f"\n📊 AREA PRICING UPDATE SUMMARY:")
        print(f"   - Total updates attempted: {total_updates}")
        print(f"   - Successful updates: {success_count}")
        print(f"   - Failed updates: {total_updates - success_count}")
        
        if success_count == total_updates:
            print(f"✅ SUCCESS: All area pricing updates completed successfully")
            return True
        else:
            print(f"❌ PARTIAL SUCCESS: {success_count}/{total_updates} updates completed")
            return False
        
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False

def test_verify_new_pricing_structure():
    """Verify the new pricing structure matches review request"""
    print_test_header("Verify New House Cleaning Pricing Structure")
    
    # Expected pricing from review request
    expected_pricing = {
        "main_price": "From $20",
        "areas": {
            "bedroom": {
                "small": 25.0, "medium": 32.0, "large": 39.0
            },
            "kitchen": {
                "small": 23.0, "medium": 36.0, "large": 49.0
            },
            "living-room": {
                "small": 30.0, "medium": 42.0, "large": 54.0
            },
            "bathroom": {  # Database ID is "bathroom" but name should be "Washroom"
                "small": 40.0, "medium": 50.0, "large": 60.0
            },
            "full-house": {
                "small": 175.0, "medium": 250.0, "large": 400.0
            }
        }
    }
    
    try:
        # Get updated services
        url = f"{BACKEND_URL}/admin/services"
        response = requests.get(url, timeout=30)
        response_data = print_response(response, "Verify New Pricing")
        
        if response.status_code != 200 or not response_data:
            print(f"❌ FAIL: Could not retrieve updated services")
            return False
        
        services = response_data.get("services", [])
        house_cleaning_service = None
        
        # Find House Cleaning service
        for service in services:
            if "house cleaning" in service.get("name", "").lower():
                house_cleaning_service = service
                break
        
        if not house_cleaning_service:
            print(f"❌ FAIL: House Cleaning service not found")
            return False
        
        verification_results = []
        
        # Verify main price
        current_main_price = house_cleaning_service.get("price")
        if current_main_price == expected_pricing["main_price"]:
            print(f"✅ SUCCESS: Main price correct: {current_main_price}")
            verification_results.append(True)
        else:
            print(f"❌ FAIL: Main price incorrect. Expected '{expected_pricing['main_price']}', got '{current_main_price}'")
            verification_results.append(False)
        
        # Verify area pricing
        areas = house_cleaning_service.get("areas", [])
        
        print(f"\n📊 PRICING VERIFICATION:")
        
        for area in areas:
            area_id = area.get("id")
            area_name = area.get("name")
            sizes = area.get("sizes", {})
            
            if area_id in expected_pricing["areas"]:
                expected_area_pricing = expected_pricing["areas"][area_id]
                print(f"\n   - {area_name} ({area_id}):")
                
                # Special check for bathroom/washroom name
                if area_id == "bathroom" and area_name != "Washroom":
                    print(f"     ⚠️  WARNING: Area name is '{area_name}', should be 'Washroom' per review request")
                
                for size, details in sizes.items():
                    current_price = details.get("price")
                    expected_price = expected_area_pricing.get(size)
                    
                    if current_price == expected_price:
                        print(f"     ✅ {size.title()}: ${current_price} (correct)")
                        verification_results.append(True)
                    else:
                        print(f"     ❌ {size.title()}: ${current_price} (expected ${expected_price})")
                        verification_results.append(False)
            else:
                print(f"   ⚠️  WARNING: Unexpected area found: {area_name} ({area_id})")
        
        # Final verification
        total_checks = len(verification_results)
        passed_checks = sum(verification_results)
        
        print(f"\n📊 VERIFICATION SUMMARY:")
        print(f"   - Total checks: {total_checks}")
        print(f"   - Passed checks: {passed_checks}")
        print(f"   - Failed checks: {total_checks - passed_checks}")
        
        if passed_checks == total_checks:
            print(f"🎉 SUCCESS: All pricing verification checks passed!")
            print(f"   House Cleaning pricing structure matches review request requirements")
            return True
        else:
            print(f"❌ FAIL: {total_checks - passed_checks} verification checks failed")
            print(f"   House Cleaning pricing structure does not fully match review request")
            return False
        
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False

def test_create_booking_with_new_pricing():
    """Test creating a booking with the new pricing structure"""
    print_test_header("Test Booking with New Pricing Structure")
    
    try:
        # Test booking with new Living Room Small pricing ($30)
        url = f"{BACKEND_URL}/bookings"
        payload = {
            "service": "House Cleaning",
            "customer_name": "Pricing Test Customer",
            "customer_email": "pricing.test@example.com",
            "customer_phone": "(555) 999-0000",
            "service_address": "789 Pricing Test St, Vancouver BC",
            "service_date": "2025-10-01",
            "service_time": "9:00 AM",
            "selected_areas": ["living-room"],
            "selected_sizes": {"living-room": "small"},
            "duration": 0.5,
            "estimated_cost": 30.0,  # New price for Living Room Small
            "notes": "Test booking with new pricing structure"
        }
        
        print(f"POST {url}")
        print(f"Payload: {json.dumps(payload, indent=2)}")
        
        response = requests.post(url, json=payload, timeout=30)
        response_data = print_response(response, "New Pricing Booking Test")
        
        if response.status_code == 200 and response_data:
            booking_id = response_data.get("booking_id")
            status = response_data.get("status")
            
            if booking_id and status == "pending":
                print(f"✅ SUCCESS: Booking created with new pricing structure")
                print(f"   - Booking ID: {booking_id}")
                print(f"   - Status: {status}")
                print(f"   - Living Room Small cost: $30 (new price)")
                return True, booking_id
            else:
                print(f"❌ FAIL: Booking creation issue: {response_data}")
                return False, None
        else:
            print(f"❌ FAIL: Booking creation failed")
            return False, None
        
    except Exception as e:
        print(f"❌ ERROR: {str(e)}")
        return False, None

def run_house_cleaning_pricing_update_test():
    """Run complete House Cleaning pricing structure update test"""
    print(f"🚀 Starting House Cleaning Pricing Structure Update Test")
    print(f"Backend URL: {BACKEND_URL}")
    print(f"\n📋 REVIEW REQUEST REQUIREMENTS:")
    print(f"   1. Main service price: Change to 'From $20'")
    print(f"   2. Bedroom pricing: Small $25, Medium $32, Large $39")
    print(f"   3. Kitchen pricing: Small $23, Medium $36, Large $49")
    print(f"   4. Living Room pricing: Small $30, Medium $42, Large $54")
    print(f"   5. Washroom pricing: Small $40, Medium $50, Large $60")
    print(f"   6. Full House pricing: Small $175, Medium $250, Large $400")
    
    test_results = []
    
    # Step 1: Check current pricing structure
    current_result, current_pricing = test_current_house_cleaning_pricing()
    test_results.append(("Current House Cleaning Pricing Check", current_result))
    
    if not current_result:
        print(f"❌ CRITICAL: Cannot proceed without current pricing data")
        return
    
    # Step 2: Update main service price
    main_price_result = test_update_house_cleaning_main_price()
    test_results.append(("Update Main Service Price", main_price_result))
    
    # Step 3: Update area pricing
    area_pricing_result = test_update_area_pricing()
    test_results.append(("Update Area Pricing", area_pricing_result))
    
    # Step 4: Verify new pricing structure
    verification_result = test_verify_new_pricing_structure()
    test_results.append(("Verify New Pricing Structure", verification_result))
    
    # Step 5: Test booking with new pricing
    booking_result, booking_id = test_create_booking_with_new_pricing()
    test_results.append(("Test Booking with New Pricing", booking_result))
    
    # Print summary
    print(f"\n{'='*60}")
    print(f"HOUSE CLEANING PRICING UPDATE TEST SUMMARY")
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
        print(f"\n🎉 ALL TESTS PASSED!")
        print(f"House Cleaning pricing structure successfully updated to match review request!")
        print(f"\n📊 NEW PRICING STRUCTURE IMPLEMENTED:")
        print(f"   ✅ Main Price: From $20")
        print(f"   ✅ Bedroom: Small $25, Medium $32, Large $39")
        print(f"   ✅ Kitchen: Small $23, Medium $36, Large $49")
        print(f"   ✅ Living Room: Small $30, Medium $42, Large $54")
        print(f"   ✅ Washroom: Small $40, Medium $50, Large $60")
        print(f"   ✅ Full House: Small $175, Medium $250, Large $400")
    else:
        print(f"\n❌ {failed} TEST(S) FAILED")
        print(f"House Cleaning pricing structure update incomplete")
        
        if verification_result:
            print(f"✅ Pricing verification passed - structure matches review request")
        else:
            print(f"❌ Pricing verification failed - structure does not match review request")

if __name__ == "__main__":
    run_house_cleaning_pricing_update_test()