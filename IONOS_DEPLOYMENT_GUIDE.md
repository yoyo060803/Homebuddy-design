# HomeBuddy Services - IONOS Deployment Guide

## 🏢 IONOS Hosting Options

IONOS offers different hosting types. Let's identify yours:

### 1. **IONOS Shared Hosting** (Most Common)
- Supports: HTML, CSS, JavaScript, PHP
- Limited: Node.js, Python support varies
- Best for: Frontend + PHP backend alternative

### 2. **IONOS VPS/Cloud Server**
- Supports: Full control, all technologies
- Best for: Complete React + FastAPI deployment

### 3. **IONOS WordPress Hosting**
- Supports: WordPress, PHP, basic HTML
- Best for: Frontend only + external backend

## 🎯 Deployment Strategy by IONOS Plan Type

---

## 📋 **METHOD 1: IONOS Shared Hosting (Most Common)**

### ✅ What Works on IONOS Shared Hosting:
- ✅ React frontend (built/static files)
- ✅ HTML, CSS, JavaScript
- ✅ PHP (if needed for contact forms)
- ❌ Node.js backend (usually not supported)
- ❌ Python FastAPI (usually not supported)

### 🚀 **Step-by-Step for IONOS Shared Hosting:**

#### **Step 1: Deploy Frontend to IONOS**
1. **Access IONOS Control Panel** (ionos.com → login)
2. **Go to File Manager** or use FTP
3. **Navigate to your domain folder** (usually `/html/` or `/public_html/`)
4. **Upload contents** of `/app/deployment-package/frontend-dist/`
5. **Set permissions** if needed (755 for folders, 644 for files)

#### **Step 2: Backend Solution Options**

**Option A: Use External Backend (Recommended)**
- Deploy FastAPI backend to **Railway/Render** (free)
- Keep IONOS for frontend only
- Update `REACT_APP_BACKEND_URL` to point to external backend

**Option B: PHP Contact Form Alternative**
- Create simple PHP forms for contact/booking
- Store submissions in IONOS MySQL database
- Skip advanced booking features initially

#### **Step 3: Database Setup**
- **Use IONOS MySQL** (included with hosting)
- Or **MongoDB Atlas** (cloud, free tier)
- Update connection strings accordingly

### 📁 **Files to Upload to IONOS:**
```
your-domain.com/
├── index.html
├── static/
│   ├── css/
│   ├── js/
│   └── media/
├── favicon.ico
├── logo192.png
├── logo512.png
└── manifest.json
```

### ⚙️ **IONOS Configuration:**

#### **Create .htaccess file:**
```apache
# React Router Support
RewriteEngine On
RewriteBase /

# Handle Angular and React Routes
RewriteRule ^(?!api|assets|static|uploads|admin|wp-content|wp-admin|xmlrpc.php|wp-login.php).*$ /index.html [L,QSA]

# Cache static assets
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
    ExpiresByType image/png "access plus 1 year"
    ExpiresByType image/jpg "access plus 1 year"
    ExpiresByType image/jpeg "access plus 1 year"
</IfModule>

# Gzip compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>
```

---

## 🖥️ **METHOD 2: IONOS VPS/Cloud Server**

### ✅ **Full Stack Deployment (Complete Solution)**

#### **Step 1: Server Setup**
```bash
# Connect via SSH
ssh root@your-server-ip

# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install Python
sudo apt install python3 python3-pip -y

# Install Nginx
sudo apt install nginx -y

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
```

#### **Step 2: Upload and Configure**
```bash
# Create project directory
sudo mkdir -p /var/www/homebuddy
cd /var/www/homebuddy

# Upload your files (use SCP or FTP)
# Frontend goes to: /var/www/homebuddy/frontend
# Backend goes to: /var/www/homebuddy/backend

# Install backend dependencies
cd backend
pip3 install -r requirements.txt

# Install PM2 for process management
sudo npm install -g pm2
```

#### **Step 3: Configure Nginx**
Create `/etc/nginx/sites-available/homebuddy`:
```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    # Frontend
    location / {
        root /var/www/homebuddy/frontend;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://127.0.0.1:8001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

#### **Step 4: Start Services**
```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/homebuddy /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Start backend with PM2
cd /var/www/homebuddy/backend
pm2 start "uvicorn server:app --host 0.0.0.0 --port 8001" --name homebuddy-backend
pm2 startup
pm2 save
```

---

## 🔧 **METHOD 3: Hybrid Approach (Recommended for Most Users)**

### **Frontend on IONOS + Backend on External Service**

#### **Step 1: Upload Frontend to IONOS**
- Upload built React app to IONOS shared hosting
- Add `.htaccess` for routing support

#### **Step 2: Deploy Backend to Railway/Render**
```bash
# Deploy backend to Railway (free)
railway login
railway new
railway up
```

#### **Step 3: Connect Services**
Update frontend environment:
```env
REACT_APP_BACKEND_URL=https://homebuddy-backend.railway.app
```

---

## 📊 **Database Options for IONOS**

### **Option 1: IONOS MySQL Database**
- Included with hosting plans
- Access via phpMyAdmin
- Need to adapt backend for MySQL instead of MongoDB

### **Option 2: MongoDB Atlas (Recommended)**
- Free cloud database
- No IONOS configuration needed
- Works with existing backend code

### **Option 3: IONOS VPS MongoDB**
- Self-managed on VPS
- Full control but requires maintenance

---

## 🚀 **Quick Start for IONOS Shared Hosting**

### **Immediate Steps:**
1. **Login to IONOS Control Panel**
2. **Access File Manager**
3. **Upload frontend-dist contents to your domain folder**
4. **Create .htaccess file** (copy from above)
5. **Deploy backend to Railway** (free external service)
6. **Update frontend API URL**

### **Result:**
✅ Your HomeBuddy Services website live on IONOS
✅ Professional appearance maintained
✅ All functionality working
✅ SSL certificate (IONOS provides)

---

## 📞 **IONOS-Specific Tips**

### **File Manager Access:**
1. Login to IONOS → My Contracts → Webspace
2. Administration → File Manager
3. Navigate to your domain folder

### **FTP Credentials:**
- Found in IONOS control panel
- Use FileZilla or similar FTP client
- Upload to `/html/` or `/public_html/`

### **SSL Certificate:**
- Usually included and automatic
- Check in IONOS SSL settings

### **Email Setup:**
- Create support@yourdomain.com in IONOS
- Update backend email configuration

---

## ⚡ **Need Help with Your Specific IONOS Plan?**

Tell me:
1. **What IONOS package do you have?** (Starter, Plus, Pro, VPS)
2. **Do you have SSH access?** (for VPS plans)
3. **What's your domain name?** (for testing)

I'll provide exact steps for your specific IONOS setup!

## 🎯 **Recommended Approach:**
**IONOS Shared Hosting + Railway Backend** = Best of both worlds
- Your domain on IONOS (professional)
- Backend on Railway (free, powerful)
- Database on MongoDB Atlas (free, reliable)