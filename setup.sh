#!/bin/bash

# E-Commerce Platform - Quick Setup Script
# This script helps set up the development environment

echo "🚀 E-Commerce Platform Setup"
echo "============================"
echo ""

# Check Node.js
echo "Checking prerequisites..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v14 or higher."
    exit 1
else
    echo "✅ Node.js found: $(node --version)"
fi

# Check npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    exit 1
else
    echo "✅ npm found: $(npm --version)"
fi

# Check MongoDB
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB not found. Please install MongoDB v4.4 or higher."
    echo "   Visit: https://www.mongodb.com/try/download/community"
else
    echo "✅ MongoDB found: $(mongod --version | head -n 1)"
fi

echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies."
    exit 1
fi

echo "✅ Dependencies installed successfully!"
echo ""

# Setup .env file
if [ ! -f .env ]; then
    echo "📝 Creating .env file..."
    cp .env.example .env
    echo "✅ .env file created! Please update it with your configuration."
    echo ""
    echo "⚠️  IMPORTANT: Update these values in .env:"
    echo "   - MONGODB_URI (if different from default)"
    echo "   - SESSION_SECRET (use a strong random string)"
    echo "   - STRIPE_PUBLISHABLE_KEY (get from Stripe dashboard)"
    echo "   - STRIPE_SECRET_KEY (get from Stripe dashboard)"
else
    echo "✅ .env file already exists."
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Start MongoDB: brew services start mongodb-community (macOS)"
echo "2. Seed the database: npm run seed"
echo "3. Start the server: npm run dev"
echo "4. Visit: http://localhost:3000"
echo ""
echo "For detailed instructions, see SETUP.md"
echo ""
