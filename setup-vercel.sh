#!/bin/bash

echo "🚀 Setting up CreatorFlow AI for Vercel deployment..."
echo "=================================================="

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}📋 Prerequisites Checklist:${NC}"
echo "1. GitHub account ✅"
echo "2. Vercel account (will create) 🔄"
echo "3. MongoDB Atlas account (will create) 🔄"
echo "4. Gemini API key (you need to get) ⚠️"
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo -e "${YELLOW}🔧 Initializing Git repository...${NC}"
    git init
    git add .
    git commit -m "Initial commit: CreatorFlow AI app"
    echo -e "${GREEN}✅ Git repository initialized${NC}"
else
    echo -e "${GREEN}✅ Git repository already exists${NC}"
fi

# Build frontend
echo -e "${YELLOW}📦 Building frontend...${NC}"
npm run build

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Frontend built successfully${NC}"
else
    echo -e "${RED}❌ Frontend build failed${NC}"
    exit 1
fi

# Check backend
if [ -d "backend" ]; then
    echo -e "${GREEN}✅ Backend directory exists${NC}"
else
    echo -e "${RED}❌ Backend directory not found${NC}"
    exit 1
fi

echo ""
echo -e "${BLUE}🎯 Next Steps:${NC}"
echo "1. Create GitHub repository:"
echo "   - Go to github.com"
echo "   - Create new repository: creatorflow-ai"
echo "   - Push your code"
echo ""
echo "2. Create Vercel account:"
echo "   - Go to vercel.com"
echo "   - Sign up with GitHub"
echo "   - Import your repository"
echo ""
echo "3. Set environment variables in Vercel:"
echo "   - MONGODB_ATLAS_URI"
echo "   - JWT_SECRET"
echo "   - GEMINI_API_KEY"
echo "   - NODE_ENV=production"
echo ""
echo "4. Create MongoDB Atlas cluster:"
echo "   - Go to cloud.mongodb.com"
echo "   - Create free cluster"
echo "   - Get connection string"
echo ""
echo "5. Deploy to Vercel:"
echo "   - Click Deploy in Vercel dashboard"
echo "   - Wait for build to complete"
echo "   - Test your live app!"
echo ""

echo -e "${GREEN}🎉 Setup complete! Check deploy/vercel-step-by-step.md for detailed instructions.${NC}"
