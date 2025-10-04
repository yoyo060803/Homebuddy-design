# PHP Coupon System Deployment Guide
## HomeBuddy Services - IONOS Compatible

**Date:** October 3, 2025  
**Backend:** PHP (not Python)  
**Database:** MySQL on IONOS  
**URL:** https://myhomebuddy.ca

---

## Why PHP Instead of Python?

You're absolutely right! Your existing backend uses **PHP** because:
- ✅ IONOS shared hosting supports PHP natively
- ✅ All your current API files are `.php`
- ✅ No special configuration needed
- ✅ Works with existing MySQL database
- ❌ Python/FastAPI requires VPS or special hosting

---

## 📁 New PHP Files Created

### 1. `coupons.php` ⭐ NEW
**Purpose:** Complete coupon management API

**Endpoints:**
- `GET /api/coupons` - List all coupons
- `POST /api/coupons` - Create new coupon
- `POST /api/coupons/validate` - Validate coupon & calculate discount
- `PUT /api/coupons/{id}` - Update coupon
- `DELETE /api/coupons/{id}` - Delete coupon

**Features:**
- Percentage discount validation
- Usage limit enforcement
- Active/inactive status
- Usage tracking

### 2. `db-config.php` ⭐ NEW
**Purpose:** Shared database connection

**Contains:**
- MySQL connection details
- PDO configuration
- Error handling

**Note:** Already configured with your IONOS database credentials

### 3. `bookings.php` ✏️ UPDATED
**Changes:**
- Added coupon_code field
- Added discount_amount field
- Added final_cost field
- Increments coupon usage on booking

### 4. `CREATE_COUPONS_TABLE.sql` ⭐ NEW
**Purpose:** Database schema for coupons

**Creates:**
- `coupons` table with all fields
- Updates `bookings` table with coupon fields
- Adds necessary indexes

---

## 🚀 Deployment Steps

### Step 1: Create Database Table

1. **Log in to IONOS MySQL:**
   - Go to IONOS control panel
   - Open phpMyAdmin
   - Select database: `dbs14799011`

2. **Run SQL Script:**
   ```sql
   -- Copy contents of CREATE_COUPONS_TABLE.sql
   -- Paste into phpMyAdmin SQL tab
   -- Click "Go"
   ```

3. **Verify Tables Created:**
   ```sql
   SHOW TABLES LIKE 'coupons';
   DESCRIBE coupons;
   DESCRIBE bookings;
   ```

### Step 2: Upload PHP Files

**Upload to:** Your IONOS web root `/api/` directory

**Files to Upload:**
```
/api/
├── coupons.php          ⭐ NEW
├── db-config.php        ⭐ NEW
├── bookings.php         ✏️ UPDATED
└── [other existing .php files]
```

**Upload Method:**
- FTP/SFTP to `/public_html/api/`
- OR IONOS File Manager
- Keep existing .htaccess file

### Step 3: Configure .htaccess

Your `/api/.htaccess` should route coupon requests:

```apache
RewriteEngine On
RewriteBase /api/

# Coupon endpoints
RewriteRule ^coupons/?$ coupons.php [L,QSA]
RewriteRule ^coupons/validate/?$ coupons.php [L,QSA]
RewriteRule ^coupons/([a-f0-9-]+)/?$ coupons.php [L,QSA]

# Existing rules
RewriteRule ^bookings/?$ bookings.php [L,QSA]
# ... other rules
```

### Step 4: Test API Endpoints

**Test Coupon Creation:**
```bash
curl -X POST https://myhomebuddy.ca/api/coupons \
  -H "Content-Type: application/json" \
  -d '{
    "code": "TEST20",
    "discount_percentage": 20,
    "usage_limit": 100,
    "active": true
  }'
```

**Expected Response:**
```json
{
  "id": "uuid-here",
  "code": "TEST20",
  "discount_percentage": 20,
  "usage_limit": 100,
  "times_used": 0,
  "active": true,
  "created_at": "2025-10-03 12:00:00"
}
```

**Test Coupon Validation:**
```bash
curl -X POST https://myhomebuddy.ca/api/coupons/validate \
  -H "Content-Type: application/json" \
  -d '{
    "code": "TEST20",
    "total_amount": 100
  }'
```

**Expected Response:**
```json
{
  "valid": true,
  "message": "20% discount applied!",
  "discount_percentage": 20,
  "discount_amount": 20.00,
  "final_amount": 80.00
}
```

**Test List Coupons:**
```bash
curl https://myhomebuddy.ca/api/coupons
```

---

## 🔧 Database Schema

### Coupons Table
```sql
CREATE TABLE coupons (
    id VARCHAR(36) PRIMARY KEY,
    code VARCHAR(50) NOT NULL UNIQUE,
    discount_percentage DECIMAL(5,2) NOT NULL,
    usage_limit INT NOT NULL DEFAULT 0,
    times_used INT NOT NULL DEFAULT 0,
    active TINYINT(1) NOT NULL DEFAULT 1,
    created_at DATETIME NOT NULL
);
```

### Bookings Table (Updated)
```sql
ALTER TABLE bookings 
ADD COLUMN coupon_code VARCHAR(50) NULL,
ADD COLUMN discount_amount DECIMAL(10,2) NULL,
ADD COLUMN final_cost DECIMAL(10,2) NULL;
```

---

## 📊 API Reference

### Create Coupon
```
POST /api/coupons
Content-Type: application/json

{
  "code": "SUMMER25",
  "discount_percentage": 25,
  "usage_limit": 50,
  "active": true
}
```

### List All Coupons
```
GET /api/coupons
```

### Validate Coupon
```
POST /api/coupons/validate
Content-Type: application/json

{
  "code": "SUMMER25",
  "total_amount": 150.00
}
```

### Update Coupon
```
PUT /api/coupons/{coupon_id}
Content-Type: application/json

{
  "discount_percentage": 30,
  "usage_limit": 100,
  "active": false
}
```

### Delete Coupon
```
DELETE /api/coupons/{coupon_id}
```

---

## 🧪 Testing in Admin Panel

1. **Open Admin Coupons:**
   - Visit: https://myhomebuddy.ca/admin/coupons

2. **Create Test Coupon:**
   - Click "Add New Coupon"
   - Code: `TEST20`
   - Discount: `20%`
   - Limit: `100`
   - Click "Create Coupon"

3. **Verify in Database:**
   ```sql
   SELECT * FROM coupons WHERE code = 'TEST20';
   ```

4. **Test in Booking:**
   - Go to: https://myhomebuddy.ca/booking
   - Fill form completely
   - Enter coupon: `TEST20`
   - Click "Apply"
   - Verify 20% discount shows

5. **Complete Booking:**
   - Click "Confirm Booking"
   - Should redirect to thank you page
   - Check database:
   ```sql
   SELECT * FROM coupons WHERE code = 'TEST20';
   -- times_used should be 1
   
   SELECT coupon_code, discount_amount, final_cost 
   FROM bookings 
   ORDER BY id DESC LIMIT 1;
   -- Should show coupon data
   ```

---

## 🐛 Troubleshooting

### Error: "Database connection failed"
**Fix:** Check db-config.php credentials match your IONOS MySQL

### Error: "Table 'coupons' doesn't exist"
**Fix:** Run CREATE_COUPONS_TABLE.sql in phpMyAdmin

### Error: "Method not allowed"
**Fix:** Check .htaccess RewriteRules for coupons.php

### Coupon validation returns 500 error
**Fix:** 
1. Check PHP error logs in IONOS
2. Verify coupons table exists
3. Check PDO connection

### "Apply" button doesn't work
**Fix:**
1. Open browser console (F12)
2. Check for CORS errors
3. Verify API URL: https://myhomebuddy.ca/api/coupons/validate
4. Check request payload

---

## 🔐 Security Considerations

### Current Setup:
- ✅ SQL injection protection (PDO prepared statements)
- ✅ Input validation
- ✅ CORS configured for myhomebuddy.ca
- ⚠️ No authentication on admin endpoints

### Recommended Additions:
1. **Add Admin Authentication:**
   ```php
   // In coupons.php, before admin actions
   session_start();
   if (!isset($_SESSION['admin_logged_in'])) {
       sendResponse(['error' => 'Unauthorized'], 401);
   }
   ```

2. **Rate Limiting:**
   - Prevent brute force coupon testing
   - Limit API calls per IP

3. **Input Sanitization:**
   - Already implemented with PDO
   - Validate discount percentage range

---

## 📈 Usage Tracking

### View Coupon Statistics:
```sql
SELECT 
    code,
    discount_percentage,
    usage_limit,
    times_used,
    (times_used / usage_limit * 100) as usage_percentage
FROM coupons
ORDER BY times_used DESC;
```

### View Bookings with Coupons:
```sql
SELECT 
    booking_id,
    customer_name,
    service,
    estimated_cost,
    coupon_code,
    discount_amount,
    final_cost,
    created_at
FROM bookings
WHERE coupon_code IS NOT NULL
ORDER BY created_at DESC;
```

---

## ✅ Deployment Checklist

- [ ] Run CREATE_COUPONS_TABLE.sql in phpMyAdmin
- [ ] Verify coupons table created
- [ ] Verify bookings table updated
- [ ] Upload coupons.php to /api/
- [ ] Upload db-config.php to /api/
- [ ] Upload updated bookings.php to /api/
- [ ] Update .htaccess with coupon routes
- [ ] Test: Create coupon via API
- [ ] Test: Validate coupon via API
- [ ] Test: Admin coupons page loads
- [ ] Test: Create coupon in admin UI
- [ ] Test: Coupon validation in booking
- [ ] Test: Complete booking with coupon
- [ ] Verify: Coupon usage increments
- [ ] Verify: Booking saves with coupon data

---

## 🎉 Success!

Your coupon system is now **PHP-based** and compatible with IONOS shared hosting!

**Working URLs:**
- Admin Coupons: https://myhomebuddy.ca/admin/coupons
- API Endpoint: https://myhomebuddy.ca/api/coupons
- Booking: https://myhomebuddy.ca/booking

**No Python/FastAPI needed!** ✅

---

**Questions?**
- Check IONOS PHP error logs
- Verify database connection
- Test API endpoints with curl
- Check browser console for frontend errors
