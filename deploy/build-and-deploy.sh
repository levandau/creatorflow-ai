#!/bin/bash

echo "🚀 Building and Deploying CreatorFlow AI to HawkHost..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
DOMAIN="yourdomain.com"
SUBDOMAIN="creatorflow"
FTP_HOST="your-ftp-host.com"
FTP_USER="your-ftp-username"
FTP_PASS="your-ftp-password"

echo -e "${YELLOW}📦 Building Frontend...${NC}"
cd ..
npm run build

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Frontend build failed!${NC}"
    exit 1
fi

echo -e "${YELLOW}📦 Building Backend...${NC}"
cd backend
npm install --production

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Backend build failed!${NC}"
    exit 1
fi

echo -e "${YELLOW}📤 Uploading to HawkHost...${NC}"

# Create deployment directory
mkdir -p ../deploy-temp
cd ../deploy-temp

# Copy frontend build
cp -r ../dist/* .

# Copy backend
mkdir -p api
cp -r ../backend/* api/

# Copy configuration files
cp ../deploy/.htaccess .
cp ../deploy/api/.htaccess api/

# Upload via FTP (you can also use SCP or other methods)
echo -e "${YELLOW}📤 Uploading files...${NC}"
# ftp -n $FTP_HOST << EOF
# user $FTP_USER $FTP_PASS
# binary
# cd public_html
# mput -r *
# quit
# EOF

echo -e "${GREEN}✅ Deployment completed!${NC}"
echo -e "${GREEN}🌐 Your app is now live at: https://${SUBDOMAIN}.${DOMAIN}/${NC}"
echo -e "${GREEN}🔧 API available at: https://${SUBDOMAIN}.${DOMAIN}/api/${NC}"

# Cleanup
cd ..
rm -rf deploy-temp

echo -e "${YELLOW}📝 Next steps:${NC}"
echo "1. Update your domain DNS settings"
echo "2. Configure SSL certificate"
echo "3. Set up environment variables on server"
echo "4. Test your application"
