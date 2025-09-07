# 🚀 Step-by-Step Installation Guide

## 📥 **Step 1: Cài Đặt Git (5 phút)**

### **1.1 Download Git**
1. **Mở** trình duyệt web
2. **Go to**: [git-scm.com](https://git-scm.com/download/win)
3. **Click** "Download for Windows"
4. **Chờ** file download xong

### **1.2 Install Git**
1. **Double-click** file vừa download
2. **Click** "Next" qua các bước
3. **Chọn** "Use Git from the command line and also from 3rd-party software"
4. **Click** "Next" cho đến "Install"
5. **Click** "Install"
6. **Chờ** cài đặt xong
7. **Click** "Finish"

### **1.3 Verify Installation**
1. **Mở** PowerShell (nhấn `Win + X`, chọn "Windows PowerShell")
2. **Gõ**: `git --version`
3. **Nếu hiện** version number → thành công!

## 🌐 **Step 2: Tạo GitHub Account (3 phút)**

### **2.1 Tạo Account**
1. **Go to**: [github.com](https://github.com)
2. **Click** "Sign up"
3. **Nhập** thông tin:
   - **Username**: chọn tên unique
   - **Email**: email của bạn
   - **Password**: mật khẩu mạnh
4. **Click** "Create account"
5. **Verify** email nếu cần

### **2.2 Tạo Repository**
1. **Click** "New repository" (nút xanh)
2. **Repository name**: `creatorflow-ai`
3. **Description**: "AI-powered YouTube creator tools"
4. **Public** repository ✅
5. **Don't** check "Add a README file"
6. **Click** "Create repository"

## 🚀 **Step 3: Setup Vercel (5 phút)**

### **3.1 Tạo Vercel Account**
1. **Go to**: [vercel.com](https://vercel.com)
2. **Click** "Sign up"
3. **Click** "Continue with GitHub"
4. **Authorize** Vercel access
5. **Complete** profile setup

### **3.2 Import Project**
1. **Click** "New Project"
2. **Select** your `creatorflow-ai` repository
3. **Click** "Import"
4. **Configure**:
   - **Framework Preset**: Other
   - **Root Directory**: `./`
   - **Build Command**: `npm run vercel-build`
   - **Output Directory**: `dist`
5. **Click** "Deploy"

## 🗄️ **Step 4: Setup MongoDB Atlas (5 phút)**

### **4.1 Tạo Account**
1. **Go to**: [cloud.mongodb.com](https://cloud.mongodb.com)
2. **Click** "Try Free"
3. **Sign up** với email
4. **Verify** email

### **4.2 Tạo Cluster**
1. **Click** "Build a Database"
2. **Chọn** "M0 Sandbox" (Free)
3. **Provider**: AWS
4. **Region**: chọn gần nhất
5. **Cluster Name**: `creatorflow-cluster`
6. **Click** "Create Cluster"

### **4.3 Setup Access**
1. **Create Database User**:
   - **Username**: `creatorflow-user`
   - **Password**: tạo password mạnh
   - **Click** "Create User"
2. **Network Access**:
   - **Click** "Add IP Address"
   - **Click** "Allow Access from Anywhere"
   - **Click** "Confirm"

### **4.4 Get Connection String**
1. **Click** "Connect"
2. **Click** "Connect your application"
3. **Copy** connection string
4. **Replace** `<password>` với password bạn tạo

## 🔑 **Step 5: Get Gemini API Key (3 phút)**

### **5.1 Tạo Account**
1. **Go to**: [ai.google.dev](https://ai.google.dev)
2. **Click** "Get API Key"
3. **Sign in** với Google account
4. **Click** "Create API Key"

### **5.2 Copy API Key**
1. **Copy** API key
2. **Save** vào file text tạm thời

## ⚙️ **Step 6: Set Environment Variables (3 phút)**

### **6.1 Trong Vercel Dashboard**
1. **Go to** your project
2. **Click** "Settings"
3. **Click** "Environment Variables"
4. **Add** these variables:

```bash
MONGODB_ATLAS_URI=mongodb+srv://creatorflow-user:YOUR_PASSWORD@creatorflow-cluster.xxxxx.mongodb.net/creatorflow
JWT_SECRET=your_super_secret_jwt_key_here_make_it_long_and_random_123456789
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=production
FRONTEND_URL=https://creatorflow-ai.vercel.app
```

### **6.2 Redeploy**
1. **Go to** "Deployments" tab
2. **Click** "Redeploy"
3. **Wait** for build to complete

## 🎉 **Total Time: ~24 phút**

- **Git installation**: 5 phút
- **GitHub account**: 3 phút
- **Vercel setup**: 5 phút
- **MongoDB setup**: 5 phút
- **API key**: 3 phút
- **Environment variables**: 3 phút

## 🚀 **Your App Will Be Live At:**

- **Frontend**: `https://creatorflow-ai.vercel.app`
- **API**: `https://creatorflow-ai.vercel.app/api`
- **Health Check**: `https://creatorflow-ai.vercel.app/api/health`

## 🆘 **Need Help?**

Nếu gặp khó khăn ở bước nào, hãy cho tôi biết:
1. **Bước** bạn đang làm
2. **Lỗi** gì bạn gặp phải
3. **Screenshot** nếu có thể

Tôi sẽ hướng dẫn bạn giải quyết!
