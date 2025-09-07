# 🚀 Deploy Backend trên Railway (Dễ Dàng)

## ✅ **Tại Sao Chọn Railway?**
- **Miễn phí** cho personal projects
- **Dễ sử dụng** hơn HawkHost Node.js
- **Auto-deploy** từ GitHub
- **HTTPS tự động**
- **Database** tích hợp sẵn

## 📁 **Cấu Trúc Mới**
```
Frontend: https://creatorflow.yourdomain.com/ (HawkHost)
Backend:  https://creatorflow-backend.railway.app/ (Railway)
Database: Railway PostgreSQL (hoặc MongoDB Atlas)
```

## 🔧 **Setup Backend trên Railway**

### **Step 1: Chuẩn Bị Backend**
```bash
# Tạo thư mục backend riêng
mkdir creatorflow-backend
cd creatorflow-backend

# Copy backend files
cp -r ../backend/* .

# Tạo package.json cho Railway
```

### **Step 2: Tạo railway.json**
```json
{
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "node server.js",
    "healthcheckPath": "/api/health"
  }
}
```

### **Step 3: Deploy lên Railway**
1. **Tạo tài khoản** tại [railway.app](https://railway.app)
2. **Connect GitHub** repository
3. **New Project** → **Deploy from GitHub**
4. **Select repository** → **Deploy**
5. **Set environment variables**:
   - `MONGODB_ATLAS_URI`
   - `JWT_SECRET`
   - `GEMINI_API_KEY`
   - `FRONTEND_URL`

### **Step 4: Update Frontend**
```javascript
// Trong frontend, update API base URL
const API_BASE_URL = 'https://creatorflow-backend.railway.app';
```

## 🎯 **Lợi Ích**
- ✅ **Dễ sử dụng** hơn HawkHost Node.js
- ✅ **Auto-deploy** khi push code
- ✅ **HTTPS tự động**
- ✅ **Miễn phí** cho personal use
- ✅ **Database** tích hợp sẵn
- ✅ **Monitoring** built-in
