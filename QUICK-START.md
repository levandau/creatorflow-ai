# 🚀 CreatorFlow AI - Quick Start Guide

## ✅ **Đã Hoàn Thành**
- ✅ Frontend build thành công
- ✅ Backend structure ready
- ✅ Vercel configuration ready
- ✅ All files prepared

## 🎯 **Next Steps (5 Bước Đơn Giản)**

### **Step 1: Tạo GitHub Repository**
1. **Go to** [github.com](https://github.com)
2. **Click** "New repository"
3. **Name**: `creatorflow-ai`
4. **Public** repository
5. **Click** "Create repository"

### **Step 2: Push Code to GitHub**
```bash
# Trong terminal của bạn
git init
git add .
git commit -m "Initial commit: CreatorFlow AI app"
git remote add origin https://github.com/YOUR_USERNAME/creatorflow-ai.git
git push -u origin main
```

### **Step 3: Tạo Vercel Account**
1. **Go to** [vercel.com](https://vercel.com)
2. **Sign up** with GitHub
3. **Authorize** Vercel access

### **Step 4: Deploy to Vercel**
1. **Click** "New Project"
2. **Select** your `creatorflow-ai` repository
3. **Click** "Import"
4. **Click** "Deploy"

### **Step 5: Set Environment Variables**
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

## 🗄️ **Setup MongoDB Atlas (Free)**

1. **Go to** [cloud.mongodb.com](https://cloud.mongodb.com)
2. **Create** free account
3. **Create** free cluster
4. **Get** connection string
5. **Add** to Vercel environment variables

## 🔑 **Get Gemini API Key**

1. **Go to** [ai.google.dev](https://ai.google.dev)
2. **Create** free account
3. **Get** API key
4. **Add** to Vercel environment variables

## 🎉 **Success!**

Your app will be live at:
- **Frontend**: `https://creatorflow-ai.vercel.app`
- **API**: `https://creatorflow-ai.vercel.app/api`

## 🆘 **Need Help?**

- **Detailed guide**: `deploy/vercel-step-by-step.md`
- **Troubleshooting**: Check Vercel build logs
- **Test API**: `https://creatorflow-ai.vercel.app/api/health`

## 📱 **Test Your App**

1. **Visit** your live URL
2. **Register** a new user
3. **Login** with your account
4. **Test** AI tools (video ideas, scripts, titles)
5. **Check** mobile responsiveness

## 🚀 **Ready to Deploy?**

All files are ready! Just follow the 5 steps above and your app will be live in minutes!
