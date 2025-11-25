const express = require('express');
const { createRazorpayOrderController, createStripeIntentController } = require('../controllers/paymentController');
const router = express.Router();

router.post('/create-order-razorpay', createRazorpayOrderController);
router.post('/create-intent-stripe', createStripeIntentController);

module.exports = router;
