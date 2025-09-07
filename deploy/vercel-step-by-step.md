# 🚀 Vercel Full-Stack Deployment - Step by Step

## 📋 **Prerequisites**
- ✅ GitHub account
- ✅ Vercel account (free)
- ✅ MongoDB Atlas account (free)
- ✅ Gemini API key

## 🔧 **Step 1: Setup GitHub Repository**

### **1.1 Create GitHub Repository**
1. **Go to** [github.com](https://github.com)
2. **Click** "New repository"
3. **Name**: `creatorflow-ai`
4. **Description**: "AI-powered YouTube creator tools"
5. **Public** repository
6. **Click** "Create repository"

### **1.2 Push Code to GitHub**
```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: CreatorFlow AI app"

# Add remote origin
git remote add origin https://github.com/YOUR_USERNAME/creatorflow-ai.git

# Push to GitHub
git push -u origin main
```

## 🚀 **Step 2: Setup Vercel**

### **2.1 Create Vercel Account**
1. **Go to** [vercel.com](https://vercel.com)
2. **Sign up** with GitHub
3. **Authorize** Vercel to access your repositories

### **2.2 Import Project**
1. **Click** "New Project"
2. **Select** your `creatorflow-ai` repository
3. **Click** "Import"

### **2.3 Configure Project**
- **Framework Preset**: Other
- **Root Directory**: `./`
- **Build Command**: `npm run vercel-build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

## 🔑 **Step 3: Set Environment Variables**

### **3.1 In Vercel Dashboard**
1. **Go to** Project Settings
2. **Click** "Environment Variables"
3. **Add** the following variables:

```bash
# Database
MONGODB_ATLAS_URI=mongodb+srv://username:password@cluster.mongodb.net/creatorflow

# JWT
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
JWT_EXPIRES_IN=7d

# API Keys
GEMINI_API_KEY=your_gemini_api_key_here

# Server
NODE_ENV=production
PORT=3000

# Frontend URL
FRONTEND_URL=https://creatorflow-ai.vercel.app
```

### **3.2 Get MongoDB Atlas URI**
1. **Go to** [cloud.mongodb.com](https://cloud.mongodb.com)
2. **Create** free cluster
3. **Get** connection string
4. **Replace** `<password>` with your password
5. **Add** to Vercel environment variables

## 🗄️ **Step 4: Setup MongoDB Atlas**

### **4.1 Create Database**
1. **Login** to MongoDB Atlas
2. **Create** new cluster (free tier)
3. **Create** database: `creatorflow`
4. **Create** collection: `users`

### **4.2 Configure Access**
1. **Database Access**: Create user with read/write permissions
2. **Network Access**: Allow all IPs (0.0.0.0/0) for development
3. **Get** connection string

## 🚀 **Step 5: Deploy**

### **5.1 Deploy to Vercel**
1. **Click** "Deploy" in Vercel
2. **Wait** for build to complete
3. **Get** your live URL: `https://creatorflow-ai.vercel.app`

### **5.2 Test Deployment**
1. **Visit** your live URL
2. **Test** API health: `https://creatorflow-ai.vercel.app/api/health`
3. **Test** registration
4. **Test** AI tools

## 🔧 **Step 6: Custom Domain (Optional)**

### **6.1 Add Custom Domain**
1. **Go to** Project Settings
2. **Click** "Domains"
3. **Add** your domain: `creatorflow.yourdomain.com`
4. **Configure** DNS records

### **6.2 DNS Configuration**
```
Type: CNAME
Name: creatorflow
Value: cname.vercel-dns.com
```

## ✅ **Step 7: Verification**

### **7.1 Test All Features**
- [ ] **Frontend loads** correctly
- [ ] **API health check** works
- [ ] **User registration** works
- [ ] **User login** works
- [ ] **AI tools** work (video ideas, scripts, titles)
- [ ] **Responsive design** works on mobile

### **7.2 Performance Check**
- [ ] **Page load speed** is good
- [ ] **API response time** is acceptable
- [ ] **Mobile experience** is smooth

## 🎉 **Success!**

Your CreatorFlow AI app is now live at:
- **Frontend**: `https://creatorflow-ai.vercel.app`
- **API**: `https://creatorflow-ai.vercel.app/api`
- **Database**: MongoDB Atlas (cloud)

## 🆘 **Troubleshooting**

### **Common Issues**
1. **Build fails**: Check environment variables
2. **API not working**: Check MongoDB connection
3. **CORS errors**: Check CORS configuration
4. **Authentication fails**: Check JWT secret

### **Debug Steps**
1. **Check** Vercel build logs
2. **Check** MongoDB Atlas connection
3. **Test** API endpoints individually
4. **Check** browser console for errors

## 📈 **Next Steps**

1. **Monitor** usage and performance
2. **Add** more AI tools
3. **Implement** user analytics
4. **Add** payment integration
5. **Scale** as needed
