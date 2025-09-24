# HomeBuddy Services - Deployment Package

## 📁 Contents:
- `frontend-dist/` - Built React application (ready to upload)
- `backend/` - FastAPI Python server
- `netlify.toml` - Netlify configuration
- `vercel.json` - Vercel configuration  
- `Dockerfile.backend` - Docker configuration for backend

## 🚀 Quick Deploy Options:

### Option 1: Netlify + Railway (Easiest)
1. **Frontend**: Drag `frontend-dist` folder to Netlify
2. **Backend**: Connect Railway to your GitHub repo with backend folder
3. **Database**: Create MongoDB Atlas cluster

### Option 2: Vercel + Heroku
1. **Frontend**: Deploy `frontend-dist` to Vercel
2. **Backend**: Deploy backend to Heroku
3. **Database**: Use MongoDB Atlas

### Option 3: Traditional Hosting
1. **Frontend**: Upload `frontend-dist` contents to public_html
2. **Backend**: Upload to subdomain or separate hosting
3. **Database**: MongoDB Atlas or local installation

## ⚙️ Configuration:
1. Update `.env.production` files with your actual URLs
2. Set up MongoDB database
3. Configure domain names
4. Enable SSL certificates

## 📞 Need Help?
Check the main DEPLOYMENT_GUIDE.md for detailed instructions.
