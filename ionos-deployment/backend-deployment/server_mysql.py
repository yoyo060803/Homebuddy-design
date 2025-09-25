from fastapi import FastAPI, APIRouter, BackgroundTasks
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import aiomysql
import asyncio
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime
import json
from emails import send_booking_confirmation_email, send_customer_confirmation_email


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MySQL connection configuration
MYSQL_CONFIG = {
    'host': os.environ.get('MYSQL_HOST', 'localhost'),
    'port': int(os.environ.get('MYSQL_PORT', 3306)),
    'user': os.environ.get('MYSQL_USER'),
    'password': os.environ.get('MYSQL_PASSWORD'),
    'db': os.environ.get('MYSQL_DATABASE', 'homebuddy_services'),
    'charset': 'utf8mb4',
    'autocommit': True
}

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Global connection pool
mysql_pool = None

async def init_db():
    """Initialize MySQL connection pool and create tables"""
    global mysql_pool
    mysql_pool = await aiomysql.create_pool(**MYSQL_CONFIG)
    
    # Create tables if they don't exist
    async with mysql_pool.acquire() as conn:
        async with conn.cursor() as cur:
            # Status checks table
            await cur.execute("""
                CREATE TABLE IF NOT EXISTS status_checks (
                    id VARCHAR(36) PRIMARY KEY,
                    client_name VARCHAR(255) NOT NULL,
                    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
                )
            """)
            
            # Bookings table
            await cur.execute("""
                CREATE TABLE IF NOT EXISTS bookings (
                    booking_id VARCHAR(36) PRIMARY KEY,
                    service VARCHAR(255) NOT NULL,
                    customer_name VARCHAR(255) NOT NULL,
                    customer_email VARCHAR(255) NOT NULL,
                    customer_phone VARCHAR(50) NOT NULL,
                    service_address TEXT NOT NULL,
                    service_date DATE NOT NULL,
                    service_time VARCHAR(20) NOT NULL,
                    selected_areas JSON,
                    selected_sizes JSON,
                    duration DECIMAL(4,2) DEFAULT 1.0,
                    estimated_cost DECIMAL(10,2) NOT NULL,
                    notes TEXT,
                    status VARCHAR(50) DEFAULT 'confirmed',
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                )
            """)
            
            # Blocked slots table
            await cur.execute("""
                CREATE TABLE IF NOT EXISTS blocked_slots (
                    id INT AUTO_INCREMENT PRIMARY KEY,
                    date DATE NOT NULL,
                    slots JSON NOT NULL,
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                    UNIQUE KEY unique_date (date)
                )
            """)
            
            # Services table
            await cur.execute("""
                CREATE TABLE IF NOT EXISTS services (
                    id INT PRIMARY KEY,
                    name VARCHAR(255) NOT NULL,
                    description TEXT,
                    price VARCHAR(100),
                    duration VARCHAR(100),
                    min_duration DECIMAL(4,2),
                    max_duration DECIMAL(4,2),
                    base_price DECIMAL(10,2),
                    areas JSON,
                    features JSON,
                    category VARCHAR(100),
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                )
            """)
            
            await conn.commit()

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

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.dict())
    
    async with mysql_pool.acquire() as conn:
        async with conn.cursor() as cur:
            await cur.execute(
                "INSERT INTO status_checks (id, client_name, timestamp) VALUES (%s, %s, %s)",
                (status_obj.id, status_obj.client_name, status_obj.timestamp)
            )
            await conn.commit()
    
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    async with mysql_pool.acquire() as conn:
        async with conn.cursor(aiomysql.DictCursor) as cur:
            await cur.execute("SELECT * FROM status_checks ORDER BY timestamp DESC LIMIT 1000")
            status_checks = await cur.fetchall()
            return [StatusCheck(**status_check) for status_check in status_checks]

@api_router.post("/bookings", response_model=BookingResponse)
async def create_booking(booking: BookingRequest, background_tasks: BackgroundTasks):
    """
    Create a new booking and send confirmation emails
    """
    try:
        # Generate booking ID
        booking_id = str(uuid.uuid4())
        
        # Save to database
        async with mysql_pool.acquire() as conn:
            async with conn.cursor() as cur:
                await cur.execute("""
                    INSERT INTO bookings (booking_id, service, customer_name, customer_email, 
                                        customer_phone, service_address, service_date, service_time,
                                        selected_areas, selected_sizes, duration, estimated_cost, notes, status)
                    VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                """, (
                    booking_id, booking.service, booking.customer_name, booking.customer_email,
                    booking.customer_phone, booking.service_address, booking.service_date, 
                    booking.service_time, json.dumps(booking.selected_areas), json.dumps(booking.selected_sizes),
                    booking.duration, booking.estimated_cost, booking.notes, "confirmed"
                ))
                await conn.commit()
        
        # Block the time slot
        await block_time_slot(booking.service_date, booking.service_time)
        
        # Prepare email data
        email_data = {
            "booking_id": booking_id,
            "service": booking.service,
            "customer_name": booking.customer_name,
            "customer_email": booking.customer_email,
            "customer_phone": booking.customer_phone,
            "service_address": booking.service_address,
            "service_date": booking.service_date,
            "service_time": booking.service_time,
            "duration": f"{booking.duration} hour{'s' if booking.duration != 1 else ''}",
            "estimated_cost": booking.estimated_cost,
            "notes": booking.notes or "None",
            "selected_areas": booking.selected_areas,
        }
        
        # Add area details for house cleaning
        if booking.service == "House Cleaning" and booking.selected_areas:
            area_details = []
            for area in booking.selected_areas:
                size = booking.selected_sizes.get(area, "small")
                area_details.append(f"{area.replace('-', ' ').title()} - {size.title()} size")
            email_data["area_details"] = area_details
        
        # Send emails in background
        background_tasks.add_task(send_booking_confirmation_email, email_data)
        background_tasks.add_task(send_customer_confirmation_email, booking.customer_email, email_data)
        
        return BookingResponse(
            booking_id=booking_id,
            status="confirmed",
            message="Booking confirmed successfully! Confirmation emails have been sent."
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
        async with mysql_pool.acquire() as conn:
            async with conn.cursor(aiomysql.DictCursor) as cur:
                await cur.execute("SELECT slots FROM blocked_slots WHERE date = %s", (date,))
                result = await cur.fetchone()
                
                blocked_times = []
                if result and result['slots']:
                    blocked_times = json.loads(result['slots'])
        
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
        async with mysql_pool.acquire() as conn:
            async with conn.cursor(aiomysql.DictCursor) as cur:
                # Check if date already has blocked slots
                await cur.execute("SELECT slots FROM blocked_slots WHERE date = %s", (date,))
                result = await cur.fetchone()
                
                if result:
                    # Add new time to existing blocked slots
                    current_slots = json.loads(result['slots']) if result['slots'] else []
                    if time not in current_slots:
                        current_slots.append(time)
                        await cur.execute(
                            "UPDATE blocked_slots SET slots = %s WHERE date = %s",
                            (json.dumps(current_slots), date)
                        )
                else:
                    # Create new blocked slots entry
                    await cur.execute(
                        "INSERT INTO blocked_slots (date, slots) VALUES (%s, %s)",
                        (date, json.dumps([time]))
                    )
                
                await conn.commit()
                logging.info(f"Blocked time slot {time} on {date}")
        
    except Exception as e:
        logging.error(f"Error blocking time slot: {str(e)}")

# Admin API Endpoints for Availability Management
@api_router.post("/admin/block-slot", response_model=BlockSlotResponse)
async def admin_block_slot(request: BlockSlotRequest):
    """
    Admin endpoint to block a specific time slot
    """
    try:
        await block_time_slot(request.date, request.time)
        
        # Get updated blocked slots for this date
        async with mysql_pool.acquire() as conn:
            async with conn.cursor(aiomysql.DictCursor) as cur:
                await cur.execute("SELECT slots FROM blocked_slots WHERE date = %s", (request.date,))
                result = await cur.fetchone()
                current_blocked_slots = []
                if result and result['slots']:
                    current_blocked_slots = json.loads(result['slots'])
        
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
        async with mysql_pool.acquire() as conn:
            async with conn.cursor(aiomysql.DictCursor) as cur:
                # Check if date exists in blocked slots
                await cur.execute("SELECT slots FROM blocked_slots WHERE date = %s", (request.date,))
                result = await cur.fetchone()
                
                if not result:
                    return BlockSlotResponse(
                        success=False,
                        message=f"No blocked slots found for {request.date}",
                        blocked_slots=[]
                    )
                
                current_slots = json.loads(result['slots']) if result['slots'] else []
                
                if request.time not in current_slots:
                    return BlockSlotResponse(
                        success=False,
                        message=f"{request.time} is not currently blocked on {request.date}",
                        blocked_slots=current_slots
                    )
                
                # Remove the time from blocked slots
                current_slots.remove(request.time)
                
                if len(current_slots) == 0:
                    # Delete the record if no slots left
                    await cur.execute("DELETE FROM blocked_slots WHERE date = %s", (request.date,))
                else:
                    # Update with remaining slots
                    await cur.execute(
                        "UPDATE blocked_slots SET slots = %s WHERE date = %s",
                        (json.dumps(current_slots), request.date)
                    )
                
                await conn.commit()
                
                return BlockSlotResponse(
                    success=True,
                    message=f"Successfully unblocked {request.time} on {request.date}",
                    blocked_slots=current_slots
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
        async with mysql_pool.acquire() as conn:
            async with conn.cursor(aiomysql.DictCursor) as cur:
                await cur.execute("SELECT slots FROM blocked_slots WHERE date = %s", (date,))
                result = await cur.fetchone()
                blocked_slots = json.loads(result['slots']) if result and result['slots'] else []
        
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
        async with mysql_pool.acquire() as conn:
            async with conn.cursor(aiomysql.DictCursor) as cur:
                await cur.execute("SELECT date, slots FROM blocked_slots")
                results = await cur.fetchall()
                
                blocked_slots = []
                for result in results:
                    blocked_slots.append({
                        "date": result['date'].isoformat(),
                        "slots": json.loads(result['slots']) if result['slots'] else []
                    })
        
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
        async with mysql_pool.acquire() as conn:
            async with conn.cursor() as cur:
                await cur.execute("DELETE FROM blocked_slots WHERE date = %s", (date,))
                affected_rows = cur.rowcount
                await conn.commit()
                
                if affected_rows > 0:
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
        async with mysql_pool.acquire() as conn:
            async with conn.cursor(aiomysql.DictCursor) as cur:
                await cur.execute("SELECT * FROM services")
                services = await cur.fetchall()
                
                # Convert JSON fields back to objects
                for service in services:
                    if service.get('areas'):
                        service['areas'] = json.loads(service['areas'])
                    if service.get('features'):
                        service['features'] = json.loads(service['features'])
        
        return ServiceManagementResponse(
            success=True,
            message="Services retrieved successfully" if services else "No services found in database, using mock data",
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
        
        if not update_data:
            return ServiceManagementResponse(
                success=False,
                message="No valid fields provided for update",
                services=[]
            )
        
        async with mysql_pool.acquire() as conn:
            async with conn.cursor() as cur:
                # Check if service exists
                await cur.execute("SELECT id FROM services WHERE id = %s", (service_update.service_id,))
                exists = await cur.fetchone()
                
                if exists:
                    # Update existing service
                    set_clause = ", ".join([f"{k} = %s" for k in update_data.keys()])
                    values = list(update_data.values()) + [service_update.service_id]
                    
                    await cur.execute(
                        f"UPDATE services SET {set_clause} WHERE id = %s",
                        values
                    )
                    message = f"Service {service_update.service_id} updated successfully"
                else:
                    # Create new service
                    fields = list(update_data.keys()) + ['id']
                    placeholders = ", ".join(["%s"] * len(fields))
                    values = list(update_data.values()) + [service_update.service_id]
                    
                    await cur.execute(
                        f"INSERT INTO services ({', '.join(fields)}) VALUES ({placeholders})",
                        values
                    )
                    message = f"Service {service_update.service_id} created successfully"
                
                await conn.commit()
        
        # Get updated services
        return await get_all_services()
        
    except Exception as e:
        logging.error(f"Error updating service: {str(e)}")
        return ServiceManagementResponse(
            success=False,
            message=f"Failed to update service: {str(e)}",
            services=[]
        )

@api_router.get("/bookings")
async def get_bookings():
    """
    Get all bookings (for admin purposes)
    """
    try:
        async with mysql_pool.acquire() as conn:
            async with conn.cursor(aiomysql.DictCursor) as cur:
                await cur.execute("SELECT * FROM bookings ORDER BY created_at DESC LIMIT 1000")
                bookings = await cur.fetchall()
                
                # Convert JSON fields back to objects
                for booking in bookings:
                    if booking.get('selected_areas'):
                        booking['selected_areas'] = json.loads(booking['selected_areas'])
                    if booking.get('selected_sizes'):
                        booking['selected_sizes'] = json.loads(booking['selected_sizes'])
                    # Convert dates to strings for JSON serialization
                    if booking.get('service_date'):
                        booking['service_date'] = booking['service_date'].isoformat()
                    if booking.get('created_at'):
                        booking['created_at'] = booking['created_at'].isoformat()
                    if booking.get('updated_at'):
                        booking['updated_at'] = booking['updated_at'].isoformat()
                
                return bookings
    except Exception as e:
        logging.error(f"Error getting bookings: {str(e)}")
        return []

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

@app.on_event("startup")
async def startup_db_client():
    await init_db()

@app.on_event("shutdown")
async def shutdown_db_client():
    if mysql_pool:
        mysql_pool.close()
        await mysql_pool.wait_closed()