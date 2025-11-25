const Ride = require('../models/Ride');
const Earning = require('../models/Earning');
const User = require('../models/User');

/**
 * Driver endpoints:
 * - view incoming ride requests (status requested/matched)
 * - accept ride
 * - update trip status
 */

async function getRequests(req, res) {
  try {
    const rides = await Ride.find({ status: { $in: ['requested', 'matched'] } }).populate('rider driver');
    res.json({ ok: true, rides });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function acceptRide(req, res) {
  try {
    const driverId = req.user.id;
    const rideId = req.params.id;
    const ride = await Ride.findById(rideId);
    if (!ride) return res.status(404).json({ error: 'Ride not found' });
    ride.driver = driverId;
    ride.status = 'accepted';
    await ride.save();
    res.json({ ok: true, ride });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateStatus(req, res) {
  try {
    const driverId = req.user.id;
    const { status } = req.body;
    const ride = await Ride.findById(req.params.id);
    if (!ride) return res.status(404).json({ error: 'Ride not found' });

    // allowed transitions are left for frontend to enforce
    ride.status = status;

    if (status === 'completed') {
      // create earning and credit driver balance (80% payout example)
      const payout = Math.round((ride.price || 0) * 0.8);
      const earning = new Earning({ driver: driverId, ride: ride._id, amount: payout });
      await earning.save();
      await User.findByIdAndUpdate(driverId, { $inc: { balance: payout } });
    }

    await ride.save();
    res.json({ ok: true, ride });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { getRequests, acceptRide, updateStatus };
