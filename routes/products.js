const express = require('express');
const router = express.Router();
const { getProducts, getProduct, getFeaturedProducts } = require('../controllers/productController');

// Home route - will be defined in main routes
router.get('/', getProducts);
router.get('/:id', getProduct);

module.exports = router;
