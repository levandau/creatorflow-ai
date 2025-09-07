# 🚀 CreatorFlow AI - Complete Setup Guide

## 🎯 **Tôi Sẽ Giúp Bạn Setup Auto-Deploy**

Mặc dù tôi không thể trực tiếp kết nối với Vercel, tôi sẽ hướng dẫn bạn từng bước để setup auto-deploy hoàn toàn tự động!

## 📋 **Checklist Hoàn Thành**
- ✅ **Frontend** built successfully
- ✅ **Backend** structure ready
- ✅ **Vercel config** ready
- ✅ **All files** prepared
- ⚠️ **Git** needs to be installed
- ⚠️ **GitHub** repository needs to be created
- ⚠️ **Vercel** account needs to be created

## 🔧 **Step 1: Cài Đặt Git (5 phút)**

### **Download Git**
1. **Go to** [git-scm.com](https://git-scm.com/download/win)
2. **Download** Git for Windows
3. **Install** with default settings
4. **Restart** PowerShell

### **Verify Installation**
```bash
git --version
```

## 🚀 **Step 2: Setup GitHub Repository (3 phút)**

### **Create Repository**
1. **Go to** [github.com](https://github.com)
2. **Click** "New repository"
3. **Name**: `creatorflow-ai`
4. **Public** repository
5. **Don't** initialize with README
6. **Click** "Create repository"

### **Push Code**
```bash
# Initialize Git
git init

# Configure Git (first time only)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Add all files
git add .

# Commit
git commit -m "Initial commit: CreatorFlow AI app"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/creatorflow-ai.git

# Push to GitHub
git push -u origin main
```

## 🚀 **Step 3: Setup Vercel Auto-Deploy (5 phút)**

### **Create Vercel Account**
1. **Go to** [vercel.com](https://vercel.com)
2. **Sign up** with GitHub
3. **Authorize** Vercel access

### **Import Project**
1. **Click** "New Project"
2. **Select** your `creatorflow-ai` repository
3. **Click** "Import"

### **Configure Project**
- **Framework Preset**: Other
- **Root Directory**: `./`
- **Build Command**: `npm run vercel-build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

## 🔑 **Step 4: Set Environment Variables (3 phút)**

### **In Vercel Dashboard**
1. **Go to** Project Settings
2. **Click** "Environment Variables"
3. **Add** these variables:

```bash
MONGODB_ATLAS_URI=mongodb+srv://username:password@cluster.mongodb.net/creatorflow
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=production
FRONTEND_URL=https://creatorflow-ai.vercel.app
```

## 🗄️ **Step 5: Setup MongoDB Atlas (5 phút)**

1. **Go to** [cloud.mongodb.com](https://cloud.mongodb.com)
2. **Create** free account
3. **Create** free cluster
4. **Get** connection string
5. **Add** to Vercel environment variables

## 🔑 **Step 6: Get Gemini API Key (2 phút)**

1. **Go to** [ai.google.dev](https://ai.google.dev)
2. **Create** free account
3. **Get** API key
4. **Add** to Vercel environment variables

## 🚀 **Step 7: Deploy (2 phút)**

1. **Click** "Deploy" in Vercel
2. **Wait** for build to complete
3. **Get** your live URL

## 🎉 **Auto-Deploy is Now Active!**

### **How It Works**
```
You Push Code → GitHub → Vercel → Auto-Deploy → Live App
```

### **Test Auto-Deploy**
1. **Make a change** to any file
2. **Commit and push**:
   ```bash
   git add .
   git commit -m "Test auto-deploy"
   git push
   ```
3. **Check** Vercel dashboard for new deployment
4. **Visit** your live URL to see changes

## 📱 **Your Live App**
- **Frontend**: `https://creatorflow-ai.vercel.app`
- **API**: `https://creatorflow-ai.vercel.app/api`
- **Health Check**: `https://creatorflow-ai.vercel.app/api/health`

## 🆘 **Need Help?**

### **Common Issues**
1. **Git not found**: Install Git from git-scm.com
2. **Build fails**: Check environment variables
3. **API not working**: Check MongoDB connection
4. **CORS errors**: Check CORS configuration

### **Debug Steps**
1. **Check** Vercel build logs
2. **Check** GitHub repository
3. **Test** locally first
4. **Check** environment variables

## 🎯 **Total Time: ~25 phút**

- **Git installation**: 5 phút
- **GitHub setup**: 3 phút
- **Vercel setup**: 5 phút
- **Environment variables**: 3 phút
- **MongoDB setup**: 5 phút
- **API key**: 2 phút
- **Deploy**: 2 phút

## 🚀 **Ready to Start?**

All files are ready! Just follow the steps above and you'll have auto-deploy working in no time!

**Your app will automatically deploy every time you push code to GitHub!** 🎉
