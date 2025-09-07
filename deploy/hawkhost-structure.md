# 🚀 HawkHost Deployment Structure

## 📁 Cấu Trúc Thư Mục Trên Server

```
/yourdomain.com/
├── public_html/                    # Frontend (React build)
│   ├── index.html
│   ├── assets/
│   │   ├── index-[hash].js
│   │   └── index-[hash].css
│   └── static/
├── api/                           # Backend API
│   ├── server.js
│   ├── package.json
│   ├── .env
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── tools.js
│   │   └── users.js
│   ├── services/
│   │   └── geminiService.js
│   ├── middleware/
│   │   └── auth.js
│   └── logs/
└── .htaccess                      # Apache configuration
```

## 🌐 URL Mapping

### Frontend
- **Main App**: `https://creatorflow.yourdomain.com/`
- **Static Assets**: `https://creatorflow.yourdomain.com/assets/`

### Backend API
- **Health Check**: `https://creatorflow.yourdomain.com/api/health`
- **Authentication**: `https://creatorflow.yourdomain.com/api/auth/`
- **Tools**: `https://creatorflow.yourdomain.com/api/tools/`
- **Users**: `https://creatorflow.yourdomain.com/api/users/`

## 🔧 Configuration Files

### .htaccess (Root)
```apache
RewriteEngine On

# API Routes
RewriteRule ^api/(.*)$ /api/server.js [QSA,L]

# Frontend Routes (SPA)
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ /index.html [QSA,L]
```

### .htaccess (API Directory)
```apache
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ server.js [QSA,L]
```
