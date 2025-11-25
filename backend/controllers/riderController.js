const Ride = require('../models/Ride');
const { findNearestDriver } = require('../services/matchMaking');
const { emitToRider } = require('../utils/socket');

/**
 * Rider requests a ride:
 * - save ride
 * - attempt to match nearest driver (demo)
 * - respond with ride and matched driver info (if any)
 */
async function requestRide(req, res) {
  try {
    const riderId = req.user.id;
    const { from, to, type, price, pickupLat, pickupLng } = req.body;
    const ride = new Ride({ rider: riderId, from, to, type, price, status: 'requested' });
    await ride.save();

    let match = null;
    if (pickupLat && pickupLng) {
      match = await findNearestDriver(pickupLat, pickupLng);
    }

    if (match) {
      // assign driver in demo (production: wait for driver accept)
      ride.driver = match.driver._id;
      ride.status = 'matched';
      await ride.save();

      // notify rider via socket (if riderId known)
      emitToRider(riderId, 'ride-matched', { rideId: ride._id, driver: match.driver, eta: Math.round(match.dist/1000) + ' km' });
    }

    res.json({ ok: true, ride, matched: !!match, match });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getMyRides(req, res) {
  try {
    const rides = await Ride.find({ rider: req.user.id }).populate('driver rider');
    res.json({ ok: true, rides });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { requestRide, getMyRides };
