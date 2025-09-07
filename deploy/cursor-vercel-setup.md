# 🚀 Vercel Setup trong Cursor

## 📦 **Step 1: Install Vercel Extension**

### **Mở Extensions**
1. **Press** `Ctrl + Shift + X`
2. **Hoặc** click Extensions icon ở sidebar

### **Tìm Vercel Extension**
1. **Search**: "Vercel"
2. **Install** "Vercel" extension by Vercel
3. **Restart** Cursor after installation

## 🔑 **Step 2: Login Vercel**

### **Mở Command Palette**
1. **Press** `Ctrl + Shift + P`
2. **Type**: `Vercel: Login`
3. **Click** "Login"

### **Browser Login**
1. **Browser** will open automatically
2. **Login** with GitHub account
3. **Authorize** Vercel access
4. **Return** to Cursor

## 🚀 **Step 3: Deploy Project**

### **Deploy Command**
1. **Press** `Ctrl + Shift + P`
2. **Type**: `Vercel: Deploy`
3. **Select** project settings:
   - **Framework**: Other
   - **Root Directory**: `./`
   - **Build Command**: `npm run vercel-build`
   - **Output Directory**: `dist`
4. **Click** "Deploy"

### **Deploy Button**
1. **Click** Vercel icon ở status bar
2. **Click** "Deploy"
3. **Follow** the prompts

## ⚙️ **Step 4: Configure Project**

### **Project Settings**
1. **Go to** [vercel.com](https://vercel.com)
2. **Select** your project
3. **Go to** Settings
4. **Configure** build settings:
   - **Build Command**: `npm run vercel-build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

## 🔑 **Step 5: Environment Variables**

### **Add Variables**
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

## 🎯 **Step 6: Redeploy**

### **After Setting Variables**
1. **Go to** Deployments tab
2. **Click** "Redeploy"
3. **Wait** for build to complete

## ✅ **Verification**

### **Check Deployment**
1. **Visit** your live URL
2. **Test** API health: `/api/health`
3. **Test** frontend functionality
4. **Check** mobile responsiveness

## 🔄 **Auto-Deploy**

### **How It Works**
- **Every push** to GitHub triggers new deployment
- **Vercel** automatically builds and deploys
- **No manual** intervention needed

### **Test Auto-Deploy**
1. **Make** a small change
2. **Commit** and push from Cursor
3. **Check** Vercel dashboard for new deployment
4. **Visit** live URL to see changes
