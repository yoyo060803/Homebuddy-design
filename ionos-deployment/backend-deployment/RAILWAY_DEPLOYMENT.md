# Railway Deployment Guide for HomeBuddy Backend

## 📁 Files to Upload to GitHub

Upload all these files to your **PRIVATE** `homebuddy-backend` repository:

- `server.py` - FastAPI application
- `emails.py` - Email system  
- `requirements.txt` - Python dependencies
- `.env.example` - Environment variables template
- `RAILWAY_DEPLOYMENT.md` - This guide

## 🔧 Environment Variables to Set in Railway

**Go to Railway Dashboard → Your Project → Variables and add:**

### Required Variables:
```
MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/homebuddy_services
DB_NAME=homebuddy_services  
SENDGRID_API_KEY=SG.your_actual_sendgrid_key
SENDGRID_FROM_EMAIL=no.reply@myhomebuddy.ca
CORS_ORIGINS=*
```

## 🗄️ MongoDB Setup Options

### Option 1: MongoDB Atlas (Recommended)
1. Go to [mongodb.com/atlas](https://mongodb.com/atlas)
2. Create free cluster
3. Get connection string
4. Use as `MONGO_URL` value

### Option 2: Railway MongoDB Plugin  
1. Railway Dashboard → Add Service → MongoDB
2. Railway auto-generates `MONGO_URL`
3. No manual setup needed

## 📧 SendGrid Setup

1. Go to [sendgrid.com](https://sendgrid.com) → Sign up
2. Email API → API Keys → Create API Key
3. Sender Authentication → Verify `no.reply@myhomebuddy.ca`
4. Use API key as `SENDGRID_API_KEY` value

## 🚀 Deployment Steps

1. **Create Private GitHub Repo**: `homebuddy-backend`
2. **Upload Files**: All files from this folder
3. **Railway Project**: New Project → Deploy from GitHub
4. **Set Variables**: Add all environment variables above  
5. **Deploy**: Railway auto-deploys from GitHub

## 🔗 After Deployment

1. **Note Railway URL**: `https://yourapp.railway.app`
2. **Test Health**: Visit `https://yourapp.railway.app/api/`
3. **Update Frontend**: Set `REACT_APP_BACKEND_URL=https://yourapp.railway.app`
4. **Test Booking**: Make test booking to verify emails

## 🛠️ API Endpoints Available

- `GET /api/` - Health check
- `POST /api/bookings` - Create booking
- `GET /api/available-slots/{date}` - Get available times
- `POST /api/admin/block-slot` - Admin: Block time slot
- `PUT /api/admin/services` - Admin: Update service pricing
- And 5 more admin endpoints...

## 🔐 Admin Dashboard

After backend deployment, admin can access:
`https://yourdomain.com/admin`

**Credentials:**
- Username: AGHA11
- Password: tPTT05b4ne*}=re^*3Rb

## 💰 Railway Costs

- **Hobby Plan**: $5/month (500 execution hours)
- **Free Tier**: Limited resources available
- **Auto-scaling**: Based on traffic

## 🚨 Important Notes

1. **Never commit real API keys** to GitHub
2. **Set environment variables** in Railway Dashboard only  
3. **Verify SendGrid sender** before going live
4. **Test all endpoints** after deployment
5. **Monitor Railway logs** for any errors