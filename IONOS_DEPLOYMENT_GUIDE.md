# IONOS Deployment Guide for HomeBuddy Services

## ✅ Complete Deployment Instructions

### Overview
Your HomeBuddy Services application consists of:
1. **Frontend (React)** - Static files with react-snap pre-rendering
2. **Backend (PHP)** - API endpoints for booking, services, coupons, etc.

### CRITICAL: How Frontend and Backend Work Together

**The KEY Issue You Were Experiencing:**
The frontend `.htaccess` was rewriting ALL requests (including API calls like `/admin/services`, `/bookings`, etc.) to `index.html`, causing the "Unexpected token '<', '<!DOCTYPE'..." error.

**The Solution:**
Both `.htaccess` files have been updated to:
- Frontend `.htaccess`: **Excludes API routes** from SPA rewrite
- Backend `.htaccess`: Handles API routing with URL rewriting

---

## 📁 PART 1: Frontend Deployment

### What to Upload
Upload ALL files from: `/app/ionos-deployment/ionos-upload/`

### Where to Upload  
Upload to your web root (usually `public_html` or `htdocs` or `/`)

### CRITICAL File: .htaccess
The `.htaccess` NOW includes API exclusion rules:
```apache
# Do NOT rewrite API routes - let backend handle them
RewriteCond %{REQUEST_URI} ^/admin/ [NC,OR]
RewriteCond %{REQUEST_URI} ^/available-slots [NC,OR]
RewriteCond %{REQUEST_URI} ^/bookings [NC,OR]
RewriteCond %{REQUEST_URI} ^/coupons [NC,OR]
RewriteCond %{REQUEST_URI} ^/contact-form\.php [NC,OR]
RewriteCond %{REQUEST_URI} ^/quote-request\.php [NC]
RewriteRule ^ - [L]

# Handle client-side routing for React Router (only for non-API routes)
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

This tells Apache: "If the request is for an API route, DON'T rewrite it to index.html - pass it through to the backend."

---

## 📁 PART 2: Backend Deployment (PHP API)

### What to Upload
Upload ALL files from: `/app/ionos-deployment/backend-deployment/`

### Where to Upload
**SAME directory as frontend** (web root)

Your structure should look like:
```
/ (web root)
├── index.html (React frontend)
├── .htaccess (Frontend - excludes API routes)
├── static/ (React JS/CSS)
├── homebuddy-logo.png
├── (other React files...)
├── admin-services.php (Backend)
├── bookings.php (Backend)
├── coupons.php (Backend)
├── available-slots.php (Backend)
├── (other PHP files...)
└── (other backend files...)
```

**WHY Same Directory?**
Because the frontend calls:
- `https://myhomebuddy.ca/admin/services`
- `https://myhomebuddy.ca/bookings`
- `https://myhomebuddy.ca/coupons`

These need to be in the SAME domain/directory for the routing to work.

---

## 🔧 How URL Rewriting Works

### Example: `/admin/services` request

**Step 1:** Browser makes request to `https://myhomebuddy.ca/admin/services`

**Step 2:** Frontend `.htaccess` checks:
```apache
RewriteCond %{REQUEST_URI} ^/admin/ [NC,OR]
```
→ "This matches `/admin/`, so DON'T rewrite to index.html, pass it through"

**Step 3:** Backend `.htaccess` handles it:
```apache
RewriteRule ^admin/services/?$ admin-services.php [L,QSA]
```
→ "Rewrite `/admin/services` to `admin-services.php`"

**Step 4:** PHP file executes and returns JSON

---

## 🗄️ PART 3: Database Setup

### Execute SQL Script
**File:** `/app/ionos-deployment/backend-deployment/CREATE_COUPONS_TABLE_SAFE.sql`

**Steps:**
1. IONOS Control Panel → MySQL Databases → phpMyAdmin
2. Select database: `dbs14799011`
3. SQL tab → paste script → Execute

---

## ✅ Verification Checklist

### After Upload, Test These:

**1. Frontend Loads**
```
https://myhomebuddy.ca/
→ Should show React app, NOT return HTML errors
```

**2. API Returns JSON (NOT HTML)**
Open browser console (F12) → Network tab:
```
GET https://myhomebuddy.ca/admin/services
→ Should return JSON with services
→ Content-Type: application/json
→ Status: 200 OK
```

**3. Booking Form Works**
```
1. Go to https://myhomebuddy.ca/booking
2. Open Network tab
3. Watch the calls to /admin/services
4. Should see JSON response, NOT HTML
```

**4. Images Load**
```
https://myhomebuddy.ca/homebuddy-logo.png → Should display
https://myhomebuddy.ca/homebuddy_hero_1600x900.webp → Should display
```

---

## 🚨 Troubleshooting

### Still Getting "<!DOCTYPE" Error?

**Check 1:** Is `.htaccess` uploaded to web root?
```bash
# Should exist and be readable
https://myhomebuddy.ca/.htaccess
```

**Check 2:** View API response in Network tab
```
1. F12 → Network tab
2. Click the failing request
3. Go to "Response" tab
4. If you see HTML (not JSON), the API route is still being rewritten
```

**Check 3:** Verify .htaccess syntax
```apache
# Frontend .htaccess MUST have these lines BEFORE the SPA fallback:
RewriteCond %{REQUEST_URI} ^/admin/ [NC,OR]
RewriteCond %{REQUEST_URI} ^/available-slots [NC,OR]
RewriteCond %{REQUEST_URI} ^/bookings [NC,OR]
...
RewriteRule ^ - [L]
```

**Check 4:** Ensure mod_rewrite is enabled
Contact IONOS support if rewrite rules don't work - mod_rewrite may need to be enabled.

---

## 📋 Quick Deployment Checklist

- [ ] Upload `/app/ionos-deployment/ionos-upload/*` to web root
- [ ] Upload `/app/ionos-deployment/backend-deployment/*` to SAME web root  
- [ ] Verify BOTH `.htaccess` files are present
- [ ] Execute SQL script in phpMyAdmin
- [ ] Test: https://myhomebuddy.ca/ loads
- [ ] Test: F12 → fetch('https://myhomebuddy.ca/admin/services') returns JSON
- [ ] Test: Booking form loads services successfully

---

## 🎯 Expected Result

After deployment:
- ✅ React app loads at https://myhomebuddy.ca
- ✅ API calls return JSON (visible in Network tab)
- ✅ Booking form fetches services successfully
- ✅ All images display correctly
- ✅ No "<!DOCTYPE" errors in console

---

## 💡 Key Takeaway

The `.htaccess` files are THE most critical files for this deployment. They:
1. Exclude API routes from being rewritten to index.html
2. Enable React Router for client-side routing
3. Rewrite clean URLs to PHP files
4. Enable CORS for API calls

Without correct `.htaccess` configuration, API calls will return HTML instead of JSON, causing the error you experienced.

---

**Last Updated:** January 2025  
**All URLs:** `https://myhomebuddy.ca`  
**All Images:** `https://myhomebuddy.ca/homebuddy-*.png|jpg|webp`
