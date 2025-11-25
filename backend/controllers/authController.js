// backend/controllers/authController.js
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { sendOtp, verifyOtp } = require('../services/otpService');

const JWT_SECRET = process.env.JWT_SECRET || 'secret';

// existing register/login functions assumed present in your file
// Below we add OTP send & verify endpoints and helper flows

async function register(req, res) {
  try {
    const { name, email, phone, password, role, vehicle } = req.body;
    if (!phone && !email) return res.status(400).json({ error: 'Provide phone or email' });

    // keep behavior: hashed password if provided
    const hashed = password ? await bcrypt.hash(password, 10) : undefined;
    const user = new User({ name, email, phone, password: hashed, role: role || 'rider', vehicle });
    await user.save();
    res.json({ ok: true, user });
  } catch (err) { res.status(500).json({ error: err.message }); }
}

async function login(req, res) {
  try {
    const { email, phone, password } = req.body;
    // allow login by email+password or phone+password (if you stored)
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ error: 'User not found' });
    if (user.password) {
      if (!password) return res.status(400).json({ error: 'Password required' });
      const match = await bcrypt.compare(password, user.password);
      if (!match) return res.status(400).json({ error: 'Invalid credentials' });
    }
    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ ok: true, user, token });
  } catch (err) { res.status(500).json({ error: err.message }); }
}

// Send OTP endpoint
async function sendOtpController(req, res) {
  try {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ ok: false, error: 'phone is required' });
    const r = await sendOtp(phone);
    res.json({ ok: true, ...r });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}

// Verify OTP endpoint
// If `action` === 'login' we'll attempt to find existing user and return JWT
// If `action` === 'register' we'll let caller create a user after verification, OR create on verify
async function verifyOtpController(req, res) {
  try {
    const { phone, code, action = 'login' } = req.body;
    if (!phone || !code) return res.status(400).json({ ok: false, error: 'phone and code required' });

    const v = await verifyOtp(phone, code);
    if (!v.ok) return res.status(400).json({ ok: false, error: v.error || 'Invalid OTP' });

    // OTP verified. If login: find user and return token. If not found and action==='register' create user.
    let user = await User.findOne({ phone });
    if (!user && action === 'register') {
      user = new User({ phone, role: 'rider', name: `user_${phone}` });
      await user.save();
    }

    if (!user && action === 'login') {
      // no user found — the frontend might want to register next
      return res.json({ ok: true, message: 'OTP verified', user: null });
    }

    // create JWT
    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ ok: true, user, token });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}

module.exports = { register, login, sendOtpController, verifyOtpController };
