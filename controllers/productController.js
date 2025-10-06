const Product = require('../models/Product');
const Cart = require('../models/Cart');

// @desc    Get all products with filtering and pagination
// @route   GET /products
const getProducts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const category = req.query.category;
    const search = req.query.search;
    const sort = req.query.sort || '-createdAt';

    let query = { isActive: true };

    // Filter by category
    if (category && category !== 'all') {
      query.category = category;
    }

    // Search functionality
    if (search) {
      query.$text = { $search: search };
    }

    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit);

    const categories = await Product.distinct('category');

    res.render('products/index', {
      title: 'Products',
      products,
      categories,
      currentCategory: category || 'all',
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      search: search || '',
      layout: 'main'
    });
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error loading products');
    res.redirect('/');
  }
};

// @desc    Get single product
// @route   GET /products/:id
const getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product || !product.isActive) {
      req.flash('error', 'Product not found');
      return res.redirect('/products');
    }

    // Get related products (same category)
    const relatedProducts = await Product.find({
      category: product.category,
      _id: { $ne: product._id },
      isActive: true
    }).limit(4);

    res.render('products/detail', {
      title: product.name,
      product,
      relatedProducts,
      layout: 'main'
    });
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error loading product');
    res.redirect('/products');
  }
};

// @desc    Get featured products for home page
const getFeaturedProducts = async () => {
  try {
    return await Product.find({ featured: true, isActive: true }).limit(8);
  } catch (error) {
    console.error(error);
    return [];
  }
};

module.exports = {
  getProducts,
  getProduct,
  getFeaturedProducts
};
