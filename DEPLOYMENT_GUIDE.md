# HomeBuddy Services - Deployment Guide

## 📁 Project Structure
```
HomeBuddy-Services/
├── frontend/          # React application
├── backend/           # FastAPI Python server
├── deployment/        # Deployment configurations
└── docs/             # Documentation
```

## 🌐 Deployment Methods

### Method 1: Static Frontend + Serverless Backend (Easiest)

#### Frontend Deployment (Netlify/Vercel):
1. **Build the React App:**
   ```bash
   cd frontend
   yarn build
   ```

2. **Deploy to Netlify:**
   - Drag and drop the `build` folder to Netlify
   - Or connect your GitHub repo for automatic deployments

3. **Environment Variables:**
   ```
   REACT_APP_BACKEND_URL=https://your-backend-api.herokuapp.com
   ```

#### Backend Deployment (Heroku/Railway):
1. **Prepare backend files**
2. **Deploy FastAPI to Heroku:**
   ```bash
   cd backend
   git init
   heroku create homebuddy-services-api
   git add .
   git commit -m "Initial deployment"
   git push heroku main
   ```

3. **Set Environment Variables:**
   ```
   MONGO_URL=your_mongodb_connection_string
   DB_NAME=homebuddy_services
   SENDGRID_API_KEY=your_sendgrid_key_optional
   ```

### Method 2: VPS/Cloud Server (Full Control)

#### Using DigitalOcean Droplet:
1. **Create Ubuntu server**
2. **Install dependencies:**
   ```bash
   sudo apt update
   sudo apt install nginx nodejs npm python3-pip mongodb
   ```

3. **Deploy files and configure**
4. **Set up SSL certificate**

### Method 3: Traditional Web Hosting

#### For cPanel/Shared Hosting:
1. **Upload built frontend to public_html/**
2. **Upload backend to separate folder**
3. **Configure .htaccess for routing**
4. **Set up MongoDB Atlas for database**

## 🔧 Configuration Files Needed

### Frontend (.env):
```
REACT_APP_BACKEND_URL=https://your-domain.com/api
```

### Backend (.env):
```
MONGO_URL=mongodb://localhost:27017/homebuddy
DB_NAME=homebuddy_services
SENDGRID_API_KEY=optional_for_emails
```

## 📊 Database Setup

### Option 1: MongoDB Atlas (Cloud - Recommended)
1. Create account at mongodb.com/atlas
2. Create cluster
3. Get connection string
4. Update MONGO_URL in backend

### Option 2: Local MongoDB
1. Install MongoDB on your server
2. Configure security
3. Create database and collections

## 🚀 Quick Deploy Commands

### Build Frontend:
```bash
cd frontend
yarn install
yarn build
```

### Prepare Backend:
```bash
cd backend
pip install -r requirements.txt
```

## 📋 Pre-Deployment Checklist

- [ ] Frontend builds successfully
- [ ] Backend API endpoints work
- [ ] Database connection configured
- [ ] Environment variables set
- [ ] Email service configured (optional)
- [ ] Domain name configured
- [ ] SSL certificate installed

## 🔧 Production Optimizations

### Frontend:
- Minified and optimized build
- CDN for static assets
- Gzip compression enabled

### Backend:
- Production ASGI server (Gunicorn + Uvicorn)
- Rate limiting
- CORS configured properly
- Error logging

### Database:
- Indexes for performance
- Backup strategy
- Connection pooling

## 📞 Support

If you need help with deployment:
1. Check your hosting provider's documentation
2. Use their support chat/tickets
3. Consider hiring a developer for complex setups

## 🔗 Useful Links

- **Netlify**: https://netlify.com (Frontend hosting)
- **Vercel**: https://vercel.com (Frontend hosting)
- **Heroku**: https://heroku.com (Backend hosting)
- **Railway**: https://railway.app (Full-stack hosting)
- **MongoDB Atlas**: https://mongodb.com/atlas (Database hosting)
- **DigitalOcean**: https://digitalocean.com (VPS hosting)

## ⚠️ Important Notes

1. **Update API URLs**: Make sure REACT_APP_BACKEND_URL points to your live backend
2. **Database**: Use MongoDB Atlas for cloud database or install locally
3. **Email Service**: Configure SendGrid if you want booking confirmation emails
4. **Domain**: Point your domain to your hosting provider
5. **SSL**: Ensure HTTPS is enabled for security

## 🎯 Recommended Quick Start

For fastest deployment:
1. **Frontend**: Deploy to Netlify (drag & drop build folder)
2. **Backend**: Deploy to Railway or Render
3. **Database**: Use MongoDB Atlas free tier
4. **Domain**: Point to Netlify

This gives you a fully functional website in under 30 minutes!