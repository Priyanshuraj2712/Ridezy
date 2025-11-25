// helper to emit events via the socket instance exported by server.js
const { io } = require('../server');

function emitToRide(rideId, event, payload) {
  if (!rideId) return;
  io.to(`ride-${rideId}`).emit(event, payload);
}

function emitToRider(riderId, event, payload) {
  if (!riderId) return;
  io.emit(`location-update-${riderId}`, payload);
}

module.exports = { emitToRide, emitToRider };
