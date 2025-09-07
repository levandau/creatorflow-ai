# 🔧 Git Installation Guide

## 📥 **Cài Đặt Git trên Windows**

### **Method 1: Download từ Website (Khuyến Nghị)**
1. **Go to** [git-scm.com](https://git-scm.com/download/win)
2. **Download** Git for Windows
3. **Run** the installer
4. **Follow** the installation wizard
5. **Restart** your terminal/PowerShell

### **Method 2: Via Chocolatey (Nếu có)**
```bash
choco install git
```

### **Method 3: Via Winget (Windows 10/11)**
```bash
winget install --id Git.Git -e --source winget
```

## ✅ **Verify Installation**
```bash
git --version
```

## 🚀 **After Git Installation**

### **Step 1: Configure Git**
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### **Step 2: Initialize Repository**
```bash
git init
git add .
git commit -m "Initial commit: CreatorFlow AI app"
```

### **Step 3: Create GitHub Repository**
1. **Go to** [github.com](https://github.com)
2. **Create** new repository: `creatorflow-ai`
3. **Copy** repository URL

### **Step 4: Push to GitHub**
```bash
git remote add origin https://github.com/YOUR_USERNAME/creatorflow-ai.git
git push -u origin main
```

## 🎯 **Quick Setup Commands**

After installing Git, run these commands:

```bash
# Initialize repository
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: CreatorFlow AI app with Vercel config"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/creatorflow-ai.git

# Push to GitHub
git push -u origin main
```

## 🔄 **Auto-Deploy Workflow**

Once Git is installed and code is pushed to GitHub:

1. **Connect Vercel** to your GitHub repository
2. **Set environment variables** in Vercel
3. **Deploy** - first time
4. **Auto-deploy** on every push!

## 🎉 **Success!**

After Git installation and GitHub setup:
- ✅ **Code** is on GitHub
- ✅ **Vercel** can connect to GitHub
- ✅ **Auto-deploy** will work
- ✅ **Every push** triggers new deployment
