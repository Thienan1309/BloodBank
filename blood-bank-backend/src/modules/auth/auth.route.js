const express = require('express');
const router = express.Router();
const authController = require('./auth.ctrl');

// API Đăng ký: POST http://localhost:5000/api/auth/register
router.post('/register', authController.register);

// API Đăng nhập: POST http://localhost:5000/api/auth/login
router.post('/login', authController.login);

module.exports = router;