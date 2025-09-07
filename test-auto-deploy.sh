#!/bin/bash

echo "🧪 Testing Auto-Deploy Setup..."
echo "=============================="

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}📋 Pre-deploy Checklist:${NC}"

# Check if git is initialized
if [ -d ".git" ]; then
    echo -e "${GREEN}✅ Git repository initialized${NC}"
else
    echo -e "${RED}❌ Git repository not initialized${NC}"
    echo "Run: git init"
    exit 1
fi

# Check if vercel.json exists
if [ -f "vercel.json" ]; then
    echo -e "${GREEN}✅ vercel.json exists${NC}"
else
    echo -e "${RED}❌ vercel.json not found${NC}"
    exit 1
fi

# Check if backend exists
if [ -d "backend" ]; then
    echo -e "${GREEN}✅ Backend directory exists${NC}"
else
    echo -e "${RED}❌ Backend directory not found${NC}"
    exit 1
fi

# Check if dist exists
if [ -d "dist" ]; then
    echo -e "${GREEN}✅ Frontend build exists${NC}"
else
    echo -e "${YELLOW}⚠️  Frontend not built, building now...${NC}"
    npm run build
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ Frontend built successfully${NC}"
    else
        echo -e "${RED}❌ Frontend build failed${NC}"
        exit 1
    fi
fi

echo ""
echo -e "${BLUE}🎯 Ready for Auto-Deploy!${NC}"
echo ""
echo -e "${YELLOW}📝 Next Steps:${NC}"
echo "1. Create GitHub repository"
echo "2. Push code to GitHub"
echo "3. Connect Vercel to GitHub"
echo "4. Set environment variables"
echo "5. Deploy!"
echo ""
echo -e "${GREEN}🚀 Your app will auto-deploy on every push!${NC}"
echo ""
echo -e "${BLUE}🧪 Test Auto-Deploy:${NC}"
echo "1. Make a small change (e.g., change text)"
echo "2. Commit and push:"
echo "   git add ."
echo "   git commit -m 'Test auto-deploy'"
echo "   git push"
echo "3. Check Vercel dashboard for new deployment"
echo "4. Visit your live URL to see changes"
echo ""
echo -e "${GREEN}🎉 Auto-deploy setup complete!${NC}"
