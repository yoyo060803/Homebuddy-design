#!/bin/bash

echo "🚀 HomeBuddy Services Deployment Script"
echo "======================================="

# Create deployment directory
mkdir -p deployment-package

# Build frontend
echo "📦 Building frontend..."
cd frontend
yarn install
yarn build
cd ..

# Copy built frontend
echo "📋 Copying frontend build..."
cp -r frontend/build deployment-package/frontend-dist

# Copy backend files
echo "📋 Copying backend files..."
cp -r backend deployment-package/backend

# Copy deployment configs
cp deployment/* deployment-package/ 2>/dev/null || true

# Create production environment files
echo "⚙️  Creating production environment files..."

# Frontend environment
cat > deployment-package/frontend-dist/.env.production << EOF
REACT_APP_BACKEND_URL=https://your-backend-domain.com
EOF

# Backend environment template
cat > deployment-package/backend/.env.production << EOF
MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/homebuddy_services
DB_NAME=homebuddy_services
SENDGRID_API_KEY=your_sendgrid_key_optional
EOF

# Create README for deployment
cat > deployment-package/README.md << EOF
# HomeBuddy Services - Deployment Package

## 📁 Contents:
- \`frontend-dist/\` - Built React application (ready to upload)
- \`backend/\` - FastAPI Python server
- \`netlify.toml\` - Netlify configuration
- \`vercel.json\` - Vercel configuration  
- \`Dockerfile.backend\` - Docker configuration for backend

## 🚀 Quick Deploy Options:

### Option 1: Netlify + Railway (Easiest)
1. **Frontend**: Drag \`frontend-dist\` folder to Netlify
2. **Backend**: Connect Railway to your GitHub repo with backend folder
3. **Database**: Create MongoDB Atlas cluster

### Option 2: Vercel + Heroku
1. **Frontend**: Deploy \`frontend-dist\` to Vercel
2. **Backend**: Deploy backend to Heroku
3. **Database**: Use MongoDB Atlas

### Option 3: Traditional Hosting
1. **Frontend**: Upload \`frontend-dist\` contents to public_html
2. **Backend**: Upload to subdomain or separate hosting
3. **Database**: MongoDB Atlas or local installation

## ⚙️ Configuration:
1. Update \`.env.production\` files with your actual URLs
2. Set up MongoDB database
3. Configure domain names
4. Enable SSL certificates

## 📞 Need Help?
Check the main DEPLOYMENT_GUIDE.md for detailed instructions.
EOF

echo "✅ Deployment package created!"
echo "📁 Location: /app/deployment-package"
echo ""
echo "Next steps:"
echo "1. Download the deployment-package folder"
echo "2. Choose your hosting method from DEPLOYMENT_GUIDE.md"
echo "3. Upload files to your hosting provider"
echo "4. Configure environment variables"
echo "5. Set up your domain"
echo ""
echo "🎉 Your HomeBuddy Services website is ready to go live!"