# ✅ Setup for Backend in /api/ Folder

## Your Configuration

You have backend PHP files in `/api/` folder on IONOS:
```
/ (web root)
├── index.html                    ← React frontend
├── .htaccess                     ← Root routing (UPDATED)
├── static/                       ← React files
├── homebuddy-logo.png            ← Images
└── api/                          ← Backend folder ⭐
    ├── .htaccess                 ← API routing
    ├── admin-services.php
    ├── bookings.php
    ├── coupons.php
    └── (other PHP files)
```

---

## ✅ Solution Applied

### Root .htaccess (Web Root)
Updated to **rewrite API calls to /api/ folder**:

```apache
# /admin/services -> /api/admin/services
RewriteRule ^admin/(.*)$ /api/admin/$1 [L,QSA]

# /available-slots -> /api/available-slots
RewriteRule ^available-slots(.*)$ /api/available-slots$1 [L,QSA]

# /bookings -> /api/bookings
RewriteRule ^bookings(.*)$ /api/bookings$1 [L,QSA]

# /coupons -> /api/coupons
RewriteRule ^coupons(.*)$ /api/coupons$1 [L,QSA]
```

**What this does:**
- Frontend calls: `https://myhomebuddy.ca/admin/services`
- Apache rewrites to: `/api/admin/services`
- Backend `.htaccess` in `/api/` folder handles it
- User never sees `/api/` in URL (clean URLs)

---

## 📁 Upload Instructions

### 1. Upload Frontend (Web Root)
Upload ALL files from: `/app/ionos-deployment/ionos-upload/`

**To:** Web root (`/` or `htdocs`)

**Critical:** The `.htaccess` file MUST be uploaded (handles /api/ rewriting)

### 2. Backend Already Uploaded ✅
Your backend files are already in `/api/` folder:
```
/api/
├── .htaccess
├── admin-services.php
├── bookings.php
├── coupons.php
├── available-slots.php
└── (other PHP files)
```

**Important:** Make sure `/api/.htaccess` has the correct rewrite rules from:
`/app/ionos-deployment/backend-deployment/.htaccess`

---

## 🧪 Testing

### Test 1: Direct API Access
```
https://myhomebuddy.ca/api/admin-services.php
```
Should return JSON (even if error)

### Test 2: Clean URL (Root Rewrite)
```
https://myhomebuddy.ca/admin/services
```
- Root `.htaccess` rewrites to `/api/admin/services`
- API `.htaccess` rewrites to `/api/admin-services.php`
- Should return JSON with services

### Test 3: Booking Form
```
1. Go to: https://myhomebuddy.ca/booking
2. Open F12 Console
3. Should see: "🔄 Booking form fetching services from..."
4. Should load services successfully (no 404, no HTML errors)
```

### Test 4: Network Tab
```
F12 → Network tab → Reload /booking
→ Look for: admin/services?t=...
→ Status: 200 OK (not 404)
→ Content-Type: application/json
→ Response: JSON object {"success": true, "services": [...]}
```

---

## 🔧 How URL Routing Works

### Example Flow: `/admin/services`

**Step 1:** Browser requests
```
GET https://myhomebuddy.ca/admin/services
```

**Step 2:** Root `.htaccess` (web root)
```apache
RewriteRule ^admin/(.*)$ /api/admin/$1 [L,QSA]
```
→ Rewrites to `/api/admin/services`

**Step 3:** API `.htaccess` (in /api/ folder)
```apache
RewriteRule ^admin/services/?$ admin-services.php [L,QSA]
```
→ Rewrites to `admin-services.php`

**Step 4:** PHP executes
```
/api/admin-services.php executes
Returns JSON response
```

---

## 📋 Verification Checklist

After uploading frontend with updated .htaccess:

- [ ] Root `.htaccess` uploaded to web root
- [ ] Frontend files uploaded (index.html, static/, images/)
- [ ] Backend files in `/api/` folder (already done ✅)
- [ ] Test: https://myhomebuddy.ca/ loads
- [ ] Test: https://myhomebuddy.ca/admin/services returns JSON
- [ ] Test: Booking form loads services (no 404)
- [ ] Test: Console shows no "<!DOCTYPE" errors
- [ ] Verify: Network tab shows 200 OK for API calls

---

## 🚨 If Still Getting Errors

### Error: 404 Not Found
**Check:**
1. Root `.htaccess` has rewrite rules for /api/
2. `/api/.htaccess` exists and has correct rules
3. mod_rewrite is enabled (contact IONOS if not)

### Error: "<!DOCTYPE" Still Appearing
**Check:**
1. Root `.htaccess` is uploaded to web root
2. File permissions: `.htaccess` should be 644
3. Clear browser cache and reload

### Error: Rewrite Rules Not Working
**Fix:**
```apache
# Add to TOP of root .htaccess
RewriteEngine On
RewriteBase /
```

---

## 📂 File Structure Summary

```
myhomebuddy.ca/
├── .htaccess                     ← Rewrites /admin/* to /api/admin/*
├── index.html                    ← React app
├── static/                       ← JS/CSS
├── homebuddy-logo.png            ← Images
│
└── api/                          ← Backend folder
    ├── .htaccess                 ← Rewrites /admin/services to admin-services.php
    ├── admin-services.php        ← API endpoint
    ├── bookings.php              ← API endpoint
    ├── coupons.php               ← API endpoint
    ├── available-slots.php       ← API endpoint
    └── (other PHP files)
```

---

## ✅ Expected Result

After uploading updated frontend:
- ✅ No 404 errors on API calls
- ✅ No "<!DOCTYPE" errors in console
- ✅ Booking form loads services successfully
- ✅ All API endpoints work correctly
- ✅ URLs remain clean (no /api/ visible)

---

## 🎯 URL Examples

**Frontend (React):**
```
https://myhomebuddy.ca/
https://myhomebuddy.ca/booking
https://myhomebuddy.ca/services
```

**API Calls (internally routed to /api/):**
```
https://myhomebuddy.ca/admin/services       → /api/admin/services
https://myhomebuddy.ca/available-slots      → /api/available-slots
https://myhomebuddy.ca/bookings             → /api/bookings
https://myhomebuddy.ca/coupons              → /api/coupons
```

**Direct API Access (also works):**
```
https://myhomebuddy.ca/api/admin-services.php
https://myhomebuddy.ca/api/bookings.php
```

---

## 💡 Key Points

1. **Frontend code unchanged** - still calls `/admin/services`
2. **Root .htaccess** transparently rewrites to `/api/`
3. **Clean URLs** - users never see `/api/` in browser
4. **Backend in /api/ folder** - keeps things organized
5. **All URLs use** `https://myhomebuddy.ca`
6. **All images use** `https://myhomebuddy.ca/homebuddy-*.png|jpg|webp`

---

**Files Ready:** `/app/ionos-deployment/ionos-upload/`  
**Upload To:** IONOS web root  
**Backend Already At:** `/api/` folder on IONOS ✅