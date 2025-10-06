// Middleware to check if user is authenticated
const ensureAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  req.flash('error', 'Please log in to access this page');
  res.redirect('/auth/login');
};

// Middleware to check if user is guest (not authenticated)
const ensureGuest = (req, res, next) => {
  if (!req.isAuthenticated()) {
    return next();
  }
  res.redirect('/');
};

// Middleware to check if user is admin
const ensureAdmin = (req, res, next) => {
  if (req.isAuthenticated() && req.user.role === 'admin') {
    return next();
  }
  req.flash('error', 'You do not have permission to access this page');
  res.redirect('/');
};

// Middleware to set local variables for all views
const setLocals = (req, res, next) => {
  res.locals.user = req.user || null;
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.isAuthenticated = req.isAuthenticated();
  res.locals.isAdmin = req.isAuthenticated() && req.user && req.user.role === 'admin';
  next();
};

module.exports = {
  ensureAuthenticated,
  ensureGuest,
  ensureAdmin,
  setLocals
};
