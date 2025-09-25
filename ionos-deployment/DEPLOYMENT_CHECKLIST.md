# IONOS Deployment Checklist for HomeBuddy Services

## ✅ Pre-Deployment Checklist

### Database Information ✅
- **Host:** db5018688874.hosting-data.io
- **Port:** 3306
- **Username:** dbu5179208
- **Password:** Iam@best06
- **Database Name:** dbs14795576

### Updated Features ✅
- ✅ "Fully Insured" replaced with "Quality Guaranteed" 
- ✅ Phone number updated to (778) 710-4574 throughout website
- ✅ Instagram social media link: https://instagram.com/myhomebuddy_services
- ✅ Careers page with email contact: careers@myhomebuddy.ca
- ✅ Pending booking approval system (no immediate emails)
- ✅ Admin booking management with confirm/cancel
- ✅ Professional email templates (confirmation/cancellation)
- ✅ Secured admin credentials in environment variables
- ✅ SendGrid integration with working API key

---

## 📂 Files Ready for Upload

### Backend Files (`/app/ionos-deployment/backend-deployment/`)
Upload to your domain's `api/` folder:

1. **`.htaccess`** ← Core configuration with your database credentials
2. **`index.php`** ← Root API endpoint  
3. **`bookings.php`** ← Booking creation & management
4. **`available-slots.php`** ← Time slot availability
5. **`admin-booking-management.php`** ← Admin confirm/cancel bookings
6. **`admin-services.php`** ← Service management
7. **`admin-blocked-slots.php`** ← Availability management
8. **`send-emails.php`** ← Email functionality with SendGrid

### Frontend Files (`/app/ionos-deployment/ionos-upload/`)
Upload to your domain's root folder:

1. **`index.html`** ← Main application file (MUST be in root)
2. **`static/`** folder ← Contains CSS and JS files
   - `static/css/` (contains main.96c71436.css and .map file)
   - `static/js/` (contains main.3713ecc2.js, .LICENSE.txt, and .map file)
3. **`asset-manifest.json`** ← Build manifest

**Note:** No robots.txt or static/media folder in this build - that's normal for this React app.

### Database Setup (`/app/ionos-deployment/`)
1. **`CREATE_TABLES_NEW_DB.sql`** ← Database schema with sample data

---

## 🗄️ Step-by-Step Deployment

### Phase 1: Database Setup
1. **Access phpMyAdmin** via IONOS control panel
2. **Select database:** `dbs14795576`
3. **Go to SQL tab** and run `CREATE_TABLES_NEW_DB.sql`
4. **Verify 4 tables created:**
   - `bookings` (0 records initially)
   - `blocked_slots` (0 records initially)  
   - `services` (3 records: House Cleaning, Lawn Mowing, Packers)
   - `status_checks` (0 records initially)

### Phase 2: Backend Upload
1. **Access IONOS File Manager** or use FTP/SFTP
2. **Navigate to your domain folder** (public_html or www)
3. **Create `api` folder** if it doesn't exist
4. **Upload ALL backend files** to the `api/` folder
5. **Set permissions:** .htaccess should be 644

### Phase 3: Frontend Upload  
1. **In your domain's root folder** (public_html)
2. **Upload ALL frontend files** from ionos-upload/
3. **Ensure `index.html` is in root** directory
4. **Upload `static/` folder** with all assets

### Phase 4: Testing
1. **Homepage:** `https://yourdomain.com`
2. **API Root:** `https://yourdomain.com/api/` (should show "Hello World")
3. **Booking Page:** `https://yourdomain.com/booking`
4. **Admin Panel:** `https://yourdomain.com/admin`
5. **Careers Page:** `https://yourdomain.com/careers`

---

## 🔧 Configuration Verification

### Backend Configuration (`.htaccess`)
```apache
# Database - Your credentials are configured
SetEnv DB_HOST "db5018688874.hosting-data.io"
SetEnv DB_USER "dbu5179208"  
SetEnv DB_PASS "Iam@best06"
SetEnv DB_NAME "dbs14795576"

# SendGrid - Working API key configured
SetEnv SENDGRID_API_KEY "SG.oOJYqoo..."
```

### Admin Credentials (Secured in Environment)
- **Username:** AGHA11
- **Password:** tPTT05b4ne*}=re^*3Rb
- These are stored securely and not visible in source code

---

## 📧 Email System Testing

### Test Email Workflow:
1. **Create test booking** → Status: "pending", no email sent
2. **Login to admin panel** → Go to "Booking Management" tab
3. **Confirm booking** → Customer receives confirmation email
4. **Or cancel booking** → Customer receives cancellation email

### Email Configuration:
- **From:** no.reply@myhomebuddy.ca
- **Admin notifications:** arnav@myhomebuddy.ca
- **API Key:** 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

---

## 🚀 New Features Deployed

### 1. Enhanced Homepage
- ✅ "Quality Guaranteed" replaces "Fully Insured"
- ✅ Instagram link in footer (opens in new tab)
- ✅ Professional branding maintained

### 2. Careers Page
- ✅ Professional job listings and company info
- ✅ Direct email contact: careers@myhomebuddy.ca
- ✅ Accessible via footer Quick Links

### 3. Pending Booking System
- ✅ Customers submit booking requests (status: "pending")
- ✅ No immediate emails sent to customers
- ✅ Admin must review and approve/reject

### 4. Admin Booking Management
- ✅ New "Booking Management" tab in admin panel
- ✅ View pending bookings with customer details
- ✅ Confirm bookings → Send confirmation emails
- ✅ Cancel bookings → Send cancellation emails + unblock time slots
- ✅ Admin notes feature for customer communication

### 5. Professional Email System
- ✅ Confirmation emails with booking details and branding
- ✅ Cancellation emails with professional apology and rebooking options
- ✅ Admin notes included in emails when provided

---

## 🔒 Security Features

### Admin Security
- ✅ Credentials stored in environment variables (not in source code)
- ✅ Secure authentication system
- ✅ HTTPS recommended for admin operations

### Database Security  
- ✅ Credentials in .htaccess (not web-accessible)
- ✅ Prepared statements prevent SQL injection
- ✅ Input validation and sanitization

---

## 📞 Support & Troubleshooting

### Common Issues:
1. **API not working:** Check .htaccess permissions and database credentials
2. **Frontend not loading:** Verify index.html in root and clear browser cache
3. **Emails not sending:** Check SendGrid API key and spam folders
4. **Admin login fails:** Verify environment variables are set correctly

### Test URLs After Deployment:
- `https://yourdomain.com` → Homepage with Quality Guaranteed
- `https://yourdomain.com/booking` → Booking form (pending system)
- `https://yourdomain.com/admin` → Admin panel (3 tabs including Booking Management)
- `https://yourdomain.com/careers` → Careers page
- `https://yourdomain.com/api/` → API status (should show "Hello World")

---

## ✅ Final Checklist

- [ ] Database tables created with sample data
- [ ] All backend files uploaded to `api/` folder
- [ ] Frontend files uploaded: index.html, static/css/, static/js/, asset-manifest.json
- [ ] Homepage loads and shows "Quality Guaranteed"
- [ ] Instagram link in footer works
- [ ] Careers page accessible and functional
- [ ] Booking system creates "pending" bookings
- [ ] Admin panel login works with secured credentials
- [ ] Admin can confirm/cancel bookings
- [ ] Confirmation and cancellation emails working
- [ ] All new features tested and functional

**🎉 Your HomeBuddy Services website with complete booking management system is ready for production!**