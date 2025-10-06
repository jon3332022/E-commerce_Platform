const express = require('express');
const router = express.Router();
const { ensureGuest } = require('../middleware/auth');
const {
  getLogin,
  postLogin,
  getRegister,
  postRegister,
  logout
} = require('../controllers/authController');

router.get('/login', ensureGuest, getLogin);
router.post('/login', ensureGuest, postLogin);
router.get('/register', ensureGuest, getRegister);
router.post('/register', ensureGuest, postRegister);
router.get('/logout', logout);

module.exports = router;
