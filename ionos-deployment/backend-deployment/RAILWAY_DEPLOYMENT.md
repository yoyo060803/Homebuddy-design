# IONOS Complete Deployment Guide for HomeBuddy Services

## 🏠 **IONOS-Only Deployment (No Third-Party Services)**

This guide will help you deploy the complete HomeBuddy Services website exclusively on IONOS hosting using their MySQL database.

## 📁 **What You're Deploying**

### Frontend (Static Files)
**Location**: `/ionos-upload/` folder
- Complete React build with all features
- Admin authentication, booking system, service management
- Professional styling and animations

### Backend (FastAPI + MySQL)
**Location**: `/backend-deployment/` folder  
- FastAPI application with MySQL database
- All admin APIs for availability and service management
- Email integration with SendGrid
- Complete booking system

## 🚀 **Step 1: Frontend Deployment (IONOS SFTP)**

### Upload Frontend Files
1. **Access IONOS Control Panel** → Your Domain → SFTP Access
2. **Create SFTP Account** (choose "SFTP Only")
3. **Use FileZilla or similar SFTP client**
4. **Upload ALL contents** of `ionos-upload/` folder to your domain root
5. **Ensure `index.html`** is in the root directory

### Expected Result
- Your website loads at `https://yourdomain.com`
- All pages work (home, services, booking, admin)
- Admin requires login (username: AGHA11, password: tPTT05b4ne*}=re^*3Rb)

## 🗄️ **Step 2: Database Setup (IONOS MySQL)**

### Create MySQL Database
1. **IONOS Control Panel** → Databases → MySQL
2. **Create New Database**: `homebuddy_services`
3. **Create Database User** with full permissions
4. **Note down**:
   - Database host (e.g., `mysql.ionos.com`)
   - Database name: `homebuddy_services`
   - Username and password

### Database Tables
The backend automatically creates all required tables:
- `bookings` - Customer bookings
- `blocked_slots` - Admin blocked time slots
- `services` - Service pricing and details
- `status_checks` - Health monitoring

## 🖥️ **Step 3: Backend Deployment (IONOS Web Hosting)**

### Backend Hosting Options

**Option A: IONOS Python Hosting (If Available)**
1. Upload `backend-deployment/` files to a subdirectory
2. Configure Python environment
3. Set environment variables

**Option B: VPS/Dedicated Server (Recommended)**
1. **IONOS VPS** → Install Python 3.8+
2. **Upload backend files** via SFTP
3. **Install dependencies**: `pip install -r requirements.txt`
4. **Configure environment variables**
5. **Run with**: `uvicorn server:app --host 0.0.0.0 --port 8000`

### Environment Variables Configuration
Create `.env` file with your IONOS details:
```
MYSQL_HOST=your_ionos_mysql_host.ionos.com
MYSQL_PORT=3306
MYSQL_USER=your_mysql_username
MYSQL_PASSWORD=your_mysql_password
MYSQL_DATABASE=homebuddy_services
SENDGRID_API_KEY=SG.your_sendgrid_api_key
SENDGRID_FROM_EMAIL=no.reply@myhomebuddy.ca
CORS_ORIGINS=*
```

## 📧 **Step 4: SendGrid Email Setup**

### Configure SendGrid (Only External Service)
1. **Sign up at SendGrid.com**
2. **Create API Key**
3. **Verify Sender Email**: `no.reply@myhomebuddy.ca`
4. **Add API key** to backend environment variables

### Email Flow
- **Customer confirmations**: From `no.reply@myhomebuddy.ca`
- **Admin notifications**: To `arnav@myhomebuddy.ca`
- **Support contact**: `support@myhomebuddy.ca`

## 🔗 **Step 5: Connect Frontend to Backend**

### Update Frontend Configuration
1. **Note your backend URL** (e.g., `https://api.yourdomain.com` or `https://yourdomain.com:8000`)
2. **Update environment variable** in frontend build
3. **Rebuild frontend**: `yarn build`  
4. **Re-upload** to IONOS SFTP

### Test Integration
- Visit `https://yourdomain.com`
- Test booking system end-to-end
- Verify admin panel functionality
- Confirm email notifications

## 🛠️ **Complete File Structure on IONOS**

```
Your IONOS Hosting:
├── yourdomain.com/                 # Frontend (uploaded via SFTP)
│   ├── index.html
│   ├── static/
│   └── [all frontend files]
│
├── api/                           # Backend (VPS or subdirectory)
│   ├── server.py
│   ├── emails.py
│   ├── requirements.txt
│   └── .env
│
└── MySQL Database                 # IONOS MySQL service
    ├── bookings
    ├── blocked_slots
    ├── services
    └── status_checks
```

## 🔐 **Admin Access**

**URL**: `https://yourdomain.com/admin`
**Credentials**:
- Username: `AGHA11` (case sensitive)
- Password: `tPTT05b4ne*}=re^*3Rb`

**Features Available**:
- Time slot availability management
- Service pricing management
- Booking overview
- Real-time calendar blocking

## 📋 **Post-Deployment Checklist**

- [ ] Frontend loads at your IONOS domain
- [ ] Backend API responds (test at `/api/`)
- [ ] MySQL database connected and tables created
- [ ] Admin login works with provided credentials
- [ ] Booking system creates database entries
- [ ] Email notifications sent to correct addresses
- [ ] All admin functionality operational
- [ ] Time slot blocking/unblocking works
- [ ] Service pricing management functional

## 🚨 **Troubleshooting**

### Common Issues
1. **Backend connection failed**: Check MySQL credentials
2. **Email not sending**: Verify SendGrid API key and sender authentication
3. **Admin login not working**: Check case-sensitive username
4. **Frontend-backend connection**: Verify CORS and backend URL

### Support
- **IONOS Support**: For hosting and MySQL issues
- **SendGrid Support**: For email delivery issues
- **Application Support**: All features tested and documented

## 🎉 **Success Result**

Your complete HomeBuddy Services website running entirely on IONOS with:
- ✅ Professional frontend with admin authentication
- ✅ Full booking system with dynamic pricing
- ✅ MySQL database for all data storage
- ✅ Email notifications via SendGrid
- ✅ Complete admin dashboard for management
- ✅ All functionality identical to original requirements