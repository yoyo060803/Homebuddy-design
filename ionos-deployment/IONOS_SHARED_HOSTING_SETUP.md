# 🏠 IONOS Shared Hosting Setup Guide for HomeBuddy Services

## **What You Have Now**
- ✅ Frontend working fine 
- 🗄️ phpMyAdmin access to MySQL database
- 🔧 Backend needs to be configured for IONOS shared hosting

## **Step 1: Database Setup via phpMyAdmin**

### **1.1 Execute SQL Commands**
1. **Open phpMyAdmin** from IONOS control panel
2. **Select your database** or create `homebuddy_services`
3. **Go to "SQL" tab**
4. **Copy and paste** the contents of `CREATE_TABLES.sql`
5. **Click "Go"** to execute

**What this creates:**
- `bookings` table (customer bookings)
- `blocked_slots` table (admin availability management)  
- `services` table (service pricing data)
- `status_checks` table (health monitoring)

### **1.2 Verify Tables Created**
After running the SQL:
- **Check "Structure" tab** - should show 4 tables
- **Browse `services` table** - should have 3 sample services

## **Step 2: Backend Upload**

### **2.1 Upload Backend Files**
**Upload to subdirectory** (e.g., `/api/` folder in your domain):

```
📁 yourdomain.com/api/
├── app.py (4.8KB) - Main backend application
├── .htaccess (1.2KB) - URL routing and CORS  
└── CREATE_TABLES.sql (5.1KB) - Database setup
```

### **2.2 Configure Database Connection**
**Edit `.htaccess` file** and replace these lines with your actual MySQL details:

```apache
# BEFORE (template):
SetEnv MYSQL_HOST "your_mysql_host"
SetEnv MYSQL_USER "your_mysql_username"  
SetEnv MYSQL_PASSWORD "your_mysql_password"

# AFTER (your actual values from IONOS):
SetEnv MYSQL_HOST "db12345.mysql.ionos.com"
SetEnv MYSQL_USER "homebuddy_user"
SetEnv MYSQL_PASSWORD "your_actual_password"
```

**To find your MySQL details:**
1. **IONOS Control Panel** → **Databases** → **MySQL**
2. **Note down**: Host, Username, Password
3. **Update `.htaccess`** with real values

### **2.3 Set File Permissions**
**Make app.py executable:**
- **In file manager**: Right-click `app.py` → Properties → Permissions → `755`
- **Via FTP**: `chmod 755 app.py`

## **Step 3: Update Frontend Configuration**

### **3.1 Update Backend URL**
**Your backend is now at**: `https://yourdomain.com/api/`

**Update frontend environment:**
1. **Edit your local frontend** `.env` file:
   ```
   REACT_APP_BACKEND_URL=https://yourdomain.com/api
   ```
2. **Rebuild frontend**: `yarn build`
3. **Re-upload** to IONOS SFTP (replace existing files)

### **3.2 Test Backend Connection**
**Visit**: `https://yourdomain.com/api/`
**Expected response**: `{"message": "Hello World"}`

## **Step 4: Required Python Packages**

### **4.1 Check Python Availability**
**Most IONOS shared hosting includes**:
- Python 3.x (usually available)
- mysql-connector-python (may need installation)

### **4.2 Install Missing Packages (if needed)**
**If you have SSH access:**
```bash
pip3 install --user mysql-connector-python
```

**If no SSH access:**
- Contact IONOS support to enable Python modules
- Or request `mysql-connector-python` installation

## **Step 5: Testing Your Setup**

### **5.1 Test Database Connection**
**Visit**: `https://yourdomain.com/api/available-slots/2025-09-30`
**Expected**: `{"date": "2025-09-30", "available_slots": ["9:00 AM", "10:00 AM", ...]}`

### **5.2 Test Booking System**
1. **Go to your website**: `https://yourdomain.com/booking`
2. **Fill out booking form** with test data
3. **Submit booking**
4. **Check phpMyAdmin** → `bookings` table for new entry

### **5.3 Test Admin Panel**
1. **Visit**: `https://yourdomain.com/admin`
2. **Login**: Username `AGHA11`, Password `tPTT05b4ne*}=re^*3Rb`
3. **Try blocking a time slot**
4. **Check phpMyAdmin** → `blocked_slots` table for new entry

## **📁 File Structure on IONOS**

```
yourdomain.com/
├── index.html              # Frontend (already working)
├── static/                 # Frontend assets
└── api/                    # Backend folder (NEW)
    ├── app.py              # Python backend
    ├── .htaccess           # URL routing
    └── CREATE_TABLES.sql   # Database setup
```

## **🔧 Troubleshooting**

### **Backend not responding**
**Check:**
1. **File permissions**: `app.py` should be `755`
2. **Python enabled**: IONOS control panel → Python support
3. **MySQL credentials**: Verify in `.htaccess`
4. **Database exists**: Check phpMyAdmin

### **Database connection errors**
**Check:**
1. **Database name**: `homebuddy_services` exists
2. **User permissions**: MySQL user can access database
3. **Host/credentials**: Correct in `.htaccess`

### **CORS errors in browser**
**Check:**
1. **`.htaccess` uploaded**: Should be in `/api/` folder
2. **Headers set**: CORS headers configured
3. **Frontend URL**: Points to `yourdomain.com/api`

### **Admin panel not working**
**Check:**
1. **Frontend updated**: Rebuilt with correct backend URL
2. **Database tables**: Exist and have proper structure
3. **Backend responding**: Test API endpoints manually

## **📞 Support**

### **IONOS Support** (for hosting issues):
- Python/CGI configuration
- MySQL database setup
- File permissions and .htaccess

### **Application Issues**:
- Check browser console for JavaScript errors
- Test API endpoints individually
- Verify database data in phpMyAdmin

## **🎉 Success Indicators**

**✅ Everything working when:**
1. **Frontend loads**: `https://yourdomain.com`
2. **Backend responds**: `https://yourdomain.com/api/`
3. **Database connected**: Available slots API returns data
4. **Bookings work**: Form submission creates database entries
5. **Admin functional**: Login works, can block time slots
6. **Integration complete**: Frontend ↔ Backend ↔ Database

**Your HomeBuddy Services website is now fully operational on IONOS shared hosting!**