# ✅ Upload Guide for Option B (Flat Structure)

## Your IONOS Structure (Option B)
```
/ (web root at myhomebuddy.ca)
├── index.html              ← React frontend
├── .htaccess               ← Root routing (forwards /admin to /api)
├── static/                 ← React JS/CSS
├── homebuddy-*.png/jpg     ← Images
│
└── api/                    ← Backend folder (Option B - FLAT)
    ├── .htaccess           ← API routing
    ├── admin-services.php  ← Flat files (not in subfolder)
    ├── admin-blocked-slots.php
    ├── admin-booking-management.php
    ├── bookings.php
    ├── coupons.php
    └── available-slots.php
```

---

## 🔄 How Routing Works

### Request Flow: `/admin/services`

**Step 1:** Browser requests
```
GET https://myhomebuddy.ca/admin/services
```

**Step 2:** Root .htaccess (web root)
```apache
RewriteCond %{REQUEST_URI} ^/admin [NC]
RewriteRule ^(.*)$ /api/$1 [L,QSA]
```
→ Forwards to `/api/admin/services`

**Step 3:** API .htaccess (/api/ folder)
```apache
RewriteRule ^admin/services/?$ admin-services.php [L,QSA]
```
→ Rewrites to `/api/admin-services.php`

**Step 4:** PHP executes
```
/api/admin-services.php returns JSON
```

---

## 📤 UPLOAD INSTRUCTIONS

### 1. Upload Frontend Files

**From:** `/app/ionos-deployment/ionos-upload/`  
**To:** IONOS web root

**Critical Files:**
```
✅ .htaccess (ROOT - forwards API calls to /api/)
✅ index.html
✅ static/ folder
✅ homebuddy-logo.png
✅ homebuddy_hero_*.jpg/webp
✅ homebuddy_og_*.jpg/webp
✅ (all other files)
```

### 2. Upload Backend .htaccess

**From:** `/app/ionos-deployment/backend-deployment/.htaccess`  
**To:** `/api/.htaccess` on IONOS

**Critical:** Make sure this .htaccess is in the `/api/` folder with your PHP files!

---

## ✅ Root .htaccess Content

Your root `.htaccess` (at web root) should have:

```apache
# React Router Support for IONOS
RewriteEngine On

# Proxy all requests to /api/ folder
RewriteCond %{REQUEST_URI} ^/admin [NC,OR]
RewriteCond %{REQUEST_URI} ^/available-slots [NC,OR]
RewriteCond %{REQUEST_URI} ^/bookings [NC,OR]
RewriteCond %{REQUEST_URI} ^/coupons [NC]
RewriteRule ^(.*)$ /api/$1 [L,QSA]

# Handle client-side routing for React Router
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

**What it does:**
- Takes `/admin/services` and forwards to `/api/admin/services`
- Takes `/bookings` and forwards to `/api/bookings`
- Takes `/coupons` and forwards to `/api/coupons`
- Everything else goes to React app

---

## ✅ API .htaccess Content

Your `/api/.htaccess` should have:

```apache
RewriteEngine On

# CORS Headers
Header always set Access-Control-Allow-Origin "*"
Header always set Access-Control-Allow-Methods "GET, POST, PUT, DELETE, OPTIONS"
Header always set Access-Control-Allow-Headers "Content-Type, Authorization"

# API Routing - Files are FLAT in /api/ folder
RewriteRule ^admin/services/?$ admin-services.php [L,QSA]
RewriteRule ^admin/blocked-slots/?(.*)$ admin-blocked-slots.php?date=$1 [L,QSA]
RewriteRule ^admin/block-slot/?$ admin-block-slot.php [L,QSA]
RewriteRule ^admin/booking-management/?$ admin-booking-management.php [L,QSA]
RewriteRule ^admin/time-management/?$ admin-time-management.php [L,QSA]

RewriteRule ^bookings/?$ bookings.php [L,QSA]
RewriteRule ^coupons/validate/?$ coupons.php [L,QSA]
RewriteRule ^coupons/([a-f0-9-]+)/?$ coupons.php [L,QSA]
RewriteRule ^coupons/?$ coupons.php [L,QSA]
RewriteRule ^available-slots/?$ available-slots.php [L,QSA]
```

**What it does:**
- Takes `/api/admin/services` and rewrites to `admin-services.php`
- Takes `/api/bookings` and rewrites to `bookings.php`
- All files are in the same `/api/` folder (flat structure)

---

## 🧪 Testing After Upload

### Test 1: Direct PHP File
```
https://myhomebuddy.ca/api/admin-services.php
```
**Expected:** JSON response
```json
{"success": true, "services": [...]}
```

### Test 2: Clean URL via Root Rewrite
```
https://myhomebuddy.ca/admin/services
```
**Expected:** Same JSON response (via routing)

### Test 3: Browser Console Test
Open F12 → Console → Paste:
```javascript
fetch('https://myhomebuddy.ca/admin/services')
  .then(r => {
    console.log('Status:', r.status);
    console.log('Content-Type:', r.headers.get('content-type'));
    return r.json();
  })
  .then(data => {
    console.log('✅ SUCCESS! Got JSON:', data);
  })
  .catch(err => {
    console.error('❌ ERROR:', err);
  });
```

**Expected Output:**
```
Status: 200
Content-Type: application/json
✅ SUCCESS! Got JSON: {success: true, services: [...]}
```

### Test 4: Booking Form
```
1. Go to: https://myhomebuddy.ca/booking
2. Open F12 Console
3. Should see: "🔄 Booking form fetching services from..."
4. Should load services (no "<!DOCTYPE" error)
5. Network tab shows: 200 OK, application/json
```

---

## 🚨 If You See Blank HTML

**Problem:** `https://myhomebuddy.ca/admin/services` shows blank HTML

**Cause:** .htaccess files not uploaded yet

**Fix:**
1. Upload root `.htaccess` to web root (same folder as index.html)
2. Upload `/api/.htaccess` to your `/api/` folder on IONOS
3. Clear browser cache (Ctrl+Shift+R)
4. Test again

---

## 📋 Upload Checklist

- [ ] Log in to IONOS File Manager or FTP
- [ ] Upload ALL files from `/app/ionos-deployment/ionos-upload/` to web root
- [ ] **CRITICAL:** Verify root `.htaccess` is uploaded
- [ ] Navigate to `/api/` folder on IONOS
- [ ] **CRITICAL:** Verify `/api/.htaccess` exists in api folder
- [ ] Clear browser cache
- [ ] Test: https://myhomebuddy.ca/api/admin-services.php (direct)
- [ ] Test: https://myhomebuddy.ca/admin/services (clean URL)
- [ ] Reload booking form
- [ ] Verify: No "<!DOCTYPE" errors
- [ ] Verify: Services load successfully

---

## ✅ All URLs Verified

**Backend URL:**
```
✅ https://myhomebuddy.ca
```

**Image URLs:**
```
✅ https://myhomebuddy.ca/homebuddy-logo.png
✅ https://myhomebuddy.ca/homebuddy_hero_1600x900.webp
✅ https://myhomebuddy.ca/homebuddy_hero_1600x900.jpg
✅ https://myhomebuddy.ca/homebuddy_fallback_800x450.webp
✅ https://myhomebuddy.ca/homebuddy_og_1200x630.jpg
```

**No old URLs:**
```
✅ 0 emergentagent.com references
✅ 0 preview domain references
```

---

## 📂 Files Ready At

**Frontend (with root .htaccess):**
```
/app/ionos-deployment/ionos-upload/
```

**Backend .htaccess:**
```
/app/ionos-deployment/backend-deployment/.htaccess
```

---

## 💡 Key Points

1. **TWO .htaccess files needed:**
   - Root (web root) - forwards to /api/
   - API (/api/ folder) - rewrites to PHP files

2. **Root .htaccess is critical:**
   - Without it, you get 404 → index.html → HTML error

3. **File names matter:**
   - Must be exactly `.htaccess` (with dot)
   - Case-sensitive

4. **File locations matter:**
   - Root .htaccess: same folder as index.html
   - API .htaccess: inside /api/ folder with PHP files

5. **After upload:**
   - Clear browser cache
   - Hard refresh: Ctrl+Shift+R
   - Test direct PHP and clean URLs

---

**Upload both .htaccess files now to fix the error!**