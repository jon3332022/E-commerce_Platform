const express = require('express');
const router = express.Router();
const { ensureAuthenticated } = require('../middleware/auth');
const {
  getDashboard,
  getProfile,
  updateProfile,
  getOrders,
  getOrder
} = require('../controllers/userController');

router.get('/dashboard', ensureAuthenticated, getDashboard);
router.get('/profile', ensureAuthenticated, getProfile);
router.post('/profile', ensureAuthenticated, updateProfile);
router.get('/orders', ensureAuthenticated, getOrders);
router.get('/orders/:id', ensureAuthenticated, getOrder);

module.exports = router;
