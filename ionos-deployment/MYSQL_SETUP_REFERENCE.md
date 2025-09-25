# 🗄️ **MySQL Database Setup for HomeBuddy Services**

## **Quick Setup Steps**

### **1. Create IONOS MySQL Database**
```
Database Name: homebuddy_services
Username: [your choice]
Password: [strong password]
Host: [provided by IONOS - e.g., db12345.mysql.ionos.com]
Port: 3306 (default)
```

### **2. Update Backend Configuration**
**Edit `/backend-deployment/.env`:**
```
MYSQL_HOST=your_ionos_mysql_host.ionos.com
MYSQL_PORT=3306
MYSQL_USER=your_chosen_username
MYSQL_PASSWORD=your_chosen_password
MYSQL_DATABASE=homebuddy_services
```

### **3. Tables Created Automatically**
**No manual SQL required!** The backend creates these tables on startup:

#### **`bookings` Table**
```sql
CREATE TABLE bookings (
    booking_id VARCHAR(36) PRIMARY KEY,
    service VARCHAR(255) NOT NULL,
    customer_name VARCHAR(255) NOT NULL,
    customer_email VARCHAR(255) NOT NULL,
    customer_phone VARCHAR(50) NOT NULL,
    service_address TEXT NOT NULL,
    service_date DATE NOT NULL,
    service_time VARCHAR(20) NOT NULL,
    selected_areas JSON,
    selected_sizes JSON,
    duration DECIMAL(4,2) DEFAULT 1.0,
    estimated_cost DECIMAL(10,2) NOT NULL,
    notes TEXT,
    status VARCHAR(50) DEFAULT 'confirmed',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

#### **`blocked_slots` Table**
```sql
CREATE TABLE blocked_slots (
    id INT AUTO_INCREMENT PRIMARY KEY,
    date DATE NOT NULL,
    slots JSON NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_date (date)
);
```

#### **`services` Table**
```sql
CREATE TABLE services (
    id INT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price VARCHAR(100),
    duration VARCHAR(100),
    min_duration DECIMAL(4,2),
    max_duration DECIMAL(4,2),
    base_price DECIMAL(10,2),
    areas JSON,
    features JSON,
    category VARCHAR(100),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

#### **`status_checks` Table**
```sql
CREATE TABLE status_checks (
    id VARCHAR(36) PRIMARY KEY,
    client_name VARCHAR(255) NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

## **Package Requirements for VPS**

### **Python Packages** (`requirements.txt`)
```
fastapi==0.110.1      # Web framework (2.1MB installed)
uvicorn==0.25.0       # ASGI server (1.8MB installed)
aiomysql==0.2.0       # MySQL async driver (855KB installed)
pydantic==2.11.7      # Data validation (3.2MB installed)
sendgrid==6.12.5      # Email service (1.4MB installed)
python-dotenv==1.1.1  # Environment variables (28KB installed)
python-multipart==0.0.20  # Form handling (45KB installed)

Total: ~9.4MB installed size
```

### **System Requirements**
```
Python: 3.8+ (required for FastAPI)
MySQL: 5.7+ or 8.0+ (IONOS provides)
RAM: 512MB minimum (for small traffic)
Storage: 50MB for application + database growth
Network: HTTP/HTTPS access, MySQL port 3306
```

## **Upload Instructions**

### **Backend Files to Upload**
```
📁 backend-deployment/
├── server.py (25.6KB) - Main FastAPI application
├── emails.py (8.4KB) - SendGrid email system
├── requirements.txt (167 bytes) - Package dependencies
└── .env (468 bytes) - Configuration with SendGrid key
```

### **VPS Setup Commands**
```bash
# 1. Upload files via SFTP to /home/user/homebuddy-backend/

# 2. SSH into VPS
ssh user@your-vps-ip

# 3. Navigate to application directory
cd /home/user/homebuddy-backend/

# 4. Install Python dependencies
pip3 install -r requirements.txt

# 5. Test configuration
python3 -c "from dotenv import load_dotenv; load_dotenv(); import os; print('MySQL Host:', os.environ.get('MYSQL_HOST'))"

# 6. Start application
uvicorn server:app --host 0.0.0.0 --port 8000

# 7. For production (background process)
nohup uvicorn server:app --host 0.0.0.0 --port 8000 > app.log 2>&1 &
```

### **Test Database Connection**
```bash
# Test MySQL connectivity
python3 -c "
import asyncio
import aiomysql
import os
from dotenv import load_dotenv

load_dotenv()

async def test_connection():
    try:
        conn = await aiomysql.connect(
            host=os.environ['MYSQL_HOST'],
            port=int(os.environ['MYSQL_PORT']),
            user=os.environ['MYSQL_USER'],
            password=os.environ['MYSQL_PASSWORD'],
            db=os.environ['MYSQL_DATABASE']
        )
        print('✅ MySQL connection successful!')
        conn.close()
    except Exception as e:
        print(f'❌ MySQL connection failed: {e}')

asyncio.run(test_connection())
"
```

## **Verification Steps**

### **1. Backend Health Check**
```bash
curl http://localhost:8000/api/
# Expected: {"message": "Hello World"}
```

### **2. Database Tables Check**
**Login to IONOS MySQL via phpMyAdmin or MySQL client:**
```sql
USE homebuddy_services;
SHOW TABLES;
-- Should show: bookings, blocked_slots, services, status_checks
```

### **3. API Endpoints Test**
```bash
# Test booking endpoint
curl -X POST http://localhost:8000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "service": "House Cleaning",
    "customer_name": "Test User",
    "customer_email": "test@example.com",
    "customer_phone": "123-456-7890",
    "service_address": "123 Test St",
    "service_date": "2025-09-30",
    "service_time": "10:00 AM",
    "duration": 1.0,
    "estimated_cost": 60
  }'
```

### **4. Admin Endpoints Test**
```bash
# Test admin block slot
curl -X POST http://localhost:8000/api/admin/block-slot \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2025-09-30",
    "time": "2:00 PM"
  }'
```

## **Troubleshooting**

### **MySQL Connection Issues**
```bash
# Check if MySQL service is accessible
telnet your_mysql_host 3306

# Verify credentials in IONOS control panel
# Ensure database user has proper permissions

# Check firewall rules (VPS)
sudo ufw status
sudo ufw allow 3306/tcp  # if needed
```

### **Application Startup Issues**
```bash
# Check Python version
python3 --version  # Should be 3.8+

# Test package imports
python3 -c "import fastapi, uvicorn, aiomysql, pydantic, sendgrid"

# Check environment variables
python3 -c "from dotenv import load_dotenv; load_dotenv(); import os; print([k for k in os.environ.keys() if k.startswith('MYSQL')])"
```

### **Email Issues**
```bash
# Test SendGrid API key
python3 -c "
from sendgrid import SendGridAPIClient
import os
from dotenv import load_dotenv

load_dotenv()
sg = SendGridAPIClient(api_key=os.environ['SENDGRID_API_KEY'])
print('✅ SendGrid API key valid')
"
```

**Your MySQL database will be ready for the HomeBuddy Services application with this setup!**