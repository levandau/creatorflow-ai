# 🚀 Vercel Auto-Deploy Setup Guide

## 🎯 **Auto-Deploy Workflow**
```
GitHub Push → Vercel Auto-Deploy → Live App
```

## 🔧 **Step 1: Setup GitHub Repository**

### **1.1 Create Repository**
1. **Go to** [github.com](https://github.com)
2. **Click** "New repository"
3. **Name**: `creatorflow-ai`
4. **Public** repository
5. **Don't** initialize with README
6. **Click** "Create repository"

### **1.2 Push Code**
```bash
# In your terminal
git init
git add .
git commit -m "Initial commit: CreatorFlow AI app"
git remote add origin https://github.com/YOUR_USERNAME/creatorflow-ai.git
git push -u origin main
```

## 🚀 **Step 2: Connect Vercel to GitHub**

### **2.1 Create Vercel Account**
1. **Go to** [vercel.com](https://vercel.com)
2. **Click** "Sign up"
3. **Choose** "Continue with GitHub"
4. **Authorize** Vercel to access your repositories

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
3. **Add** these variables:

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

## 🚀 **Step 4: Deploy**

### **4.1 First Deploy**
1. **Click** "Deploy"
2. **Wait** for build to complete
3. **Get** your live URL

### **4.2 Auto-Deploy Setup**
- ✅ **Already configured** in `vercel.json`
- ✅ **Every push** to main branch will auto-deploy
- ✅ **Preview deployments** for pull requests

## 🔄 **Auto-Deploy Workflow**

### **How It Works**
1. **You push code** to GitHub
2. **Vercel detects** the push
3. **Vercel builds** your app automatically
4. **Vercel deploys** to production
5. **Your app is live** in minutes

### **Deployment Types**
- **Production**: Push to `main` branch
- **Preview**: Push to other branches or create PR
- **Manual**: Click "Deploy" in Vercel dashboard

## 🎯 **Testing Auto-Deploy**

### **Test 1: Make a Change**
1. **Edit** a file (e.g., change text in a component)
2. **Commit** and push:
   ```bash
   git add .
   git commit -m "Test auto-deploy"
   git push
   ```
3. **Check** Vercel dashboard for new deployment
4. **Visit** your live URL to see changes

### **Test 2: Add New Feature**
1. **Add** a new component
2. **Commit** and push
3. **Verify** auto-deploy works

## 📊 **Monitoring Deployments**

### **Vercel Dashboard**
- **Deployments** tab shows all deployments
- **Build logs** for debugging
- **Performance** metrics
- **Error** tracking

### **GitHub Integration**
- **Deployment status** in GitHub
- **Preview URLs** in pull requests
- **Automatic** deployment comments

## 🆘 **Troubleshooting**

### **Common Issues**
1. **Build fails**: Check build logs in Vercel
2. **Environment variables**: Verify all are set
3. **Dependencies**: Check package.json
4. **API errors**: Check backend logs

### **Debug Steps**
1. **Check** Vercel build logs
2. **Verify** environment variables
3. **Test** locally first
4. **Check** GitHub repository

## 🎉 **Success!**

Your app now has:
- ✅ **Auto-deploy** on every push
- ✅ **Preview deployments** for PRs
- ✅ **HTTPS** automatically
- ✅ **CDN** for fast loading
- ✅ **Monitoring** and analytics

## 📱 **Your Live App**
- **Production**: `https://creatorflow-ai.vercel.app`
- **API**: `https://creatorflow-ai.vercel.app/api`
- **Health Check**: `https://creatorflow-ai.vercel.app/api/health`
