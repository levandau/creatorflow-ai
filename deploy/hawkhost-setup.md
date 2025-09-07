# 🚀 HawkHost Deployment Guide

## 📍 **Backend Location After Deploy**

### **1. File Structure on HawkHost**
```
/yourdomain.com/
├── public_html/           # Frontend (React build)
│   ├── index.html
│   ├── assets/
│   └── static/
├── api/                   # Backend API (Node.js)
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── middleware/
└── .htaccess             # Apache configuration
```

### **2. URL Structure**
```
Frontend: https://creatorflow.yourdomain.com/
Backend:  https://creatorflow.yourdomain.com/api/
Database: MongoDB Atlas (cloud)
```

## 🔧 **HawkHost Configuration**

### **A. Subdomain Setup**
1. **Login to HawkHost cPanel**
2. **Go to Subdomains**
3. **Create subdomain**: `creatorflow.yourdomain.com`
4. **Document Root**: `/public_html/creatorflow`

### **B. Node.js Setup**
1. **Go to Node.js Selector**
2. **Create Application**:
   - **Domain**: `creatorflow.yourdomain.com`
   - **Application Root**: `/api`
   - **Application URL**: `/api`
   - **Node.js Version**: `18.x` or `20.x`

### **C. Environment Variables**
```bash
# In HawkHost Node.js Environment
NODE_ENV=production
PORT=3000
MONGODB_ATLAS_URI=mongodb+srv://username:password@cluster.mongodb.net/creatorflow
JWT_SECRET=your_super_secret_jwt_key_here
GEMINI_API_KEY=your_gemini_api_key_here
FRONTEND_URL=https://creatorflow.yourdomain.com
```

## 📦 **Deployment Steps**

### **Step 1: Build Frontend**
```bash
npm run build
```

### **Step 2: Prepare Backend**
```bash
cd backend
npm install --production
```

### **Step 3: Upload Files**
1. **Upload frontend build** to `/public_html/creatorflow/`
2. **Upload backend** to `/public_html/creatorflow/api/`
3. **Upload .htaccess** files

### **Step 4: Configure Server**
1. **Set environment variables** in HawkHost Node.js
2. **Start Node.js application**
3. **Test API endpoints**

## 🌐 **API Endpoints After Deploy**

```
GET  https://creatorflow.yourdomain.com/api/health
POST https://creatorflow.yourdomain.com/api/auth/register
POST https://creatorflow.yourdomain.com/api/auth/login
GET  https://creatorflow.yourdomain.com/api/auth/me
POST https://creatorflow.yourdomain.com/api/tools/video-ideas
POST https://creatorflow.yourdomain.com/api/tools/script
POST https://creatorflow.yourdomain.com/api/tools/titles
```

## 🔒 **Security Configuration**

### **CORS Settings**
```javascript
// In server.js
app.use(cors({
  origin: 'https://creatorflow.yourdomain.com',
  credentials: true
}));
```

### **Rate Limiting**
```javascript
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
```

## 📊 **Database Setup**

### **MongoDB Atlas (Recommended)**
1. **Create cluster** at [MongoDB Atlas](https://cloud.mongodb.com)
2. **Get connection string**
3. **Add to environment variables**
4. **Whitelist HawkHost IP addresses**

### **Local MongoDB (Alternative)**
```bash
# If HawkHost supports MongoDB
mongod --dbpath /path/to/data
```

## 🚀 **Quick Deploy Commands**

```bash
# Build everything
npm run build
cd backend && npm install --production

# Upload via FTP/SCP
scp -r dist/* user@yourdomain.com:/public_html/creatorflow/
scp -r backend/* user@yourdomain.com:/public_html/creatorflow/api/

# Start Node.js app in HawkHost
cd /public_html/creatorflow/api
node server.js
```

## 🔍 **Testing After Deploy**

1. **Frontend**: Visit `https://creatorflow.yourdomain.com`
2. **API Health**: `https://creatorflow.yourdomain.com/api/health`
3. **Test Registration**: Use REST Client or Thunder Client
4. **Test AI Tools**: Generate video ideas, scripts, etc.

## 🆘 **Troubleshooting**

### **Common Issues**
1. **CORS errors**: Check CORS configuration
2. **API not responding**: Check Node.js app is running
3. **Database connection**: Verify MongoDB Atlas connection
4. **Environment variables**: Check all required vars are set

### **Logs Location**
```
/yourdomain.com/api/logs/
```

## 📈 **Performance Optimization**

1. **Enable Gzip compression**
2. **Set up CDN** for static assets
3. **Use MongoDB indexes**
4. **Implement caching**
5. **Monitor API usage**