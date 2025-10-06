# E-Commerce Platform

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Handlebars](https://img.shields.io/badge/Handlebars-000000?style=for-the-badge&logo=handlebarsdotjs&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-008CDD?style=for-the-badge&logo=stripe&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![Passport](https://img.shields.io/badge/Passport-34E27A?style=for-the-badge&logo=passport&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**Production-ready full-stack e-commerce platform with modern web development practices**

[Features](#-features) • [Quick Start](#-quick-start) • [Documentation](#-project-structure) • [Demo](#-key-pages)

</div>

---

A full-stack e-commerce platform built with Node.js, Express, MongoDB, Handlebars, and Stripe integration. This project demonstrates modern web development practices with a focus on clean architecture, user experience, and production-ready code.

## 🌟 Features

### User Features
- **Home Page**: Featured products, categories, and promotional banners
- **Product Catalog**: Browse products with filtering, sorting, and search
- **Product Details**: Detailed product information with related products
- **Shopping Cart**: Add, update, and remove items with real-time calculations
- **Checkout**: Secure payment processing with Stripe integration
- **User Dashboard**: View order history, manage profile, and track orders
- **Authentication**: Secure login and registration with session management

### Admin Features
- **Admin Dashboard**: Overview of products, orders, users, and revenue
- **Product Management**: Full CRUD operations for products
- **Order Management**: Update order status and track deliveries
- **Inventory Control**: Manage stock levels and product availability

### Technical Features
- **MVC Architecture**: Clean separation of concerns
- **Session-based Authentication**: Passport.js with local strategy
- **Payment Processing**: Stripe integration for secure payments
- **Responsive Design**: Bootstrap 5 for mobile-first responsive UI
- **Security**: Helmet.js, rate limiting, input validation
- **Error Handling**: Comprehensive error pages and logging
- **Database**: MongoDB with Mongoose ODM
- **Template Engine**: Handlebars with reusable partials and layouts

## 🚀 Quick Start

### Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (v4.4 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/jon3332022/E-commerce_Platform.git
   cd E-commerce_Platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the root directory:
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your configuration:
   ```env
   # Server Configuration
   PORT=3000
   NODE_ENV=development

   # MongoDB Configuration
   MONGODB_URI=mongodb://localhost:27017/ecommerce_platform

   # Session Secret (generate a random string)
   SESSION_SECRET=your-super-secret-session-key-change-this-in-production

   # Stripe Configuration (Test Mode)
   STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_publishable_key
   STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key

   # Admin Credentials (for seeding)
   ADMIN_EMAIL=admin@ecommerce.com
   ADMIN_PASSWORD=admin123
   ```

4. **Start MongoDB**
   
   Make sure MongoDB is running on your system:
   ```bash
   # macOS (if installed via Homebrew)
   brew services start mongodb-community

   # Linux
   sudo systemctl start mongod

   # Windows
   net start MongoDB
   ```

5. **Seed the database**
   
   Populate the database with sample data:
   ```bash
   npm run seed
   ```
   
   This will create:
   - 16 sample products across various categories
   - An admin user (admin@ecommerce.com / admin123)
   - A test user (user@test.com / user123)

6. **Start the application**
   
   Development mode with auto-reload:
   ```bash
   npm run dev
   ```
   
   Production mode:
   ```bash
   npm start
   ```

7. **Access the application**
   
   Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
E-commerce_Platform/
├── config/
│   ├── database.js          # MongoDB connection
│   └── passport.js          # Passport authentication config
├── controllers/
│   ├── adminController.js   # Admin operations
│   ├── authController.js    # Authentication logic
│   ├── cartController.js    # Shopping cart management
│   ├── orderController.js   # Order processing
│   ├── productController.js # Product operations
│   └── userController.js    # User profile management
├── middleware/
│   ├── auth.js              # Authentication middleware
│   └── errorHandler.js      # Error handling middleware
├── models/
│   ├── Cart.js              # Cart model
│   ├── Order.js             # Order model
│   ├── Product.js           # Product model
│   └── User.js              # User model
├── public/
│   ├── css/
│   │   ├── auth.css         # Authentication page styles
│   │   └── style.css        # Main stylesheet
│   └── js/
│       └── main.js          # Client-side JavaScript
├── routes/
│   ├── admin.js             # Admin routes
│   ├── auth.js              # Authentication routes
│   ├── cart.js              # Cart routes
│   ├── checkout.js          # Checkout routes
│   ├── index.js             # Home route
│   ├── products.js          # Product routes
│   └── user.js              # User routes
├── utils/
│   ├── helpers.js           # Handlebars helpers
│   └── seed.js              # Database seeding script
├── views/
│   ├── admin/               # Admin panel views
│   ├── auth/                # Login/Register views
│   ├── cart/                # Shopping cart views
│   ├── checkout/            # Checkout views
│   ├── layouts/             # Layout templates
│   ├── partials/            # Reusable components
│   ├── products/            # Product views
│   ├── user/                # User dashboard views
│   ├── 404.hbs              # 404 error page
│   ├── error.hbs            # Error page
│   └── home.hbs             # Homepage
├── .env.example             # Environment variables template
├── .gitignore               # Git ignore file
├── package.json             # Project dependencies
├── README.md                # Project documentation
└── server.js                # Application entry point
```

## 🔐 Default Credentials

After seeding the database, you can log in with:

**Admin Account:**
- Email: `admin@ecommerce.com`
- Password: `admin123`

**Test User Account:**
- Email: `user@test.com`
- Password: `user123`

## 🛠️ Technology Stack

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **Passport.js**: Authentication middleware
- **Express Session**: Session management
- **BCrypt**: Password hashing

### Frontend
- **Handlebars**: Template engine
- **Bootstrap 5**: CSS framework
- **Font Awesome**: Icon library
- **JavaScript (ES6+)**: Client-side scripting

### Payment Processing
- **Stripe**: Payment gateway integration

### Security & Utilities
- **Helmet.js**: Security headers
- **Express Rate Limit**: Rate limiting
- **Morgan**: HTTP request logger
- **Dotenv**: Environment variable management
- **Express Validator**: Input validation

## 📋 Available Scripts

```bash
# Start the application in production mode
npm start

# Start the application in development mode with nodemon
npm run dev

# Seed the database with sample data
npm run seed
```

## 🎨 Key Pages

### Public Pages
- **Home** (`/`) - Featured products and categories
- **Products** (`/products`) - Product listing with filters
- **Product Detail** (`/products/:id`) - Individual product page
- **Login** (`/auth/login`) - User login
- **Register** (`/auth/register`) - User registration

### User Dashboard (Requires Login)
- **Dashboard** (`/user/dashboard`) - User overview
- **Profile** (`/user/profile`) - Manage user information
- **Orders** (`/user/orders`) - Order history
- **Cart** (`/cart`) - Shopping cart
- **Checkout** (`/checkout`) - Payment processing

### Admin Panel (Requires Admin Role)
- **Dashboard** (`/admin/dashboard`) - Admin overview
- **Products** (`/admin/products`) - Manage products
- **Orders** (`/admin/orders`) - Manage orders

## 💳 Stripe Integration

This application uses Stripe for payment processing. To test payments:

1. Sign up for a [Stripe account](https://stripe.com)
2. Get your test API keys from the Stripe Dashboard
3. Add the keys to your `.env` file
4. Use Stripe's [test card numbers](https://stripe.com/docs/testing):
   - Success: `4242 4242 4242 4242`
   - Decline: `4000 0000 0000 0002`
   - Use any future expiration date and any 3-digit CVC

## 🔒 Security Features

- **Password Hashing**: BCrypt with salt rounds
- **Session Security**: HttpOnly cookies, secure flag in production
- **Input Validation**: Express Validator for user inputs
- **CSRF Protection**: Session-based protection
- **Rate Limiting**: Prevent brute force attacks
- **Security Headers**: Helmet.js for HTTP headers
- **XSS Protection**: Input sanitization
- **SQL Injection Prevention**: Mongoose parameterized queries

## 🌐 Deployment

### Deploying to Production

1. **Set environment variables**
   - Set `NODE_ENV=production`
   - Use strong `SESSION_SECRET`
   - Configure MongoDB Atlas or production database
   - Add production Stripe keys

2. **Database**
   - Use MongoDB Atlas for cloud hosting
   - Update `MONGODB_URI` in production

3. **Hosting Platforms**
   - **Heroku**: Add Procfile and deploy
   - **DigitalOcean**: Use App Platform or Droplets
   - **AWS**: Use EC2 or Elastic Beanstalk
   - **Vercel/Netlify**: Not recommended (need Node.js server)

4. **Security Checklist**
   - ✅ Enable HTTPS
   - ✅ Set secure session cookies
   - ✅ Use environment variables for secrets
   - ✅ Enable rate limiting
   - ✅ Configure CORS if needed
   - ✅ Set up monitoring and logging

## 🐛 Troubleshooting

### MongoDB Connection Issues
```bash
# Check if MongoDB is running
mongosh

# If not running, start MongoDB
brew services start mongodb-community  # macOS
sudo systemctl start mongod            # Linux
```

### Port Already in Use
```bash
# Find and kill the process using port 3000
lsof -ti:3000 | xargs kill -9  # macOS/Linux
netstat -ano | findstr :3000   # Windows
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

**esferasmxn**

Built with ❤️ using modern web technologies

[![GitHub](https://img.shields.io/badge/GitHub-esferasmxn-181717?style=for-the-badge&logo=github)](https://github.com/jon3332022)
[![Repository](https://img.shields.io/badge/Repository-E--commerce__Platform-blue?style=for-the-badge&logo=github)](https://github.com/jon3332022/E-commerce_Platform)

## 🙏 Acknowledgments

- Bootstrap for the responsive UI framework
- Stripe for payment processing
- MongoDB for the database
- Express.js community
- All contributors and users

## 📧 Support

For support or inquiries:
- 📧 Email: support@esferasmxn.com
- 🐛 Issues: [GitHub Issues](https://github.com/jon3332022/E-commerce_Platform/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/jon3332022/E-commerce_Platform/discussions)

---

<div align="center">

**Made with ❤️ by esferasmxn**

[![GitHub followers](https://img.shields.io/github/followers/jon3332022?style=social)](https://github.com/jon3332022)
[![GitHub stars](https://img.shields.io/github/stars/jon3332022/E-commerce_Platform?style=social)](https://github.com/jon3332022/E-commerce_Platform/stargazers)

**Happy Coding! 🚀**

</div>
