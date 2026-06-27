const express = require('express');
const router = express.Router();
const donorController = require('./donor.ctrl');
const verifyToken = require('../../middlewares/auth.middleware');

// API Tạo/Cập nhật hồ sơ: Chèn verifyToken vào giữa để bảo vệ route này
router.post('/profile', verifyToken, donorController.addOrUpdateProfile);
router.get('/search', verifyToken, donorController.searchProfile);
router.get('/profile', verifyToken, donorController.getMyProfile);
module.exports = router;