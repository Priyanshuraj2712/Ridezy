const { createRazorpayOrder, createStripePaymentIntent } = require('../services/paymentService');

async function createRazorpayOrderController(req, res) {
  try {
    const { amount } = req.body;
    const r = await createRazorpayOrder(amount);
    if (!r.ok) return res.status(500).json({ error: r.error });
    res.json({ ok: true, order: r.order });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function createStripeIntentController(req, res) {
  try {
    const { amount } = req.body;
    const r = await createStripePaymentIntent(amount);
    if (!r.ok) return res.status(500).json({ error: r.error });
    res.json({ ok: true, intent: r.intent });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { createRazorpayOrderController, createStripeIntentController };
