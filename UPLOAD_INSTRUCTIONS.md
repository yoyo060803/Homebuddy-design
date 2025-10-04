# 🚨 CRITICAL: Backend PHP Files Not Uploaded Yet!

## ⚠️ Current Problem

You're getting **404 Not Found** errors because:
- ✅ Frontend is uploaded and working
- ❌ Backend PHP files are NOT uploaded to IONOS yet
- Result: `https://myhomebuddy.ca/admin/services` returns 404 → falls back to HTML

---

## 📤 STEP-BY-STEP: Upload Backend to IONOS

### Step 1: Log in to IONOS
1. Go to https://www.ionos.com
2. Log in to your account
3. Go to **Hosting** → **Manage**

### Step 2: Open File Manager (or use FTP)
**Option A: IONOS File Manager**
1. Click **Web Space** → **File Manager**
2. Navigate to your web root (usually `/` or `htdocs`)

**Option B: FTP Client (Recommended)**
1. Download FileZilla: https://filezilla-project.org/
2. Use your IONOS FTP credentials:
   - Host: `myhomebuddy.ca`
   - Username: (from IONOS panel)
   - Password: (from IONOS panel)
   - Port: 21 or 22 (SFTP)

### Step 3: Upload Backend Files

**IMPORTANT:** Upload to the SAME directory as your frontend (web root)

**Files to Upload from `/app/ionos-deployment/backend-deployment/`:**

```
✅ .htaccess                          (CRITICAL - routing rules)
✅ admin-services.php                 (Services API)
✅ admin-blocked-slots.php            (Slot management)
✅ admin-block-slot.php               (Block slots)
✅ admin-booking-management.php       (Booking management)
✅ admin-time-management.php          (Time settings)
✅ available-slots.php                (Available slots)
✅ bookings.php                       (Create bookings)
✅ coupons.php                        (Coupon management)
✅ contact-form.php                   (Contact form)
✅ quote-request.php                  (Quote requests)
✅ db-config.php                      (Database config)
✅ send-emails.php                    (Email handler)
✅ test-db.php                        (Database test)
✅ index.php                          (API index)
```

**SQL Files (don't upload, execute in phpMyAdmin):**
```
📝 CREATE_COUPONS_TABLE_SAFE.sql     (Execute in phpMyAdmin)
📝 SQL_SETUP_INSTRUCTIONS.md         (Read instructions)
```

### Step 4: Verify Upload

After upload, your web root should have BOTH:

```
/ (web root at myhomebuddy.ca)
├── index.html                    ← React frontend
├── .htaccess                     ← Frontend routing
├── static/                       ← React JS/CSS
├── homebuddy-logo.png            ← Images
├── (other React files...)
│
├── admin-services.php            ← Backend API ⭐
├── bookings.php                  ← Backend API ⭐
├── coupons.php                   ← Backend API ⭐
├── available-slots.php           ← Backend API ⭐
└── (other PHP files...)          ← Backend APIs ⭐
```

### Step 5: Test the API

**Test 1: Direct URL**
Open browser and visit:
```
https://myhomebuddy.ca/admin-services.php
```
Should return JSON (even if error, should be JSON format)

**Test 2: Clean URL (with rewrite)**
Open browser and visit:
```
https://myhomebuddy.ca/admin/services
```
Should return JSON with services list

**Test 3: Browser Console**
Press F12 → Console tab → Paste:
```javascript
fetch('https://myhomebuddy.ca/admin/services')
  .then(r => r.json())
  .then(d => console.log('✅ Success:', d))
  .catch(e => console.error('❌ Error:', e))
```

Should see: `✅ Success: {success: true, services: [...]}`

---

## 🗄️ Database Setup (Run SQL)

### Step 1: Access phpMyAdmin
1. IONOS Panel → **MySQL Databases**
2. Click **phpMyAdmin** button
3. Log in with database credentials

### Step 2: Execute SQL Script
1. Select database: `dbs14799011`
2. Click **SQL** tab
3. Copy contents of `/app/ionos-deployment/backend-deployment/CREATE_COUPONS_TABLE_SAFE.sql`
4. Paste into SQL text area
5. Click **Go**

**What this does:**
- Creates `coupons` table
- Adds coupon fields to `bookings` table

---

## ✅ Verification Checklist

After uploading backend files:

### 1. Check File Exists
```
https://myhomebuddy.ca/admin-services.php
→ Should NOT return 404
→ Should return JSON or PHP output
```

### 2. Check API Endpoint
```
https://myhomebuddy.ca/admin/services
→ Should return JSON: {"success": true, "services": [...]}
```

### 3. Check Booking Form
```
1. Go to: https://myhomebuddy.ca/booking
2. Open Console (F12)
3. Should see: "🔄 Booking form fetching services from: ..."
4. Should see JSON response (not HTML error)
```

### 4. Network Tab Verification
```
F12 → Network tab → Reload booking page
→ Look for: admin/services?t=...
→ Status: 200 OK (not 404)
→ Content-Type: application/json (not text/html)
→ Response: JSON object (not HTML)
```

---

## 🚨 Common Issues After Upload

### Issue 1: Still Getting 404
**Cause:** PHP files not in correct directory

**Fix:**
- Verify files are in web root (same level as index.html)
- Check file names exactly match (case-sensitive)
- Verify .htaccess is uploaded

### Issue 2: PHP Files Return HTML
**Cause:** .htaccess not uploaded or not working

**Fix:**
- Upload backend .htaccess to same directory as PHP files
- Check file permissions (should be 644)
- Contact IONOS to verify mod_rewrite is enabled

### Issue 3: Database Connection Error
**Cause:** Database credentials in .htaccess

**Fix:**
- Verify database credentials in .htaccess SetEnv variables
- Test with: https://myhomebuddy.ca/test-db.php

### Issue 4: CORS Errors
**Cause:** Missing CORS headers

**Fix:**
- Backend .htaccess has CORS headers (already included)
- Verify .htaccess is uploaded

---

## 📋 Quick Checklist

- [ ] Downloaded all files from `/app/ionos-deployment/backend-deployment/`
- [ ] Logged into IONOS hosting
- [ ] Opened File Manager or FTP client
- [ ] Navigated to web root (same as frontend)
- [ ] Uploaded ALL .php files
- [ ] Uploaded backend .htaccess
- [ ] Opened phpMyAdmin
- [ ] Executed CREATE_COUPONS_TABLE_SAFE.sql
- [ ] Tested: https://myhomebuddy.ca/admin/services
- [ ] Verified: Returns JSON (not 404 or HTML)
- [ ] Tested booking form: Loads services successfully
- [ ] Checked console: No "<!DOCTYPE" errors

---

## 🎯 Expected Result

After uploading backend:
- ✅ No more 404 errors
- ✅ No more "<!DOCTYPE" errors  
- ✅ API returns JSON
- ✅ Booking form loads services
- ✅ All features work correctly

---

## 💡 Why This Happens

Your frontend is deployed to a **preview environment** (this development container), but calling the **production backend** at `myhomebuddy.ca`.

The production server needs the PHP files uploaded to handle API requests. Without them:
- Frontend calls `/admin/services`
- Server finds no PHP file
- Returns 404 → falls back to index.html
- Frontend expects JSON, gets HTML → error

---

## 📞 Need Help?

If you're unsure how to upload:
1. **IONOS Support:** Contact them for FTP credentials
2. **FileZilla Guide:** https://filezilla-project.org/
3. **Check This:** Can you access IONOS File Manager in your hosting panel?

Once files are uploaded, refresh your booking page and the errors will disappear!

---

**Files Ready At:** `/app/ionos-deployment/backend-deployment/`  
**Upload To:** Your IONOS web root (same directory as index.html)  
**Test URL:** https://myhomebuddy.ca/admin/services