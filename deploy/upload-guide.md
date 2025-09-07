# 📤 Upload Guide for HawkHost

## 🎯 **Backend Location Summary**

Sau khi deploy, backend sẽ ở:
```
https://creatorflow.yourdomain.com/api/
```

## 📁 **File Structure on Server**

```
/yourdomain.com/
├── public_html/                    # Frontend
│   ├── index.html
│   ├── assets/
│   └── static/
├── api/                           # Backend API
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── middleware/
└── .htaccess                      # Apache config
```

## 🚀 **Step-by-Step Upload Process**

### **Step 1: Build Frontend**
```bash
npm run build
```
This creates `dist/` folder with all frontend files.

### **Step 2: Prepare Backend**
```bash
cd backend
npm install --production
```

### **Step 3: Upload via File Manager**

#### **A. Upload Frontend**
1. **Login to HawkHost cPanel**
2. **Go to File Manager**
3. **Navigate to**: `/public_html/creatorflow/`
4. **Upload all files from** `dist/` folder
5. **Upload** `.htaccess` file

#### **B. Upload Backend**
1. **Create folder**: `/public_html/creatorflow/api/`
2. **Upload all backend files** to this folder
3. **Upload** `api/.htaccess` file

### **Step 4: Configure Node.js**
1. **Go to Node.js Selector** in cPanel
2. **Create Application**:
   - **Domain**: `creatorflow.yourdomain.com`
   - **Application Root**: `/api`
   - **Application URL**: `/api`
   - **Node.js Version**: `18.x`

### **Step 5: Set Environment Variables**
In Node.js Environment:
```bash
NODE_ENV=production
PORT=3000
MONGODB_ATLAS_URI=mongodb+srv://username:password@cluster.mongodb.net/creatorflow
JWT_SECRET=your_super_secret_jwt_key_here
GEMINI_API_KEY=your_gemini_api_key_here
FRONTEND_URL=https://creatorflow.yourdomain.com
```

### **Step 6: Start Application**
1. **Click "Start"** in Node.js Selector
2. **Check logs** for any errors
3. **Test API**: `https://creatorflow.yourdomain.com/api/health`

## 🔧 **Alternative Upload Methods**

### **Method 1: FTP Client**
```bash
# Using FileZilla or similar
Host: your-ftp-host.com
Username: your-username
Password: your-password
Port: 21

# Upload to:
# Frontend: /public_html/creatorflow/
# Backend: /public_html/creatorflow/api/
```

### **Method 2: SCP (Command Line)**
```bash
# Upload frontend
scp -r dist/* user@yourdomain.com:/public_html/creatorflow/

# Upload backend
scp -r backend/* user@yourdomain.com:/public_html/creatorflow/api/
```

### **Method 3: Git Deploy**
```bash
# If HawkHost supports Git
git clone https://github.com/yourusername/creatorflow-ai.git
cd creatorflow-ai
npm run build
# Move files to correct locations
```

## ✅ **Verification Checklist**

- [ ] Frontend files uploaded to `/public_html/creatorflow/`
- [ ] Backend files uploaded to `/public_html/creatorflow/api/`
- [ ] `.htaccess` files uploaded
- [ ] Node.js application created and started
- [ ] Environment variables set
- [ ] Database connection working
- [ ] API health check: `https://creatorflow.yourdomain.com/api/health`
- [ ] Frontend accessible: `https://creatorflow.yourdomain.com`

## 🆘 **Common Issues & Solutions**

### **Issue 1: API Not Responding**
**Solution**: Check Node.js app is running in cPanel

### **Issue 2: CORS Errors**
**Solution**: Update CORS origin in `server.js`:
```javascript
app.use(cors({
  origin: 'https://creatorflow.yourdomain.com',
  credentials: true
}));
```

### **Issue 3: Database Connection Failed**
**Solution**: Check MongoDB Atlas connection string and whitelist IP

### **Issue 4: 404 Errors**
**Solution**: Check `.htaccess` files are uploaded correctly

## 📊 **Testing Your Deployment**

1. **Frontend**: Visit `https://creatorflow.yourdomain.com`
2. **API Health**: `https://creatorflow.yourdomain.com/api/health`
3. **Register User**: Test registration endpoint
4. **Login**: Test login endpoint
5. **AI Tools**: Test video idea generation

## 🎉 **Success!**

Once everything is working:
- ✅ Frontend: `https://creatorflow.yourdomain.com`
- ✅ Backend: `https://creatorflow.yourdomain.com/api/`
- ✅ Database: MongoDB Atlas (cloud)
- ✅ SSL: Automatic with HawkHost
