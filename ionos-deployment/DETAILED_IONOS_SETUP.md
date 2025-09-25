# 🏠 **Complete IONOS Deployment Guide for HomeBuddy Services**

## 📦 **What You Need to Upload**

### **Part 1: Frontend (Static Website Files)**
**Folder**: `ionos-upload/`
**Upload Method**: SFTP to your main domain
**Contains**:
- `index.html` - Main HTML file (must be in root)
- `static/css/` - Stylesheets
- `static/js/` - JavaScript bundles  
- `asset-manifest.json` - Build manifest

### **Part 2: Backend (Python Application)**
**Folder**: `backend-deployment/`
**Upload Method**: SFTP to subdirectory or VPS
**Contains**:
- `server.py` - FastAPI application (25KB, MySQL-compatible)
- `emails.py` - SendGrid email system (8KB)
- `requirements.txt` - Python packages needed
- `.env` - Environment configuration (with your SendGrid key)

---

## 🌐 **Step 1: Frontend Upload (Main Website)**

### **1.1 SFTP Setup**
1. **IONOS Control Panel** → Your Domain → **"Website & Shops"**
2. **"Access & Settings"** → **"FTP Access"**
3. **Create FTP User** or use existing
4. **Choose "SFTP Only"** (more secure)
5. **Note credentials**: Host, Username, Password

### **1.2 Upload Frontend Files**
**Use FileZilla or WinSCP:**

```
Local Folder: /ionos-upload/
Remote Location: /htdocs/ (or your domain root)

Upload ALL files:
✓ index.html (3.4KB)
✓ asset-manifest.json (369 bytes)
✓ static/css/main.1e4e5d37.css (12.4KB)
✓ static/js/main.dd02f247.js (168KB)
✓ static/ folder structure intact
```

### **1.3 Verify Frontend**
- Visit `https://yourdomain.com`
- Should load HomeBuddy Services homepage
- Navigation should work (Home, Services, Booking, etc.)
- About page should display (new content added)

---

## 🗄️ **Step 2: MySQL Database Setup**

### **2.1 Create Database in IONOS**
1. **IONOS Control Panel** → **"Databases"**
2. **"Create MySQL Database"**
3. **Database Settings**:
   ```
   Database Name: homebuddy_services
   Username: [choose username]
   Password: [generate strong password]
   ```
4. **Note down**:
   - Database host (e.g., `db12345.mysql.ionos.com`)
   - Username and password
   - Database name

### **2.2 Database Configuration**
**Important**: Tables are created automatically by the backend!

**Tables Created Automatically**:
- `bookings` - Customer booking records
- `blocked_slots` - Admin time slot management
- `services` - Service pricing and details  
- `status_checks` - Health monitoring

**No Manual SQL Required** - Backend creates everything on first run.

---

## 🖥️ **Step 3: Backend Deployment**

### **3.1 IONOS Hosting Options**

#### **Option A: IONOS VPS (Recommended)**
**Best for**: Full control, Python 3.8+, reliable

1. **Order IONOS VPS** (Cloud Server)
2. **Choose**: Ubuntu 20.04 LTS or newer
3. **Connect via SSH**
4. **Install Python**: `sudo apt update && sudo apt install python3 python3-pip`

#### **Option B: Shared Hosting with Python Support**
**Check if IONOS supports**: Python FastAPI on shared hosting
**Requirements**: Python 3.8+, pip, ability to install packages

### **3.2 Upload Backend Files**

**VPS Upload via SFTP:**
```
Local: /backend-deployment/
Remote: /home/user/homebuddy-backend/

Files to upload:
✓ server.py (25.6KB)
✓ emails.py (8.4KB)  
✓ requirements.txt (167 bytes)
✓ .env (468 bytes - contains your SendGrid key)
```

### **3.3 Configure Environment Variables**

**Edit `.env` file with your IONOS MySQL details:**
```bash
# MySQL Database (from Step 2)
MYSQL_HOST=db12345.mysql.ionos.com
MYSQL_PORT=3306
MYSQL_USER=your_mysql_username
MYSQL_PASSWORD=your_mysql_password
MYSQL_DATABASE=homebuddy_services

# SendGrid (already configured)
SENDGRID_API_KEY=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
SENDGRID_FROM_EMAIL=no.reply@myhomebuddy.ca

# CORS
CORS_ORIGINS=*
```

### **3.4 Install Python Dependencies**

**SSH into your VPS:**
```bash
cd /home/user/homebuddy-backend/
pip3 install -r requirements.txt
```

**Packages installed**:
- `fastapi==0.110.1` - Web framework
- `uvicorn==0.25.0` - ASGI server
- `aiomysql==0.2.0` - MySQL async driver
- `pydantic==2.11.7` - Data validation
- `sendgrid==6.12.5` - Email service
- `python-dotenv==1.1.1` - Environment variables
- `python-multipart==0.0.20` - Form handling

### **3.5 Run Backend Application**

**Start the server:**
```bash
cd /home/user/homebuddy-backend/
uvicorn server:app --host 0.0.0.0 --port 8000
```

**For production (background):**
```bash
nohup uvicorn server:app --host 0.0.0.0 --port 8000 &
```

**Verify backend**:
- Visit `http://your-vps-ip:8000/api/`
- Should return: `{"message": "Hello World"}`

---

## 🔗 **Step 4: Connect Frontend to Backend**

### **4.1 Update Frontend Configuration**

**You need to rebuild frontend with your backend URL:**

1. **Edit frontend environment**:
   ```
   REACT_APP_BACKEND_URL=http://your-vps-ip:8000
   ```

2. **Rebuild frontend**:
   ```bash
   cd frontend/
   yarn build
   ```

3. **Re-upload to IONOS SFTP** (replace existing files)

### **4.2 Domain/SSL Configuration (Optional)**

**For production setup**:
- Configure subdomain: `api.yourdomain.com` → VPS IP
- Setup SSL certificate for HTTPS
- Update frontend to use `https://api.yourdomain.com`

---

## 📧 **Step 5: SendGrid Verification**

### **5.1 Verify Sender Email** 
1. **SendGrid Dashboard** → **"Sender Authentication"**
2. **"Single Sender Verification"**  
3. **Add**: `no.reply@myhomebuddy.ca`
4. **Check email** and verify
5. **Status should show "Verified"**

### **5.2 Test Email System**
**Make a test booking** from your website:
- Customer should receive confirmation
- You should receive notification at `arnav@myhomebuddy.ca`

---

## 🔐 **Step 6: Admin Access Setup**

### **6.1 Admin Login**
**URL**: `https://yourdomain.com/admin`
**Credentials**:
- Username: `AGHA11` (case sensitive)
- Password: `tPTT05b4ne*}=re^*3Rb`

### **6.2 Admin Features Available**
- **Time Slot Management**: Block/unblock available times
- **Service Pricing**: Edit service costs and durations
- **Booking Overview**: View all customer bookings
- **Area Pricing**: Manage House Cleaning area-specific pricing

---

## 🧪 **Step 7: Testing Checklist**

### **Frontend Tests**:
- [ ] Website loads at your domain
- [ ] All pages accessible (Home, Services, Booking, About, Contact)
- [ ] About page displays new content
- [ ] Admin login works with provided credentials
- [ ] Navigation and styling correct

### **Backend Tests**:
- [ ] API responds at `/api/`
- [ ] Database connection successful
- [ ] Tables created automatically
- [ ] Admin APIs work (test in admin panel)

### **Integration Tests**:
- [ ] Booking form submits successfully
- [ ] Emails sent to customer and admin
- [ ] Time slots blocked after booking
- [ ] Admin can manage availability
- [ ] Service pricing editable

### **Email Tests**:
- [ ] Customer confirmation email received
- [ ] Admin notification sent to `arnav@myhomebuddy.ca`
- [ ] Emails formatted correctly with booking details

---

## 📊 **Package Summary**

### **Frontend Package** (`ionos-upload/`)
```
Total Size: ~185KB
Files: 4 main files + static assets
Technology: React production build
Upload Method: SFTP to domain root
Time: 2-5 minutes upload
```

### **Backend Package** (`backend-deployment/`)
```
Total Size: ~35KB
Files: 4 main files
Technology: FastAPI + MySQL + SendGrid
Upload Method: SFTP to VPS or hosting
Dependencies: 7 Python packages
Time: 10-15 minutes setup
```

### **Database Requirements**
```
Type: MySQL 5.7+ or 8.0+
Size: <10MB (small application)
Tables: 4 tables (auto-created)
Indexes: Automatic primary keys
Backup: Recommended daily
```

---

## 🚨 **Troubleshooting**

### **Common Issues**:

**Frontend not loading**:
- Check `index.html` in domain root
- Verify all static files uploaded
- Clear browser cache

**Backend connection failed**:
- Check MySQL credentials in `.env`
- Verify VPS firewall allows port 8000
- Test database connection manually

**Emails not sending**:
- Verify SendGrid API key in `.env`
- Check sender email verification status
- Look for error logs in backend

**Admin login not working**:
- Ensure username is case-sensitive: `AGHA11`
- Check password exactly: `tPTT05b4ne*}=re^*3Rb`
- Clear browser cache/localStorage

### **Support Resources**:
- **IONOS Support**: MySQL and hosting issues
- **SendGrid Support**: Email delivery issues
- **Application Logs**: Check backend console output

---

## 🎉 **Success Indicators**

**✅ Complete Deployment Success**:
1. Website loads professionally at your domain
2. All functionality works (booking, admin, emails)
3. Database stores bookings and admin settings
4. Email notifications sent to correct addresses
5. Admin panel fully operational with authentication
6. About page displays your custom content
7. All features identical to original requirements

**Your HomeBuddy Services website is now live on 100% IONOS infrastructure!**