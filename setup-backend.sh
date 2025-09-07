#!/bin/bash
echo "🚀 Setting up CreatorFlow Backend..."

# Create backend directory
mkdir -p backend
cd backend

# Initialize npm project
npm init -y

# Install dependencies
npm install express mongoose cors dotenv bcryptjs jsonwebtoken helmet express-rate-limit multer nodemailer

# Install dev dependencies
npm install -D nodemon

# Create directory structure
mkdir -p models routes services middleware

echo "✅ Backend setup complete!"
echo "📝 Next steps:"
echo "1. Copy the backend files I created earlier"
echo "2. Create .env file with your database URL"
echo "3. Run: npm run dev"
