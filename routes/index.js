const express = require('express');
const router = express.Router();
const { getFeaturedProducts } = require('../controllers/productController');

// Home page
router.get('/', async (req, res) => {
  try {
    const featuredProducts = await getFeaturedProducts();
    
    res.render('home', {
      title: 'Welcome to E-Shop',
      featuredProducts,
      layout: 'main'
    });
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error loading home page');
    res.redirect('/products');
  }
});

module.exports = router;
