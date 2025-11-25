// backend/routes/auth.js
const express = require('express');
const router = express.Router();
const { register, login, sendOtpController, verifyOtpController } = require('../controllers/authController');

// existing
router.post('/register', register);
router.post('/login', login);

// new OTP endpoints
router.post('/send-otp', sendOtpController);
router.post('/verify-otp', verifyOtpController);

module.exports = router;
