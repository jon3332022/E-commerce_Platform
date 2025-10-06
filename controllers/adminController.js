const Product = require('../models/Product');
const Order = require('../models/Order');
const User = require('../models/User');

// @desc    Get admin dashboard
// @route   GET /admin/dashboard
const getDashboard = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalRevenue = await Order.aggregate([
      { $match: { isPaid: true } },
      { $group: { _id: null, total: { $sum: '$totalPrice' } } }
    ]);

    const recentOrders = await Order.find()
      .populate('user', 'firstName lastName email')
      .sort('-createdAt')
      .limit(10);

    res.render('admin/dashboard', {
      title: 'Admin Dashboard',
      stats: {
        totalProducts,
        totalOrders,
        totalUsers,
        totalRevenue: totalRevenue.length > 0 ? totalRevenue[0].total.toFixed(2) : 0
      },
      recentOrders,
      layout: 'main'
    });
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error loading dashboard');
    res.redirect('/');
  }
};

// @desc    Get all products (admin)
// @route   GET /admin/products
const getProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 20;

    const total = await Product.countDocuments();
    const products = await Product.find()
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(limit);

    res.render('admin/products', {
      title: 'Manage Products',
      products,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      layout: 'main'
    });
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error loading products');
    res.redirect('/admin/dashboard');
  }
};

// @desc    Show create product form
// @route   GET /admin/products/create
const getCreateProduct = (req, res) => {
  res.render('admin/product-form', {
    title: 'Create Product',
    product: null,
    layout: 'main'
  });
};

// @desc    Create product
// @route   POST /admin/products
const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, stock, brand, featured, image } = req.body;

    await Product.create({
      name,
      description,
      price,
      category,
      stock,
      brand,
      featured: featured === 'on',
      image: image || '/images/products/default-product.jpg'
    });

    req.flash('success', 'Product created successfully');
    res.redirect('/admin/products');
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error creating product');
    res.redirect('/admin/products/create');
  }
};

// @desc    Show edit product form
// @route   GET /admin/products/:id/edit
const getEditProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      req.flash('error', 'Product not found');
      return res.redirect('/admin/products');
    }

    res.render('admin/product-form', {
      title: 'Edit Product',
      product,
      layout: 'main'
    });
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error loading product');
    res.redirect('/admin/products');
  }
};

// @desc    Update product
// @route   POST /admin/products/:id
const updateProduct = async (req, res) => {
  try {
    const { name, description, price, category, stock, brand, featured, image, isActive } = req.body;

    const product = await Product.findById(req.params.id);

    if (!product) {
      req.flash('error', 'Product not found');
      return res.redirect('/admin/products');
    }

    product.name = name;
    product.description = description;
    product.price = price;
    product.category = category;
    product.stock = stock;
    product.brand = brand;
    product.featured = featured === 'on';
    product.isActive = isActive === 'on';
    if (image) product.image = image;

    await product.save();

    req.flash('success', 'Product updated successfully');
    res.redirect('/admin/products');
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error updating product');
    res.redirect(`/admin/products/${req.params.id}/edit`);
  }
};

// @desc    Delete product
// @route   DELETE /admin/products/:id
const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    req.flash('success', 'Product deleted successfully');
    res.redirect('/admin/products');
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error deleting product');
    res.redirect('/admin/products');
  }
};

// @desc    Get all orders (admin)
// @route   GET /admin/orders
const getOrders = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 20;

    const total = await Order.countDocuments();
    const orders = await Order.find()
      .populate('user', 'firstName lastName email')
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(limit);

    res.render('admin/orders', {
      title: 'Manage Orders',
      orders,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      layout: 'main'
    });
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error loading orders');
    res.redirect('/admin/dashboard');
  }
};

// @desc    Update order status
// @route   POST /admin/orders/:id/status
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.json({ success: false, message: 'Order not found' });
    }

    order.status = status;
    
    if (status === 'delivered') {
      order.isDelivered = true;
      order.deliveredAt = Date.now();
    }

    await order.save();

    res.json({ success: true, message: 'Order status updated' });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: 'Error updating order' });
  }
};

module.exports = {
  getDashboard,
  getProducts,
  getCreateProduct,
  createProduct,
  getEditProduct,
  updateProduct,
  deleteProduct,
  getOrders,
  updateOrderStatus
};
