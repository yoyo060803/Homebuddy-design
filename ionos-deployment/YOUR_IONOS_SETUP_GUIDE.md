# 🎯 **YOUR HomeBuddy Services - IONOS Setup Guide**

## **Your Database Details** ✅
- **Host**: `db5018683582.hosting-data.io`  
- **Database Name**: `dbs14795576`
- **Username**: `dbs14795576` (typically same as database name)
- **Password**: `[You need to provide this]`

---

## **🗄️ Step 1: Database Setup (phpMyAdmin)**

### **1.1 Access phpMyAdmin**
1. **IONOS Control Panel** → **Databases** → **MySQL**
2. **Click "phpMyAdmin"** next to your database `dbs14795576`
3. **Login** with your MySQL password

### **1.2 Execute Database Setup**
1. **In phpMyAdmin** → **SQL tab**
2. **Copy entire contents** of `CREATE_TABLES.sql`
3. **Paste into SQL box** and **click "Go"**
4. **Should create 4 tables** and insert sample service data

**Tables created:**
- `bookings` - Customer bookings
- `blocked_slots` - Admin time management  
- `services` - Service pricing (3 services added)
- `status_checks` - Health monitoring

---

## **🔧 Step 2: Backend Upload & Configuration**

### **2.1 Upload Backend Files**
**Create `/api/` folder** in your domain root and upload:

```
📁 yourdomain.com/api/
├── app.py (Backend application)
├── .htaccess (Already configured with your DB details)
```

### **2.2 Add Your MySQL Password**
**Edit the uploaded `.htaccess` file** and replace:
```apache
SetEnv MYSQL_PASSWORD "your_mysql_password_here"
```
**With your actual password:**
```apache
SetEnv MYSQL_PASSWORD "your_actual_mysql_password"
```

### **2.3 Set File Permissions**
**Set `app.py` to executable:**
- **File Manager**: Right-click → Properties → `755`
- **Or via FTP**: `chmod 755 app.py`

---

## **🌐 Step 3: Update Frontend**

### **3.1 Point Frontend to Your Backend**
**Your backend will be at**: `https://yourdomain.com/api/`

**Update your frontend environment:**
1. **Edit `.env` in your frontend project**:
   ```
   REACT_APP_BACKEND_URL=https://yourdomain.com/api
   ```
2. **Rebuild**: `yarn build`
3. **Re-upload** built files to IONOS SFTP

---

## **🧪 Step 4: Testing**

### **4.1 Test Backend**
**Visit**: `https://yourdomain.com/api/`
**Expected**: `{"message": "Hello World"}`

### **4.2 Test Database Connection**  
**Visit**: `https://yourdomain.com/api/available-slots/2025-09-30`
**Expected**: JSON with available time slots

### **4.3 Test Complete Booking**
1. **Fill booking form** on your website
2. **Submit booking**
3. **Check phpMyAdmin** → `bookings` table for new entry

### **4.4 Test Admin Panel**
1. **Visit**: `https://yourdomain.com/admin`
2. **Login**: `AGHA11` / `tPTT05b4ne*}=re^*3Rb`  
3. **Block a time slot**
4. **Check phpMyAdmin** → `blocked_slots` table

---

## **📋 Your Configuration Summary**

### **Database (Already Configured):**
```
Host: db5018683582.hosting-data.io
Database: dbs14795576  
User: dbs14795576
Password: [Add your password to .htaccess]
```

### **Email (Already Configured):**
```
SendGrid Key: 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
From: no.reply@myhomebuddy.ca
Admin: arnav@myhomebuddy.ca
```

### **Admin Access (Already Set):**
```
URL: https://yourdomain.com/admin
Username: AGHA11 (case sensitive)
Password: tPTT05b4ne*}=re^*3Rb
```

---

## **🚀 What You Need To Do**

### **Required Actions:**
1. **✅ Database**: Execute `CREATE_TABLES.sql` in phpMyAdmin
2. **✅ Upload**: `app.py` and `.htaccess` to `/api/` folder  
3. **⚠️ Password**: Add your MySQL password to `.htaccess`
4. **✅ Frontend**: Update backend URL and rebuild/re-upload

### **That's It!** 
Everything else is already configured with your specific database details.

---

## **🔧 File Structure You'll Have**

```
yourdomain.com/
├── index.html                    # Frontend (working ✅)
├── static/                       # Frontend assets (working ✅)
└── api/                          # Backend (NEW)
    ├── app.py                    # Python backend
    └── .htaccess                 # Config (your DB details ✅)
```

**Database**: `dbs14795576` on `db5018683582.hosting-data.io` (configured ✅)

---

## **🎉 Success Result**

**When complete, you'll have:**
- ✅ Professional website at your domain
- ✅ Full booking system with MySQL storage
- ✅ Admin panel for time slot management
- ✅ Service pricing management
- ✅ Email notifications via SendGrid
- ✅ All data stored in your IONOS database

**Everything configured specifically for your IONOS hosting setup!**