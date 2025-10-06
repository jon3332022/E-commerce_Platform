const Cart = require('../models/Cart');
const Product = require('../models/Product');

// @desc    Get cart
// @route   GET /cart
const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id }).populate('items.product');

    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    // Calculate totals
    let subtotal = 0;
    const cartItems = cart.items.map(item => {
      const itemTotal = item.product.price * item.quantity;
      subtotal += itemTotal;
      return {
        product: item.product,
        quantity: item.quantity,
        total: itemTotal
      };
    });

    const tax = subtotal * 0.08; // 8% tax
    const shipping = subtotal > 50 ? 0 : 9.99; // Free shipping over $50
    const total = subtotal + tax + shipping;

    res.render('cart/index', {
      title: 'Shopping Cart',
      cartItems,
      subtotal: subtotal.toFixed(2),
      tax: tax.toFixed(2),
      shipping: shipping.toFixed(2),
      total: total.toFixed(2),
      layout: 'main'
    });
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error loading cart');
    res.redirect('/');
  }
};

// @desc    Add item to cart
// @route   POST /cart/add/:productId
const addToCart = async (req, res) => {
  try {
    const { quantity } = req.body;
    const productId = req.params.productId;

    const product = await Product.findById(productId);

    if (!product) {
      req.flash('error', 'Product not found');
      return res.redirect('/products');
    }

    if (product.stock < quantity) {
      req.flash('error', 'Not enough stock available');
      return res.redirect(`/products/${productId}`);
    }

    let cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    // Check if product already in cart
    const existingItemIndex = cart.items.findIndex(
      item => item.product.toString() === productId
    );

    if (existingItemIndex > -1) {
      // Update quantity
      cart.items[existingItemIndex].quantity += parseInt(quantity);
    } else {
      // Add new item
      cart.items.push({ product: productId, quantity: parseInt(quantity) });
    }

    await cart.save();

    req.flash('success', 'Product added to cart');
    res.redirect('/cart');
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error adding to cart');
    res.redirect('/products');
  }
};

// @desc    Update cart item quantity
// @route   POST /cart/update/:productId
const updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    const productId = req.params.productId;

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      return res.json({ success: false, message: 'Cart not found' });
    }

    const itemIndex = cart.items.findIndex(
      item => item.product.toString() === productId
    );

    if (itemIndex > -1) {
      if (quantity <= 0) {
        cart.items.splice(itemIndex, 1);
      } else {
        cart.items[itemIndex].quantity = parseInt(quantity);
      }
      await cart.save();
      return res.json({ success: true, message: 'Cart updated' });
    }

    res.json({ success: false, message: 'Item not found in cart' });
  } catch (error) {
    console.error(error);
    res.json({ success: false, message: 'Error updating cart' });
  }
};

// @desc    Remove item from cart
// @route   DELETE /cart/remove/:productId
const removeFromCart = async (req, res) => {
  try {
    const productId = req.params.productId;

    const cart = await Cart.findOne({ user: req.user._id });

    if (!cart) {
      req.flash('error', 'Cart not found');
      return res.redirect('/cart');
    }

    cart.items = cart.items.filter(
      item => item.product.toString() !== productId
    );

    await cart.save();

    req.flash('success', 'Item removed from cart');
    res.redirect('/cart');
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error removing item');
    res.redirect('/cart');
  }
};

// @desc    Clear cart
// @route   POST /cart/clear
const clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user._id });

    if (cart) {
      cart.items = [];
      await cart.save();
    }

    req.flash('success', 'Cart cleared');
    res.redirect('/cart');
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error clearing cart');
    res.redirect('/cart');
  }
};

// Get cart item count (for navbar)
const getCartCount = async (userId) => {
  try {
    const cart = await Cart.findOne({ user: userId });
    return cart ? cart.getItemCount() : 0;
  } catch (error) {
    return 0;
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
  getCartCount
};
