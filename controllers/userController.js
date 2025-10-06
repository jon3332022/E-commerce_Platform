const User = require('../models/User');
const Order = require('../models/Order');

// @desc    Get user dashboard
// @route   GET /user/dashboard
const getDashboard = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .sort('-createdAt')
      .limit(5);

    res.render('user/dashboard', {
      title: 'My Dashboard',
      orders,
      layout: 'main'
    });
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error loading dashboard');
    res.redirect('/');
  }
};

// @desc    Get user profile
// @route   GET /user/profile
const getProfile = (req, res) => {
  res.render('user/profile', {
    title: 'My Profile',
    layout: 'main'
  });
};

// @desc    Update user profile
// @route   POST /user/profile
const updateProfile = async (req, res) => {
  try {
    const { firstName, lastName, phone, street, city, state, zipCode, country } = req.body;

    const user = await User.findById(req.user._id);

    user.firstName = firstName || user.firstName;
    user.lastName = lastName || user.lastName;
    user.phone = phone || user.phone;
    user.address = {
      street: street || '',
      city: city || '',
      state: state || '',
      zipCode: zipCode || '',
      country: country || 'USA'
    };

    await user.save();

    req.flash('success', 'Profile updated successfully');
    res.redirect('/user/profile');
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error updating profile');
    res.redirect('/user/profile');
  }
};

// @desc    Get user orders
// @route   GET /user/orders
const getOrders = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 10;

    const total = await Order.countDocuments({ user: req.user._id });
    const orders = await Order.find({ user: req.user._id })
      .sort('-createdAt')
      .skip((page - 1) * limit)
      .limit(limit);

    res.render('user/orders', {
      title: 'My Orders',
      orders,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      layout: 'main'
    });
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error loading orders');
    res.redirect('/user/dashboard');
  }
};

// @desc    Get single order
// @route   GET /user/orders/:id
const getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('orderItems.product');

    if (!order || order.user.toString() !== req.user._id.toString()) {
      req.flash('error', 'Order not found');
      return res.redirect('/user/orders');
    }

    res.render('user/order-detail', {
      title: `Order #${order._id}`,
      order,
      layout: 'main'
    });
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error loading order');
    res.redirect('/user/orders');
  }
};

module.exports = {
  getDashboard,
  getProfile,
  updateProfile,
  getOrders,
  getOrder
};
