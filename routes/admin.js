const express = require('express');
const router = express.Router();
const { ensureAdmin } = require('../middleware/auth');
const {
  getDashboard,
  getProducts,
  getCreateProduct,
  createProduct,
  getEditProduct,
  updateProduct,
  deleteProduct,
  getOrders,
  updateOrderStatus
} = require('../controllers/adminController');

router.get('/dashboard', ensureAdmin, getDashboard);

// Product routes
router.get('/products', ensureAdmin, getProducts);
router.get('/products/create', ensureAdmin, getCreateProduct);
router.post('/products', ensureAdmin, createProduct);
router.get('/products/:id/edit', ensureAdmin, getEditProduct);
router.post('/products/:id', ensureAdmin, updateProduct);
router.post('/products/:id/delete', ensureAdmin, deleteProduct);

// Order routes
router.get('/orders', ensureAdmin, getOrders);
router.post('/orders/:id/status', ensureAdmin, updateOrderStatus);

module.exports = router;
