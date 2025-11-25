const User = require('../models/User');
const Ride = require('../models/Ride');

async function getUsers(req, res) {
  try {
    const users = await User.find().select('-password');
    res.json({ ok: true, users });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getRides(req, res) {
  try {
    const rides = await Ride.find().populate('rider driver');
    res.json({ ok: true, rides });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getEarnings(req, res) {
  try {
    const drivers = await User.find({ role: 'driver' }).select('name balance');
    res.json({ ok: true, earnings: drivers });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getUsers, getRides, getEarnings };
