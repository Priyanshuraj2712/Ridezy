/**
 * Payment service scaffold for Razorpay / Stripe.
 * Configure keys in .env and implement server-side order creation & webhooks.
 */

const Razorpay = require('razorpay');
const Stripe = require('stripe');

let razorpay = null;
if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
  razorpay = new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET });
}
const stripe = process.env.STRIPE_SECRET ? Stripe(process.env.STRIPE_SECRET) : null;

async function createRazorpayOrder(amount, currency = 'INR') {
  if (!razorpay) return { ok: false, error: 'Razorpay not configured' };
  const order = await razorpay.orders.create({ amount, currency, receipt: `rcpt_${Date.now()}` });
  return { ok: true, order };
}

async function createStripePaymentIntent(amount, currency = 'INR') {
  if (!stripe) return { ok: false, error: 'Stripe not configured' };
  const intent = await stripe.paymentIntents.create({ amount, currency: currency === 'INR' ? 'inr' : currency, amount_to_capture: amount });
  return { ok: true, intent };
}

module.exports = { createRazorpayOrder, createStripePaymentIntent };
