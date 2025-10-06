const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// @desc    Get checkout page
// @route   GET /checkout
const getCheckout = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');

    if (!cart || cart.items.length === 0) {
      req.flash('error', 'Your cart is empty');
      return res.redirect('/cart');
    }

    // Calculate totals
    let subtotal = 0;
    cart.items.forEach(item => {
      subtotal += item.product.price * item.quantity;
    });

    const tax = subtotal * 0.08;
    const shipping = subtotal > 50 ? 0 : 9.99;
    const total = subtotal + tax + shipping;

    res.render('checkout/index', {
      title: 'Checkout',
      cart,
      subtotal: subtotal.toFixed(2),
      tax: tax.toFixed(2),
      shipping: shipping.toFixed(2),
      total: total.toFixed(2),
      stripePublicKey: process.env.STRIPE_PUBLISHABLE_KEY,
      layout: 'main'
    });
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error loading checkout');
    res.redirect('/cart');
  }
};

// @desc    Process order
// @route   POST /checkout/process
const processOrder = async (req, res) => {
  try {
    const { shippingAddress, paymentMethodId } = req.body;

    const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ success: false, message: 'Cart is empty' });
    }

    // Calculate totals
    let itemsPrice = 0;
    const orderItems = cart.items.map(item => {
      const itemTotal = item.product.price * item.quantity;
      itemsPrice += itemTotal;
      return {
        product: item.product._id,
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
        image: item.product.image
      };
    });

    const taxPrice = itemsPrice * 0.08;
    const shippingPrice = itemsPrice > 50 ? 0 : 9.99;
    const totalPrice = itemsPrice + taxPrice + shippingPrice;

    // Create Stripe payment intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(totalPrice * 100), // Convert to cents
      currency: 'usd',
      payment_method: paymentMethodId,
      confirm: true,
      automatic_payment_methods: {
        enabled: true,
        allow_redirects: 'never'
      },
      metadata: {
        userId: req.user._id.toString()
      }
    });

    // Create order
    const order = await Order.create({
      user: req.user._id,
      orderItems,
      shippingAddress,
      paymentMethod: 'stripe',
      paymentResult: {
        id: paymentIntent.id,
        status: paymentIntent.status,
        email_address: req.user.email
      },
      itemsPrice,
      taxPrice,
      shippingPrice,
      totalPrice,
      isPaid: paymentIntent.status === 'succeeded',
      paidAt: paymentIntent.status === 'succeeded' ? Date.now() : null,
      status: 'processing'
    });

    // Update product stock
    for (const item of cart.items) {
      await Product.findByIdAndUpdate(item.product._id, {
        $inc: { stock: -item.quantity }
      });
    }

    // Clear cart
    cart.items = [];
    await cart.save();

    res.json({ 
      success: true, 
      orderId: order._id,
      message: 'Order placed successfully' 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error processing order' 
    });
  }
};

// @desc    Get order confirmation
// @route   GET /checkout/success/:orderId
const getOrderSuccess = async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId).populate('orderItems.product');

    if (!order || order.user.toString() !== req.user._id.toString()) {
      req.flash('error', 'Order not found');
      return res.redirect('/');
    }

    res.render('checkout/success', {
      title: 'Order Confirmed',
      order,
      layout: 'main'
    });
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error loading order');
    res.redirect('/');
  }
};

module.exports = {
  getCheckout,
  processOrder,
  getOrderSuccess
};
