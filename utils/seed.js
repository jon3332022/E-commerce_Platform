require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Product = require('../models/Product');
const connectDB = require('../config/database');

const products = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium over-ear wireless headphones with active noise cancellation, 30-hour battery life, and crystal-clear audio quality. Perfect for music lovers and professionals.',
    price: 129.99,
    category: 'Electronics',
    brand: 'AudioTech',
    stock: 50,
    featured: true,
    rating: 4.5,
    numReviews: 127,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop'
  },
  {
    name: 'Smart Watch Series 5',
    description: 'Advanced fitness tracking, heart rate monitoring, GPS navigation, and smartphone notifications. Water-resistant up to 50 meters with a sleek modern design.',
    price: 299.99,
    category: 'Electronics',
    brand: 'TechPro',
    stock: 35,
    featured: true,
    rating: 4.7,
    numReviews: 89,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop'
  },
  {
    name: 'Portable Power Bank 20000mAh',
    description: 'High-capacity portable charger with dual USB ports and USB-C input/output. Fast charging technology keeps your devices powered on the go.',
    price: 39.99,
    category: 'Electronics',
    brand: 'PowerMax',
    stock: 100,
    featured: false,
    rating: 4.3,
    numReviews: 234,
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&h=500&fit=crop'
  },
  {
    name: 'Classic Cotton T-Shirt',
    description: 'Premium 100% organic cotton t-shirt with a comfortable fit. Available in multiple colors. Perfect for everyday wear and layering.',
    price: 24.99,
    category: 'Clothing',
    brand: 'StyleFit',
    stock: 200,
    featured: false,
    rating: 4.2,
    numReviews: 156,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop'
  },
  {
    name: 'Denim Jeans - Slim Fit',
    description: 'Classic slim-fit denim jeans crafted from premium stretch denim. Comfortable, durable, and stylish for any occasion.',
    price: 59.99,
    category: 'Clothing',
    brand: 'DenimCo',
    stock: 75,
    featured: true,
    rating: 4.6,
    numReviews: 98,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop'
  },
  {
    name: 'The Art of Programming',
    description: 'Comprehensive guide to modern programming practices and design patterns. Essential reading for developers at all levels.',
    price: 49.99,
    category: 'Books',
    brand: 'TechBooks',
    stock: 45,
    featured: false,
    rating: 4.8,
    numReviews: 67,
    image: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=500&h=500&fit=crop'
  },
  {
    name: 'Cookbook: Healthy Meals',
    description: 'Discover 200+ delicious and nutritious recipes for a healthier lifestyle. Includes meal prep tips and nutritional information.',
    price: 29.99,
    category: 'Books',
    brand: 'Wellness Press',
    stock: 60,
    featured: false,
    rating: 4.4,
    numReviews: 112,
    image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&h=500&fit=crop'
  },
  {
    name: 'Indoor Plant Collection',
    description: 'Set of 3 low-maintenance indoor plants including snake plant, pothos, and peace lily. Perfect for home or office decoration.',
    price: 34.99,
    category: 'Home & Garden',
    brand: 'GreenLife',
    stock: 30,
    featured: true,
    rating: 4.5,
    numReviews: 78,
    image: 'https://images.unsplash.com/photo-1463320898484-cdee8141c787?w=500&h=500&fit=crop'
  },
  {
    name: 'Professional Yoga Mat',
    description: 'Extra-thick non-slip yoga mat with carrying strap. Made from eco-friendly materials, perfect for yoga, pilates, and meditation.',
    price: 44.99,
    category: 'Sports',
    brand: 'FitZone',
    stock: 85,
    featured: true,
    rating: 4.6,
    numReviews: 143,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop'
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Insulated stainless steel water bottle keeps drinks cold for 24 hours or hot for 12 hours. BPA-free and leak-proof design.',
    price: 27.99,
    category: 'Sports',
    brand: 'HydroLife',
    stock: 120,
    featured: false,
    rating: 4.7,
    numReviews: 201,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=500&fit=crop'
  },
  {
    name: 'Gaming Mouse RGB',
    description: 'Ergonomic gaming mouse with customizable RGB lighting, programmable buttons, and precision optical sensor up to 16,000 DPI.',
    price: 59.99,
    category: 'Electronics',
    brand: 'GameTech',
    stock: 40,
    featured: false,
    rating: 4.5,
    numReviews: 167,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500&h=500&fit=crop'
  },
  {
    name: 'Mechanical Keyboard',
    description: 'Premium mechanical keyboard with Cherry MX switches, RGB backlighting, and aluminum frame. Perfect for gaming and typing.',
    price: 149.99,
    category: 'Electronics',
    brand: 'KeyMaster',
    stock: 25,
    featured: true,
    rating: 4.8,
    numReviews: 93,
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&h=500&fit=crop'
  },
  {
    name: 'Organic Face Cream',
    description: 'Luxurious organic face cream with natural ingredients. Hydrates, nourishes, and rejuvenates your skin for a healthy glow.',
    price: 39.99,
    category: 'Beauty',
    brand: 'PureBeauty',
    stock: 70,
    featured: false,
    rating: 4.6,
    numReviews: 124,
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=500&h=500&fit=crop'
  },
  {
    name: 'Essential Oils Set',
    description: 'Collection of 6 pure essential oils including lavender, peppermint, and eucalyptus. Perfect for aromatherapy and relaxation.',
    price: 32.99,
    category: 'Beauty',
    brand: 'AromaEssence',
    stock: 55,
    featured: false,
    rating: 4.4,
    numReviews: 87,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500&h=500&fit=crop'
  },
  {
    name: 'Ceramic Coffee Mug Set',
    description: 'Set of 4 handcrafted ceramic coffee mugs. Microwave and dishwasher safe. Perfect for your morning coffee or tea.',
    price: 34.99,
    category: 'Home & Garden',
    brand: 'HomeCraft',
    stock: 90,
    featured: false,
    rating: 4.3,
    numReviews: 76,
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&h=500&fit=crop'
  },
  {
    name: 'LED Desk Lamp',
    description: 'Modern LED desk lamp with adjustable brightness and color temperature. Energy-efficient with touch controls and USB charging port.',
    price: 42.99,
    category: 'Home & Garden',
    brand: 'LightPro',
    stock: 65,
    featured: false,
    rating: 4.5,
    numReviews: 112,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop'
  }
];

const seedDatabase = async () => {
  try {
    // Connect to database
    await connectDB();

    console.log('Clearing existing data...');
    await Product.deleteMany({});
    await User.deleteMany({});

    console.log('Creating admin user...');
    const admin = await User.create({
      email: process.env.ADMIN_EMAIL || 'admin@ecommerce.com',
      password: process.env.ADMIN_PASSWORD || 'admin123',
      firstName: 'Admin',
      lastName: 'User',
      role: 'admin'
    });
    console.log('Admin user created:', admin.email);

    console.log('Creating test user...');
    const testUser = await User.create({
      email: 'user@test.com',
      password: 'user123',
      firstName: 'Test',
      lastName: 'User',
      role: 'user',
      address: {
        street: '123 Main St',
        city: 'New York',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      }
    });
    console.log('Test user created:', testUser.email);

    console.log('Seeding products...');
    const createdProducts = await Product.insertMany(products);
    console.log(`${createdProducts.length} products created`);

    console.log('✅ Database seeded successfully!');
    console.log('\nLogin credentials:');
    console.log('Admin - Email: admin@ecommerce.com, Password: admin123');
    console.log('User  - Email: user@test.com, Password: user123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
