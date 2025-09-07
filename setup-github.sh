#!/bin/bash

echo "🚀 Setting up GitHub repository for CreatorFlow AI..."
echo "=================================================="

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo -e "${YELLOW}🔧 Initializing Git repository...${NC}"
    git init
    echo -e "${GREEN}✅ Git repository initialized${NC}"
else
    echo -e "${GREEN}✅ Git repository already exists${NC}"
fi

# Add all files
echo -e "${YELLOW}📁 Adding all files to Git...${NC}"
git add .

# Commit
echo -e "${YELLOW}💾 Committing changes...${NC}"
git commit -m "Initial commit: CreatorFlow AI app with Vercel config"

echo ""
echo -e "${BLUE}🎯 Next Steps:${NC}"
echo "1. Create GitHub repository:"
echo "   - Go to github.com"
echo "   - Click 'New repository'"
echo "   - Name: creatorflow-ai"
echo "   - Public repository"
echo "   - Don't initialize with README"
echo ""
echo "2. Get your repository URL:"
echo "   - Copy the repository URL from GitHub"
echo "   - It should look like: https://github.com/YOUR_USERNAME/creatorflow-ai.git"
echo ""
echo "3. Add remote origin and push:"
echo "   git remote add origin https://github.com/YOUR_USERNAME/creatorflow-ai.git"
echo "   git push -u origin main"
echo ""

echo -e "${GREEN}🎉 Git setup complete!${NC}"
echo -e "${YELLOW}📝 Don't forget to create the GitHub repository first!${NC}"
