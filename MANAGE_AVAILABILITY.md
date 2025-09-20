# How to Manage Available Dates and Times

## Overview
The booking system uses two sources for managing available dates and times:
1. **Mock Data** (for frontend development) - stored in `/app/frontend/src/data/mock.js`
2. **Database** (for backend production) - MongoDB collections

## Method 1: Update Mock Data (Development/Frontend Only)

### Location: `/app/frontend/src/data/mock.js`

Find the `availableSlots` object and modify it:

```javascript
availableSlots: {
  "2025-09-18": ["9:00 AM", "11:00 AM", "2:00 PM", "4:00 PM"],
  "2025-09-19": ["10:00 AM", "1:00 PM", "3:00 PM"],
  // Add new dates or modify existing ones
  "2025-09-25": ["9:00 AM", "10:00 AM", "12:00 PM", "3:00 PM", "5:00 PM"],
}
```

### Steps:
1. Open `/app/frontend/src/data/mock.js`
2. Find the `availableSlots` section
3. Add new dates in YYYY-MM-DD format
4. Add time slots as strings in 12-hour format
5. Save the file - changes will auto-reload

## Method 2: Database Management (Production)

### Available Time Slots
The system uses a default set of time slots and filters out blocked ones:

**Default Available Times:**
- 9:00 AM
- 10:00 AM  
- 11:00 AM
- 12:00 PM
- 1:00 PM
- 2:00 PM
- 3:00 PM
- 4:00 PM
- 5:00 PM

### MongoDB Collections:

#### 1. `blocked_slots` Collection
Stores blocked time slots for specific dates:

```javascript
{
  "date": "2025-09-20",
  "slots": ["10:00 AM", "2:00 PM"],
  "created_at": ISODate("2025-09-17T10:30:00.000Z"),
  "updated_at": ISODate("2025-09-17T10:30:00.000Z")
}
```

#### 2. `bookings` Collection  
Automatically blocks time slots when bookings are created.

### Database Commands:

#### Block a specific time slot:
```javascript
db.blocked_slots.insertOne({
  "date": "2025-09-25",
  "slots": ["10:00 AM"],
  "created_at": new Date(),
  "updated_at": new Date()
});
```

#### Add more blocked slots to existing date:
```javascript
db.blocked_slots.updateOne(
  {"date": "2025-09-25"},
  {
    "$push": {"slots": "3:00 PM"},
    "$set": {"updated_at": new Date()}
  }
);
```

#### Remove blocked slots:
```javascript
db.blocked_slots.updateOne(
  {"date": "2025-09-25"},
  {
    "$pull": {"slots": "10:00 AM"},
    "$set": {"updated_at": new Date()}
  }
);
```

#### View all blocked slots:
```javascript
db.blocked_slots.find().pretty();
```

#### Clear all blocked slots for a date:
```javascript
db.blocked_slots.deleteOne({"date": "2025-09-25"});
```

## Method 3: Admin API Endpoints (Recommended)

### To make management easier, you can add these admin endpoints to the backend:

#### Block time slots:
```bash
POST /api/admin/block-slot
{
  "date": "2025-09-25",
  "time": "10:00 AM"
}
```

#### Unblock time slots:
```bash
DELETE /api/admin/block-slot
{
  "date": "2025-09-25", 
  "time": "10:00 AM"
}
```

#### Get blocked slots:
```bash
GET /api/admin/blocked-slots/2025-09-25
```

## Quick Tips:

### To add availability for a new date:
1. **Mock Data**: Add the date and time slots to `availableSlots` in `mock.js`
2. **Database**: The date will be available by default unless blocked

### To block a time permanently:
1. **Mock Data**: Remove the time from the date's array in `mock.js`
2. **Database**: Add it to the `blocked_slots` collection

### To make a fully unavailable day:
1. **Mock Data**: Don't include the date in `availableSlots`
2. **Database**: Block all default time slots for that date

### Current System Behavior:
- If no backend connection: Uses mock data from `mock.js`
- If backend connected: Uses database with default slots minus blocked ones
- Bookings automatically block their time slots
- Past dates are automatically disabled

## File Locations:
- **Mock Data**: `/app/frontend/src/data/mock.js`
- **Backend Logic**: `/app/backend/server.py` (see `get_available_slots` function)
- **Email Config**: `/app/backend/emails.py`

## Email Configuration:
Booking confirmations are sent to: **support@myhomebuddy.ca**

To change this email address:
1. Open `/app/backend/emails.py`
2. Find `'support@myhomebuddy.ca'` and replace with your email
3. Restart the backend service: `sudo supervisorctl restart backend`