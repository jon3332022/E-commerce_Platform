// 404 Not Found Handler
const notFound = (req, res, next) => {
  res.status(404).render('404', {
    title: 'Page Not Found',
    path: req.url
  });
};

// Global Error Handler
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Something went wrong';

  // Log error in development
  if (process.env.NODE_ENV === 'development') {
    res.status(statusCode).render('error', {
      title: 'Error',
      message: message,
      error: err,
      stack: err.stack
    });
  } else {
    // Don't leak error details in production
    res.status(statusCode).render('error', {
      title: 'Error',
      message: statusCode === 500 ? 'Internal Server Error' : message,
      error: {},
      stack: ''
    });
  }
};

module.exports = {
  notFound,
  errorHandler
};
