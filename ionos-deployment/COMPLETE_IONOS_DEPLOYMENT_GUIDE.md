# Complete IONOS Deployment Guide for HomeBuddy Services
## Updated Database Configuration

### New Database Details
- **Host:** db5018688874.hosting-data.io
- **Port:** 3306  
- **Username:** dbu5179208
- **Password:** Iam@best06
- **Database Name:** dbs14795576

---

## Phase 1: Database Setup

### Step 1: Access phpMyAdmin
1. Log in to your IONOS control panel
2. Navigate to **Databases** → **MySQL Databases**
3. Click on **phpMyAdmin** for your database
4. Select your database: `dbs14795576`

### Step 2: Create Database Tables
1. In phpMyAdmin, click on the **SQL** tab
2. Copy and paste the contents of `CREATE_TABLES_NEW_DB.sql`
3. Click **Go** to execute the script
4. Verify that 4 tables are created:
   - `bookings`
   - `blocked_slots`
   - `services` 
   - `status_checks`

### Step 3: Verify Sample Data
After running the SQL script, you should see:
- 3 services in the `services` table (House Cleaning, Lawn Mowing, Packers)
- Empty `bookings` and `blocked_slots` tables (ready for use)

---

## Phase 2: Backend Deployment

### Step 1: Upload Backend Files
1. Access your IONOS **File Manager** or use **FTP/SFTP**
2. Navigate to your domain's **public_html** or **www** folder
3. Create a folder called `api` (if it doesn't exist)
4. Upload ALL files from `/app/ionos-deployment/backend-deployment/` to the `api` folder

### Files to Upload:
```
api/
├── .htaccess                      (URL routing & environment config)
├── index.php                      (Root endpoint)
├── bookings.php                   (Booking management)
├── available-slots.php            (Time slot availability)
├── admin-booking-management.php   (Admin booking actions)
├── admin-services.php             (Service management)
├── admin-blocked-slots.php        (Availability management)
└── send-emails.php               (Email functionality)
```

### Step 2: Verify Backend Configuration
The `.htaccess` file contains your updated database credentials:
- Host: db5018688874.hosting-data.io
- User: dbu5179208
- Password: Iam@best06
- SendGrid API Key: SG.oOJYqoo... (working key)

### Step 3: Test Backend Endpoints
Test these URLs in your browser:
- `https://myhomebuddy.ca/api/` → Should show "Hello World"
- `https://myhomebuddy.ca/api/available-slots` → Should return available time slots
- `https://myhomebuddy.ca/api/bookings` → Should return empty bookings array

---

## Phase 3: Frontend Deployment

### Step 1: Build Frontend
Run these commands in your local development environment:
```bash
cd /app/frontend
npm run build
# OR if using yarn:
yarn build
```

### Step 2: Upload Frontend Files
1. In IONOS File Manager, go to your main domain folder (public_html)
2. Upload ALL files from the `frontend/build/` folder to the root
3. Make sure `index.html` is in the root directory

### Frontend Files to Upload:
From `/app/ionos-deployment/ionos-upload/` upload these files to your domain root:

1. **`index.html`** ← Main application file (MUST be in root)
2. **`static/css/`** folder ← Contains main.96c71436.css and source map
3. **`static/js/`** folder ← Contains main.3713ecc2.js, LICENSE, and source map  
4. **`asset-manifest.json`** ← Build manifest file

**Final Structure:**
```
Your Domain Root (public_html or www)
├── index.html                    ← Frontend main file
├── static/                       ← Frontend assets (CSS, JS)
│   ├── css/                     ← Compiled CSS files
│   └── js/                      ← Compiled JS files
├── asset-manifest.json          ← Build manifest
└── api/                          ← Backend folder
```

### Step 3: Configure Frontend API URL
Make sure your frontend `.env` file points to your IONOS domain:
```
REACT_APP_BACKEND_URL=https://myhomebuddy.ca
```

---

## Phase 4: Testing Complete System

### Test 1: Homepage
- Visit `https://myhomebuddy.ca`
- Verify the homepage loads with "Quality Guaranteed" feature
- Check Instagram link in footer works

### Test 2: Booking System
- Go to `https://myhomebuddy.ca/booking`
- Try creating a test booking
- Should return "pending" status (no immediate email)

### Test 3: Admin Panel
- Go to `https://myhomebuddy.ca/admin`
- Login with credentials: `AGHA11` / `tPTT05b4ne*}=re^*3Rb`
- Verify all 3 tabs work:
  - Availability Management
  - Service & Pricing Management  
  - **Booking Management** (new feature)

### Test 4: Admin Booking Management
- Create a test booking from the booking page
- Login to admin panel
- Go to "Booking Management" tab
- Confirm the booking → Customer should receive confirmation email
- Or cancel the booking → Customer should receive cancellation email

### Test 5: Careers Page
- Visit `https://myhomebuddy.ca/careers`
- Verify careers@myhomebuddy.ca email link works

---

## Phase 5: Email Testing

### SendGrid Configuration
- API Key: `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`
- From Email: `no.reply@myhomebuddy.ca`
- Admin Email: `arnav@myhomebuddy.ca`

### Email Workflow:
1. **Customer books** → Status: "pending", no email sent
2. **Admin confirms** → Status: "confirmed", confirmation email sent to customer
3. **Admin cancels** → Status: "cancelled", cancellation email sent to customer

---

## Troubleshooting

### Common Issues:

**Backend not working:**
- Check .htaccess file permissions (should be 644)
- Verify database credentials in .htaccess
- Test individual PHP files directly

**Frontend not loading:**
- Clear browser cache
- Check that index.html is in the root directory
- Verify all static files uploaded correctly

**Database connection errors:**
- Verify database credentials are correct
- Check that database tables exist
- Ensure database user has proper permissions

**Email not working:**
- Verify SendGrid API key is active
- Check spam/junk folders
- Test with different email addresses

---

## Security Notes

### Admin Credentials Security:
- Username: `AGHA11`
- Password: `tPTT05b4ne*}=re^*3Rb` 
- These are stored in environment variables, not visible in source code

### Database Security:
- Database credentials are in .htaccess (not accessible via web)
- Use HTTPS for all admin operations
- Regular database backups recommended

---

## Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Verify all files are uploaded correctly
3. Test each component individually
4. Contact IONOS support for server-specific issues

**System Features:**
✅ Complete booking system with admin approval workflow
✅ Professional email notifications (confirmation/cancellation)
✅ Advanced admin panel with booking management
✅ Social media integration (Instagram)
✅ Professional careers page
✅ Secure admin authentication
✅ Quality guaranteed feature (updated from "fully insured")

Your HomeBuddy Services website is now ready for production use!