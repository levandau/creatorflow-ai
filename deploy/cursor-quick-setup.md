# 🚀 Cursor Quick Setup Guide

## 🎯 **Tất Cả Từ Giao Diện Cursor**

### **Step 1: Git Setup (2 phút)**
1. **Click** Git icon ở sidebar (`Ctrl + Shift + G`)
2. **Click** "Initialize Repository" (nếu cần)
3. **Click** `+` bên cạnh "Changes" để stage all files
4. **Type** commit message: `Initial commit: CreatorFlow AI app`
5. **Press** `Ctrl + Enter` để commit

### **Step 2: GitHub Push (1 phút)**
1. **Press** `Ctrl + Shift + P`
2. **Type**: `Git: Publish to GitHub`
3. **Select**: "Publish to GitHub public repository"
4. **Enter** name: `creatorflow-ai`
5. **Click** "Publish"

### **Step 3: Vercel Extension (2 phút)**
1. **Press** `Ctrl + Shift + X` (Extensions)
2. **Search**: "Vercel"
3. **Install** Vercel extension
4. **Restart** Cursor

### **Step 4: Vercel Deploy (2 phút)**
1. **Press** `Ctrl + Shift + P`
2. **Type**: `Vercel: Login`
3. **Login** với GitHub account
4. **Press** `Ctrl + Shift + P`
5. **Type**: `Vercel: Deploy`
6. **Click** "Deploy"

### **Step 5: Environment Variables (3 phút)**
1. **Go to** [vercel.com](https://vercel.com)
2. **Select** your project
3. **Settings** → **Environment Variables**
4. **Add** variables (xem bên dưới)

## 🔑 **Environment Variables**

```bash
MONGODB_ATLAS_URI=mongodb+srv://username:password@cluster.mongodb.net/creatorflow
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=production
FRONTEND_URL=https://creatorflow-ai.vercel.app
```

## 🗄️ **MongoDB Atlas Setup (5 phút)**

1. **Go to** [cloud.mongodb.com](https://cloud.mongodb.com)
2. **Create** free account
3. **Create** free cluster
4. **Get** connection string
5. **Add** to Vercel environment variables

## 🔑 **Gemini API Key (2 phút)**

1. **Go to** [ai.google.dev](https://ai.google.dev)
2. **Create** free account
3. **Get** API key
4. **Add** to Vercel environment variables

## 🎉 **Total Time: ~17 phút**

- **Git setup**: 2 phút
- **GitHub push**: 1 phút
- **Vercel extension**: 2 phút
- **Vercel deploy**: 2 phút
- **Environment variables**: 3 phút
- **MongoDB setup**: 5 phút
- **API key**: 2 phút

## 🚀 **Your App Will Be Live At:**

- **Frontend**: `https://creatorflow-ai.vercel.app`
- **API**: `https://creatorflow-ai.vercel.app/api`
- **Health Check**: `https://creatorflow-ai.vercel.app/api/health`

## 🔄 **Auto-Deploy**

Sau khi setup xong:
- **Mỗi lần push code** từ Cursor → App tự động deploy
- **Không cần** làm gì thêm
- **Chỉ cần** commit và push!

## 🆘 **Troubleshooting**

### **Git Issues**
- **Git not found**: Install Git from git-scm.com
- **Authentication**: Use GitHub token

### **Vercel Issues**
- **Build fails**: Check environment variables
- **Extension not working**: Restart Cursor

### **Deployment Issues**
- **Check** Vercel build logs
- **Verify** all environment variables are set
- **Test** locally first
