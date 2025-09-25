# IONOS Deployment Instructions for HomeBuddy Services

## 📁 Folder Structure

```
ionos-deployment/
├── ionos-upload/          # Frontend files to upload to IONOS SFTP
├── backend-deployment/    # Backend files for separate hosting
└── IONOS_DEPLOYMENT_README.md
```

## 🌐 Frontend Deployment (IONOS SFTP)

### Files to Upload: `ionos-upload/` folder contents

**What's included in ionos-upload:**
- `index.html` - Main HTML file
- `static/` folder - Contains all CSS, JS, and asset files
- `favicon.ico` - Website icon
- `manifest.json` - PWA manifest
- All other production-ready frontend files

### Upload Instructions:

1. **Create SFTP Account in IONOS:**
   - Login to IONOS Control Panel
   - Go to Hosting → Your domain
   - Create SFTP account (choose "SFTP Only" not "SFTP+SSH")

2. **Upload Files:**
   - Use FileZilla or similar SFTP client
   - Upload ALL contents of `ionos-upload/` folder to your domain's root directory
   - Ensure `index.html` is in the root of your hosting space

3. **Important Notes:**
   - Your frontend will be accessible at your IONOS domain
   - Make sure to update `REACT_APP_BACKEND_URL` in your environment before building if needed

## 🔧 Backend Deployment (Separate Hosting Required)

### Files in `backend-deployment/` folder:

**Core Files:**
- `server.py` - FastAPI application
- `emails.py` - Email notification system
- `requirements.txt` - Python dependencies
- `.env` - Environment variables (configure for production)

### Backend Hosting Options:

Since IONOS SFTP only supports static files, you'll need separate hosting for the backend:

#### Option 1: Railway (Recommended)
```bash
# In backend-deployment folder
railway login
railway init
railway up
```

#### Option 2: Heroku
```bash
# In backend-deployment folder
git init
heroku create your-app-name
git add .
git commit -m "Initial deployment"
git push heroku main
```

#### Option 3: DigitalOcean App Platform
- Zip the `backend-deployment` folder
- Upload to DigitalOcean App Platform
- Configure environment variables

### Environment Variables for Production:

Update `.env` in `backend-deployment/` with your IONOS MySQL details:
```
MYSQL_HOST=your_ionos_mysql_host.ionos.com
MYSQL_PORT=3306
MYSQL_USER=your_mysql_username  
MYSQL_PASSWORD=your_mysql_password
MYSQL_DATABASE=homebuddy_services
SENDGRID_API_KEY=your_sendgrid_api_key
SENDGRID_FROM_EMAIL=no.reply@myhomebuddy.ca
```

### After Backend Deployment:

1. Note your backend URL (e.g., `https://api.yourdomain.com`)
2. Update frontend environment variable `REACT_APP_BACKEND_URL`
3. Rebuild frontend and re-upload to IONOS

## 🔄 Complete Deployment Flow:

1. **Deploy Backend First:**
   - Choose hosting platform (Railway/Heroku/etc.)
   - Deploy `backend-deployment/` folder
   - Configure environment variables
   - Note the backend URL

2. **Update Frontend:**
   - Update `REACT_APP_BACKEND_URL` with your backend URL
   - Rebuild: `yarn build`
   - Update `ionos-upload/` folder with new build

3. **Deploy Frontend:**
   - Upload `ionos-upload/` contents to IONOS via SFTP
   - Verify website is accessible

## 📞 Support:

If you need help with any step, please refer to:
- IONOS documentation for SFTP setup
- Railway/Heroku documentation for backend deployment
- Contact support if you encounter issues

## 🔐 Admin Access Information:

**Admin Dashboard URL:** `https://yourdomain.com/admin`

**Admin Credentials:**
- **Username:** AGHA11 (case sensitive)
- **Password:** tPTT05b4ne*}=re^*3Rb

**Email Configuration:**
- Customer confirmations sent from: no.reply@myhomebuddy.ca
- Admin notifications sent to: arnav@myhomebuddy.ca
- Contact email: support@myhomebuddy.ca

## 🚀 Post-Deployment Checklist:

- [ ] Frontend loads correctly at your IONOS domain
- [ ] Backend API is accessible and responding  
- [ ] Admin login works with provided credentials
- [ ] Booking system works end-to-end
- [ ] Email notifications are being sent to correct addresses
- [ ] All features tested in production environment