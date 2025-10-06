# Quick Setup Guide - E-Commerce Platform

Follow these steps to get your e-commerce platform up and running in minutes!

## Step 1: Prerequisites Check

Make sure you have these installed:
- ✅ Node.js (v14+): Run `node --version`
- ✅ MongoDB (v4.4+): Run `mongod --version`
- ✅ npm: Run `npm --version`

## Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages (~30 seconds).

## Step 3: Setup Environment

Copy the example environment file and customize it:

```bash
cp .env.example .env
```

**Important:** Update these values in `.env`:
- `MONGODB_URI` - Your MongoDB connection string
- `SESSION_SECRET` - A random secure string
- `STRIPE_PUBLISHABLE_KEY` - Your Stripe public key (test mode)
- `STRIPE_SECRET_KEY` - Your Stripe secret key (test mode)

## Step 4: Start MongoDB

### macOS (Homebrew)
```bash
brew services start mongodb-community
```

### Linux
```bash
sudo systemctl start mongod
```

### Windows
```bash
net start MongoDB
```

### Verify MongoDB is Running
```bash
mongosh
# You should see the MongoDB shell
```

## Step 5: Seed the Database

Populate with sample data (16 products + 2 users):

```bash
npm run seed
```

You should see:
```
✅ Database seeded successfully!

Login credentials:
Admin - Email: admin@ecommerce.com, Password: admin123
User  - Email: user@test.com, Password: user123
```

## Step 6: Start the Application

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

## Step 7: Access the Platform

Open your browser and visit:
```
http://localhost:3000
```

## Step 8: Test the Features

### As a Regular User:
1. Register a new account or login with test credentials
2. Browse products and add items to cart
3. Proceed to checkout (use Stripe test card)
4. View your order in the dashboard

### As an Admin:
1. Login with admin credentials
2. Access admin panel from the navbar
3. Create, edit, or delete products
4. Manage orders and update statuses

## Stripe Test Cards

For testing checkout:
- **Success:** `4242 4242 4242 4242`
- **Decline:** `4000 0000 0000 0002`
- Use any future date for expiry
- Use any 3-digit CVC

## Common Issues & Solutions

### Issue: Port 3000 already in use
**Solution:** Kill the process or change PORT in .env
```bash
lsof -ti:3000 | xargs kill -9  # macOS/Linux
```

### Issue: MongoDB connection error
**Solution:** Make sure MongoDB is running
```bash
brew services restart mongodb-community  # macOS
sudo systemctl restart mongod            # Linux
```

### Issue: Module not found
**Solution:** Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Can't login
**Solution:** Re-seed the database
```bash
npm run seed
```

## Next Steps

1. **Customize Products**: Login as admin and add your own products
2. **Configure Stripe**: Add your actual Stripe API keys
3. **Customize Branding**: Update logo, colors, and content
4. **Deploy**: Follow the deployment guide in README.md

## Project Structure Reference

```
Key Folders:
├── views/        → All Handlebars templates
├── public/       → CSS, JS, images
├── controllers/  → Business logic
├── models/       → Database schemas
├── routes/       → URL routing
└── config/       → Configuration files
```

## Useful Commands

```bash
# Start development server
npm run dev

# Seed database
npm run seed

# Start production server
npm start

# View logs (in development)
# Logs appear in terminal automatically
```

## Support

If you encounter any issues:
1. Check the main README.md for detailed documentation
2. Review the troubleshooting section
3. Check MongoDB and Node.js are properly installed
4. Ensure all environment variables are set correctly

Happy coding! 🚀
