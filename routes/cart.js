const express = require('express');
const router = express.Router();
const { ensureAuthenticated } = require('../middleware/auth');
const {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
} = require('../controllers/cartController');

router.get('/', ensureAuthenticated, getCart);
router.post('/add/:productId', ensureAuthenticated, addToCart);
router.post('/update/:productId', ensureAuthenticated, updateCartItem);
router.post('/remove/:productId', ensureAuthenticated, removeFromCart);
router.post('/clear', ensureAuthenticated, clearCart);

module.exports = router;
