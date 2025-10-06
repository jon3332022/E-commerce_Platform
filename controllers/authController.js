const passport = require('passport');
const User = require('../models/User');

// @desc    Show login page
// @route   GET /auth/login
const getLogin = (req, res) => {
  res.render('auth/login', {
    title: 'Login',
    layout: 'auth'
  });
};

// @desc    Process login
// @route   POST /auth/login
const postLogin = (req, res, next) => {
  passport.authenticate('local', {
    successRedirect: req.session.returnTo || '/',
    failureRedirect: '/auth/login',
    failureFlash: true
  })(req, res, next);
  
  if (req.session.returnTo) {
    delete req.session.returnTo;
  }
};

// @desc    Show register page
// @route   GET /auth/register
const getRegister = (req, res) => {
  res.render('auth/register', {
    title: 'Register',
    layout: 'auth'
  });
};

// @desc    Process registration
// @route   POST /auth/register
const postRegister = async (req, res) => {
  try {
    const { email, password, password2, firstName, lastName } = req.body;

    // Validation
    if (!email || !password || !firstName || !lastName) {
      req.flash('error', 'Please fill in all fields');
      return res.redirect('/auth/register');
    }

    if (password !== password2) {
      req.flash('error', 'Passwords do not match');
      return res.redirect('/auth/register');
    }

    if (password.length < 6) {
      req.flash('error', 'Password must be at least 6 characters');
      return res.redirect('/auth/register');
    }

    // Check if user exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      req.flash('error', 'Email already registered');
      return res.redirect('/auth/register');
    }

    // Create user
    const user = await User.create({
      email,
      password,
      firstName,
      lastName
    });

    // Log in the user
    req.login(user, (err) => {
      if (err) {
        console.error(err);
        req.flash('error', 'Error logging in');
        return res.redirect('/auth/login');
      }
      req.flash('success', 'Registration successful! Welcome!');
      res.redirect('/');
    });
  } catch (error) {
    console.error(error);
    req.flash('error', 'Error creating account');
    res.redirect('/auth/register');
  }
};

// @desc    Logout user
// @route   GET /auth/logout
const logout = (req, res) => {
  req.logout((err) => {
    if (err) {
      console.error(err);
    }
    req.flash('success', 'You have been logged out');
    res.redirect('/');
  });
};

module.exports = {
  getLogin,
  postLogin,
  getRegister,
  postRegister,
  logout
};
