/**
 * Very simple matchmaking: chooses the nearest driver from activeDrivers (in-memory).
 * For production:
 *  - maintain driver locations in DB with geospatial index
 *  - filter by availability, acceptance rate, etc.
 */

const { activeDrivers } = require('../server');
const User = require('../models/User');

function distanceMeters(lat1, lon1, lat2, lon2) {
  function rad(x) { return x * Math.PI / 180; }
  const R = 6378137; // Earth radius
  const dLat = rad(lat2 - lat1);
  const dLon = rad(lon2 - lon1);
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

async function findNearestDriver(lat, lng) {
  // activeDrivers: driverId -> { lat, lng, socketId }
  let best = null;
  for (const id in activeDrivers) {
    const d = activeDrivers[id];
    if (!d.lat || !d.lng) continue;
    const dist = distanceMeters(lat, lng, d.lat, d.lng);
    if (!best || dist < best.dist) best = { driverId: id, dist, socketId: d.socketId, lat: d.lat, lng: d.lng, updatedAt: d.updatedAt };
  }
  if (!best) return null;
  // fetch driver user record
  const driverUser = await User.findById(best.driverId).select('-password');
  return { driver: driverUser, dist: best.dist, socketId: best.socketId, lat: best.lat, lng: best.lng };
}

module.exports = { findNearestDriver };
