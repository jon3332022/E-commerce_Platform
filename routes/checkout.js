const express = require('express');
const router = express.Router();
const { ensureAuthenticated } = require('../middleware/auth');
const {
  getCheckout,
  processOrder,
  getOrderSuccess
} = require('../controllers/orderController');

router.get('/', ensureAuthenticated, getCheckout);
router.post('/process', ensureAuthenticated, processOrder);
router.get('/success/:orderId', ensureAuthenticated, getOrderSuccess);

module.exports = router;
