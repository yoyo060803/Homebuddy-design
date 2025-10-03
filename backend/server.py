from fastapi import FastAPI, APIRouter, BackgroundTasks
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime
from emails import send_booking_confirmation_email, send_customer_confirmation_email


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

class BookingRequest(BaseModel):
    service: str
    customer_name: str
    customer_email: EmailStr
    customer_phone: str
    service_address: str
    service_date: str
    service_time: str
    selected_areas: Optional[List[str]] = []
    selected_sizes: Optional[Dict[str, str]] = {}
    duration: Optional[float] = 1.0
    estimated_cost: float
    notes: Optional[str] = ""
    coupon_code: Optional[str] = None
    discount_amount: Optional[float] = 0.0
    final_cost: Optional[float] = None

class BookingResponse(BaseModel):
    booking_id: str
    status: str
    message: str

class AvailableSlots(BaseModel):
    date: str
    slots: List[str]

# Admin Models
class BlockSlotRequest(BaseModel):
    date: str
    time: str

class UnblockSlotRequest(BaseModel):
    date: str
    time: str

class BlockSlotResponse(BaseModel):
    success: bool
    message: str
    blocked_slots: List[str]

# Service Management Models
class ServiceUpdate(BaseModel):
    service_id: int
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[str] = None
    duration: Optional[str] = None
    min_duration: Optional[float] = None
    max_duration: Optional[float] = None
    base_price: Optional[float] = None
    areas: Optional[List[Dict[str, Any]]] = None

class AreaPriceUpdate(BaseModel):
    service_id: int
    area_id: str
    size: str  # small, medium, large
    price: float
    duration: float
    sqft: str

class ServiceManagementResponse(BaseModel):
    success: bool
    message: str
    services: Optional[List[Dict[str, Any]]] = None

# Admin Booking Management Models
class BookingManagementRequest(BaseModel):
    booking_id: str
    action: str  # 'confirm' or 'cancel'
    admin_notes: Optional[str] = ""

class BookingManagementResponse(BaseModel):
    success: bool
    booking_id: str
    new_status: str
    message: str

# Coupon Models
class CouponCreate(BaseModel):
    code: str
    discount_percentage: float
    usage_limit: int
    active: bool = True

class CouponUpdate(BaseModel):
    discount_percentage: Optional[float] = None
    usage_limit: Optional[int] = None
    active: Optional[bool] = None

class CouponResponse(BaseModel):
    id: str
    code: str
    discount_percentage: float
    usage_limit: int
    times_used: int
    active: bool
    created_at: str

class CouponValidation(BaseModel):
    code: str
    total_amount: float

class CouponValidationResponse(BaseModel):
    valid: bool
    message: str
    discount_percentage: Optional[float] = None
    discount_amount: Optional[float] = None
    final_amount: Optional[float] = None

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

@api_router.post("/bookings", response_model=BookingResponse)
async def create_booking(booking: BookingRequest, background_tasks: BackgroundTasks):
    """
    Create a new booking and send confirmation emails
    """
    try:
        # Generate booking ID
        booking_id = str(uuid.uuid4())
        
        # If coupon code is provided, increment its usage count
        if booking.coupon_code:
            await db.coupons.update_one(
                {"code": booking.coupon_code.upper()},
                {"$inc": {"times_used": 1}}
            )
        
        # Prepare booking data for database
        booking_data = {
            **booking.dict(),
            "booking_id": booking_id,
            "status": "pending",
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
        
        # Save to database
        await db.bookings.insert_one(booking_data)
        
        # Block the time slot
        await block_time_slot(booking.service_date, booking.service_time)
        
        # No immediate email sending - waiting for admin confirmation
        return BookingResponse(
            booking_id=booking_id,
            status="pending",
            message="Booking request submitted successfully! We will review and confirm your booking shortly."
        )
        
    except Exception as e:
        logging.error(f"Error creating booking: {str(e)}")
        return BookingResponse(
            booking_id="",
            status="error",
            message=f"Failed to create booking: {str(e)}"
        )

@api_router.get("/available-slots/{date}")
async def get_available_slots(date: str):
    """
    Get available time slots for a specific date
    """
    try:
        # Get blocked slots from database
        blocked_slots = await db.blocked_slots.find_one({"date": date})
        blocked_times = blocked_slots.get("slots", []) if blocked_slots else []
        
        # Default available slots
        all_slots = [
            "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", 
            "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
        ]
        
        # Filter out blocked slots
        available_slots = [slot for slot in all_slots if slot not in blocked_times]
        
        return {"date": date, "available_slots": available_slots}
        
    except Exception as e:
        logging.error(f"Error getting available slots: {str(e)}")
        return {"date": date, "available_slots": []}

async def block_time_slot(date: str, time: str):
    """
    Block a time slot for a specific date
    """
    try:
        # Check if date already has blocked slots
        existing_slots = await db.blocked_slots.find_one({"date": date})
        
        if existing_slots:
            # Add new time to existing blocked slots
            if time not in existing_slots["slots"]:
                await db.blocked_slots.update_one(
                    {"date": date},
                    {"$push": {"slots": time}, "$set": {"updated_at": datetime.utcnow()}}
                )
        else:
            # Create new blocked slots entry
            await db.blocked_slots.insert_one({
                "date": date,
                "slots": [time],
                "created_at": datetime.utcnow(),
                "updated_at": datetime.utcnow()
            })
            
        logging.info(f"Blocked time slot {time} on {date}")
        
    except Exception as e:
        logging.error(f"Error blocking time slot: {str(e)}")

async def unblock_time_slot(date: str, time: str):
    """
    Unblock a time slot for a specific date
    """
    try:
        # Find existing blocked slots for the date
        existing_slots = await db.blocked_slots.find_one({"date": date})
        
        if existing_slots and time in existing_slots["slots"]:
            # Remove time from blocked slots
            updated_slots = [slot for slot in existing_slots["slots"] if slot != time]
            
            if updated_slots:
                # Update with remaining slots
                await db.blocked_slots.update_one(
                    {"date": date},
                    {"$set": {"slots": updated_slots, "updated_at": datetime.utcnow()}}
                )
            else:
                # Remove document if no slots left
                await db.blocked_slots.delete_one({"date": date})
            
            logging.info(f"Unblocked time slot {time} on {date}")
        
    except Exception as e:
        logging.error(f"Error unblocking time slot: {str(e)}")

# Admin API Endpoints for Availability Management
@api_router.post("/admin/block-slot", response_model=BlockSlotResponse)
async def admin_block_slot(request: BlockSlotRequest):
    """
    Admin endpoint to block a specific time slot
    """
    try:
        await block_time_slot(request.date, request.time)
        
        # Get updated blocked slots for this date
        blocked_slots_doc = await db.blocked_slots.find_one({"date": request.date})
        current_blocked_slots = blocked_slots_doc.get("slots", []) if blocked_slots_doc else []
        
        return BlockSlotResponse(
            success=True,
            message=f"Successfully blocked {request.time} on {request.date}",
            blocked_slots=current_blocked_slots
        )
    except Exception as e:
        logging.error(f"Error in admin block slot: {str(e)}")
        return BlockSlotResponse(
            success=False,
            message=f"Failed to block slot: {str(e)}",
            blocked_slots=[]
        )

@api_router.delete("/admin/block-slot", response_model=BlockSlotResponse)
async def admin_unblock_slot(request: UnblockSlotRequest):
    """
    Admin endpoint to unblock a specific time slot
    """
    try:
        # Check if date exists in blocked slots
        existing_slots = await db.blocked_slots.find_one({"date": request.date})
        
        if not existing_slots:
            return BlockSlotResponse(
                success=False,
                message=f"No blocked slots found for {request.date}",
                blocked_slots=[]
            )
        
        if request.time not in existing_slots["slots"]:
            return BlockSlotResponse(
                success=False,
                message=f"{request.time} is not currently blocked on {request.date}",
                blocked_slots=existing_slots["slots"]
            )
        
        # Remove the time from blocked slots
        await db.blocked_slots.update_one(
            {"date": request.date},
            {"$pull": {"slots": request.time}, "$set": {"updated_at": datetime.utcnow()}}
        )
        
        # If no slots left, delete the document
        updated_doc = await db.blocked_slots.find_one({"date": request.date})
        if updated_doc and len(updated_doc["slots"]) == 0:
            await db.blocked_slots.delete_one({"date": request.date})
            current_blocked_slots = []
        else:
            current_blocked_slots = updated_doc["slots"] if updated_doc else []
        
        return BlockSlotResponse(
            success=True,
            message=f"Successfully unblocked {request.time} on {request.date}",
            blocked_slots=current_blocked_slots
        )
        
    except Exception as e:
        logging.error(f"Error in admin unblock slot: {str(e)}")
        return BlockSlotResponse(
            success=False,
            message=f"Failed to unblock slot: {str(e)}",
            blocked_slots=[]
        )

@api_router.get("/admin/blocked-slots/{date}")
async def get_blocked_slots_for_date(date: str):
    """
    Admin endpoint to get all blocked slots for a specific date
    """
    try:
        blocked_slots_doc = await db.blocked_slots.find_one({"date": date})
        blocked_slots = blocked_slots_doc.get("slots", []) if blocked_slots_doc else []
        
        # Default available slots for reference
        all_slots = [
            "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", 
            "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"
        ]
        
        available_slots = [slot for slot in all_slots if slot not in blocked_slots]
        
        return {
            "date": date,
            "blocked_slots": blocked_slots,
            "available_slots": available_slots,
            "all_default_slots": all_slots
        }
        
    except Exception as e:
        logging.error(f"Error getting blocked slots for date: {str(e)}")
        return {
            "date": date,
            "blocked_slots": [],
            "available_slots": [],
            "all_default_slots": []
        }

@api_router.get("/admin/blocked-slots")
async def get_all_blocked_slots():
    """
    Admin endpoint to get all blocked slots across all dates
    """
    try:
        blocked_slots = await db.blocked_slots.find().to_list(1000)
        return {
            "blocked_slots": blocked_slots,
            "total_dates": len(blocked_slots)
        }
    except Exception as e:
        logging.error(f"Error getting all blocked slots: {str(e)}")
        return {
            "blocked_slots": [],
            "total_dates": 0
        }

@api_router.delete("/admin/blocked-slots/{date}")
async def clear_all_blocked_slots_for_date(date: str):
    """
    Admin endpoint to clear all blocked slots for a specific date
    """
    try:
        result = await db.blocked_slots.delete_one({"date": date})
        
        if result.deleted_count > 0:
            return {
                "success": True,
                "message": f"Successfully cleared all blocked slots for {date}",
                "date": date
            }
        else:
            return {
                "success": False,
                "message": f"No blocked slots found for {date}",
                "date": date
            }
            
    except Exception as e:
        logging.error(f"Error clearing blocked slots for date: {str(e)}")
        return {
            "success": False,
            "message": f"Failed to clear blocked slots: {str(e)}",
            "date": date
        }

# Service Management Admin Endpoints
@api_router.get("/admin/services", response_model=ServiceManagementResponse)
async def get_all_services():
    """
    Admin endpoint to get all services with current pricing
    """
    try:
        services = await db.services.find().to_list(1000)
        
        # If no services in database, return empty list (frontend will use mock data)
        if not services:
            return ServiceManagementResponse(
                success=True,
                message="No services found in database, using mock data",
                services=[]
            )
        
        # Convert ObjectId to string for JSON serialization
        for service in services:
            if "_id" in service:
                service["_id"] = str(service["_id"])
            
        return ServiceManagementResponse(
            success=True,
            message="Services retrieved successfully",
            services=services
        )
    except Exception as e:
        logging.error(f"Error getting services: {str(e)}")
        return ServiceManagementResponse(
            success=False,
            message=f"Failed to get services: {str(e)}",
            services=[]
        )

@api_router.put("/admin/services", response_model=ServiceManagementResponse)
async def update_service(service_update: ServiceUpdate):
    """
    Admin endpoint to update service details
    """
    try:
        # Prepare update data
        update_data = {k: v for k, v in service_update.dict().items() if v is not None and k != 'service_id'}
        update_data["updated_at"] = datetime.utcnow()
        
        if not update_data:
            return ServiceManagementResponse(
                success=False,
                message="No valid fields provided for update",
                services=[]
            )
        
        # Update service in database
        result = await db.services.update_one(
            {"id": service_update.service_id},
            {"$set": update_data}
        )
        
        if result.matched_count == 0:
            # Service doesn't exist, create it
            service_data = service_update.dict()
            service_data["id"] = service_update.service_id
            service_data["created_at"] = datetime.utcnow()
            service_data["updated_at"] = datetime.utcnow()
            
            await db.services.insert_one(service_data)
            message = f"Service {service_update.service_id} created successfully"
        else:
            message = f"Service {service_update.service_id} updated successfully"
        
        # Get updated services and convert ObjectId to string
        services = await db.services.find().to_list(1000)
        
        # Convert ObjectId to string for JSON serialization
        for service in services:
            if "_id" in service:
                service["_id"] = str(service["_id"])
        
        return ServiceManagementResponse(
            success=True,
            message=message,
            services=services
        )
        
    except Exception as e:
        logging.error(f"Error updating service: {str(e)}")
        return ServiceManagementResponse(
            success=False,
            message=f"Failed to update service: {str(e)}",
            services=[]
        )

@api_router.put("/admin/services/area-price", response_model=ServiceManagementResponse)
async def update_area_price(area_update: AreaPriceUpdate):
    """
    Admin endpoint to update area pricing for house cleaning service
    """
    try:
        # Update area pricing in the service document
        result = await db.services.update_one(
            {
                "id": area_update.service_id,
                "areas.id": area_update.area_id
            },
            {
                "$set": {
                    f"areas.$.sizes.{area_update.size}.price": area_update.price,
                    f"areas.$.sizes.{area_update.size}.duration": area_update.duration,
                    f"areas.$.sizes.{area_update.size}.sqft": area_update.sqft,
                    "updated_at": datetime.utcnow()
                }
            }
        )
        
        if result.matched_count == 0:
            return ServiceManagementResponse(
                success=False,
                message=f"Service {area_update.service_id} or area {area_update.area_id} not found",
                services=[]
            )
        
        # Get updated services and convert ObjectId to string
        services = await db.services.find().to_list(1000)
        
        # Convert ObjectId to string for JSON serialization
        for service in services:
            if "_id" in service:
                service["_id"] = str(service["_id"])
        
        return ServiceManagementResponse(
            success=True,
            message=f"Area pricing updated successfully for {area_update.area_id} - {area_update.size}",
            services=services
        )
        
    except Exception as e:
        logging.error(f"Error updating area price: {str(e)}")
        return ServiceManagementResponse(
            success=False,
            message=f"Failed to update area price: {str(e)}",
            services=[]
        )

@api_router.get("/bookings")
async def get_bookings(status: Optional[str] = None):
    """
    Get all bookings with optional status filter (for admin purposes)
    """
    try:
        filter_query = {"status": status} if status else {}
        bookings = await db.bookings.find(filter_query).sort("created_at", -1).to_list(1000)
        
        # Convert ObjectId to string for JSON serialization
        for booking in bookings:
            booking['_id'] = str(booking['_id'])
            
        return {
            "success": True,
            "bookings": bookings,
            "total": len(bookings)
        }
    except Exception as e:
        logging.error(f"Error getting bookings: {str(e)}")
        return {
            "success": False,
            "bookings": [],
            "total": 0,
            "error": str(e)
        }

# Admin Booking Management Endpoints
@api_router.put("/admin/booking-management", response_model=BookingManagementResponse)
async def admin_manage_booking(request: BookingManagementRequest, background_tasks: BackgroundTasks):
    """
    Confirm or cancel a booking and send appropriate email
    """
    try:
        # Get booking details
        booking = await db.bookings.find_one({"booking_id": request.booking_id})
        
        if not booking:
            return BookingManagementResponse(
                success=False,
                booking_id=request.booking_id,
                new_status="not_found",
                message="Booking not found"
            )
        
        # Update booking status
        new_status = "confirmed" if request.action == "confirm" else "cancelled"
        
        await db.bookings.update_one(
            {"booking_id": request.booking_id},
            {
                "$set": {
                    "status": new_status,
                    "admin_notes": request.admin_notes,
                    "updated_at": datetime.utcnow()
                }
            }
        )
        
        # Prepare email data
        email_data = {
            "booking_id": booking["booking_id"],
            "service": booking["service"],
            "customer_name": booking["customer_name"],
            "customer_email": booking["customer_email"],
            "customer_phone": booking["customer_phone"],
            "service_address": booking["service_address"],
            "service_date": booking["service_date"],
            "service_time": booking["service_time"],
            "duration": f"{booking['duration']} hour{'s' if booking['duration'] != 1 else ''}",
            "estimated_cost": booking["estimated_cost"],
            "notes": booking.get("notes", ""),
            "admin_notes": request.admin_notes,
            "selected_areas": booking.get("selected_areas", []),
        }
        
        # Add area details for house cleaning
        if booking["service"] == "House Cleaning" and booking.get("selected_areas"):
            area_details = []
            selected_sizes = booking.get("selected_sizes", {})
            for area in booking["selected_areas"]:
                size = selected_sizes.get(area, "small")
                area_details.append(f"{area.replace('-', ' ').title()} - {size.title()} size")
            email_data["area_details"] = area_details
        
        # Send appropriate email
        if request.action == "confirm":
            # Send confirmation email to customer
            background_tasks.add_task(send_customer_confirmation_email, booking["customer_email"], email_data)
            message = "Booking confirmed successfully! Confirmation email sent to customer."
        else:
            # Send cancellation email to customer (we need to create this function)
            # For now, we'll use the existing confirmation email function with modified data
            email_data["status"] = "cancelled"
            background_tasks.add_task(send_customer_confirmation_email, booking["customer_email"], email_data)
            
            # Unblock the time slot when cancelled
            await unblock_time_slot(booking["service_date"], booking["service_time"])
            message = "Booking cancelled successfully! Cancellation email sent to customer."
        
        return BookingManagementResponse(
            success=True,
            booking_id=request.booking_id,
            new_status=new_status,
            message=message
        )
        
    except Exception as e:
        logging.error(f"Error managing booking: {str(e)}")
        return BookingManagementResponse(
            success=False,
            booking_id=request.booking_id,
            new_status="error",
            message=f"Error managing booking: {str(e)}"
        )

# ==================== COUPON ENDPOINTS ====================

@api_router.post("/coupons", response_model=CouponResponse)
async def create_coupon(coupon: CouponCreate):
    """
    Create a new coupon code (Admin only)
    """
    try:
        # Check if coupon code already exists
        existing = await db.coupons.find_one({"code": coupon.code.upper()})
        if existing:
            raise Exception("Coupon code already exists")
        
        coupon_id = str(uuid.uuid4())
        coupon_data = {
            **coupon.dict(),
            "id": coupon_id,
            "code": coupon.code.upper(),
            "times_used": 0,
            "created_at": datetime.utcnow().isoformat()
        }
        
        await db.coupons.insert_one(coupon_data)
        
        return CouponResponse(**coupon_data)
    except Exception as e:
        logging.error(f"Error creating coupon: {str(e)}")
        raise

@api_router.get("/coupons", response_model=List[CouponResponse])
async def get_all_coupons():
    """
    Get all coupons (Admin only)
    """
    try:
        coupons = await db.coupons.find().to_list(length=None)
        return [CouponResponse(**{**c, "id": c.get("id", str(c.get("_id")))}) for c in coupons]
    except Exception as e:
        logging.error(f"Error getting coupons: {str(e)}")
        return []

@api_router.put("/coupons/{coupon_id}")
async def update_coupon(coupon_id: str, update: CouponUpdate):
    """
    Update a coupon (Admin only)
    """
    try:
        update_data = {k: v for k, v in update.dict().items() if v is not None}
        
        result = await db.coupons.update_one(
            {"id": coupon_id},
            {"$set": update_data}
        )
        
        if result.modified_count == 0:
            raise Exception("Coupon not found or no changes made")
        
        return {"success": True, "message": "Coupon updated successfully"}
    except Exception as e:
        logging.error(f"Error updating coupon: {str(e)}")
        raise

@api_router.delete("/coupons/{coupon_id}")
async def delete_coupon(coupon_id: str):
    """
    Delete a coupon (Admin only)
    """
    try:
        result = await db.coupons.delete_one({"id": coupon_id})
        
        if result.deleted_count == 0:
            raise Exception("Coupon not found")
        
        return {"success": True, "message": "Coupon deleted successfully"}
    except Exception as e:
        logging.error(f"Error deleting coupon: {str(e)}")
        raise

@api_router.post("/coupons/validate", response_model=CouponValidationResponse)
async def validate_coupon(validation: CouponValidation):
    """
    Validate a coupon code and calculate discount
    """
    try:
        coupon = await db.coupons.find_one({"code": validation.code.upper()})
        
        if not coupon:
            return CouponValidationResponse(
                valid=False,
                message="Invalid coupon code"
            )
        
        if not coupon.get("active", True):
            return CouponValidationResponse(
                valid=False,
                message="This coupon is no longer active"
            )
        
        times_used = coupon.get("times_used", 0)
        usage_limit = coupon.get("usage_limit", 0)
        
        if times_used >= usage_limit:
            return CouponValidationResponse(
                valid=False,
                message="This coupon has reached its usage limit"
            )
        
        discount_percentage = coupon.get("discount_percentage", 0)
        discount_amount = (validation.total_amount * discount_percentage) / 100
        final_amount = validation.total_amount - discount_amount
        
        return CouponValidationResponse(
            valid=True,
            message=f"{discount_percentage}% discount applied!",
            discount_percentage=discount_percentage,
            discount_amount=round(discount_amount, 2),
            final_amount=round(final_amount, 2)
        )
    except Exception as e:
        logging.error(f"Error validating coupon: {str(e)}")
        return CouponValidationResponse(
            valid=False,
            message="Error validating coupon"
        )

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
