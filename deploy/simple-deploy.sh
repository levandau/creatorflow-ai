#!/bin/bash

echo "🚀 Simple Deployment Options for CreatorFlow AI"
echo "================================================"

echo ""
echo "📋 Choose your deployment option:"
echo ""
echo "1. 🎯 Frontend Only (Easiest)"
echo "   - No backend needed"
echo "   - Just upload files to HawkHost"
echo "   - Use Gemini API directly"
echo ""
echo "2. 🚀 Vercel Full-Stack (Recommended)"
echo "   - Frontend + Backend on Vercel"
echo "   - Auto-deploy from GitHub"
echo "   - Zero configuration"
echo ""
echo "3. 🔧 HawkHost Frontend + Vercel Backend"
echo "   - Frontend on HawkHost"
echo "   - Backend on Vercel"
echo "   - Best of both worlds"
echo ""
echo "4. 🚂 HawkHost Frontend + Railway Backend"
echo "   - Frontend on HawkHost"
echo "   - Backend on Railway"
echo "   - Easy backend management"
echo ""

read -p "Enter your choice (1-4): " choice

case $choice in
    1)
        echo "🎯 Setting up Frontend Only deployment..."
        echo "📁 Building frontend..."
        npm run build
        echo "✅ Frontend built! Upload dist/ folder to HawkHost"
        echo "📝 Instructions:"
        echo "   1. Go to HawkHost File Manager"
        echo "   2. Navigate to /public_html/creatorflow/"
        echo "   3. Upload all files from dist/ folder"
        echo "   4. Upload .htaccess file"
        echo "   5. Done!"
        ;;
    2)
        echo "🚀 Setting up Vercel Full-Stack deployment..."
        echo "📁 Preparing files..."
        npm run build
        echo "✅ Ready for Vercel deployment!"
        echo "📝 Instructions:"
        echo "   1. Push code to GitHub"
        echo "   2. Go to vercel.com"
        echo "   3. Import project from GitHub"
        echo "   4. Set environment variables"
        echo "   5. Deploy!"
        ;;
    3)
        echo "🔧 Setting up HawkHost + Vercel deployment..."
        echo "📁 Building frontend..."
        npm run build
        echo "✅ Frontend built! Backend ready for Vercel"
        echo "📝 Instructions:"
        echo "   1. Upload dist/ to HawkHost"
        echo "   2. Deploy backend to Vercel"
        echo "   3. Update API URL in frontend"
        echo "   4. Done!"
        ;;
    4)
        echo "🚂 Setting up HawkHost + Railway deployment..."
        echo "📁 Building frontend..."
        npm run build
        echo "✅ Frontend built! Backend ready for Railway"
        echo "📝 Instructions:"
        echo "   1. Upload dist/ to HawkHost"
        echo "   2. Deploy backend to Railway"
        echo "   3. Update API URL in frontend"
        echo "   4. Done!"
        ;;
    *)
        echo "❌ Invalid choice. Please run the script again."
        ;;
esac

echo ""
echo "🎉 Deployment setup complete!"
echo "📚 Check the deploy/ folder for detailed instructions."
