const mongoose = require('mongoose');

const rideSchema = new mongoose.Schema({
  rider: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  driver: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  from: { type: String },
  to: { type: String },
  type: { type: String },
  price: { type: Number },
  status: { type: String, enum: ['requested','matched','accepted','ongoing','arrived','completed','cancelled'], default: 'requested' },
  eta: { type: String },
  distance: { type: Number } // meters
}, { timestamps: true });

module.exports = mongoose.model('Ride', rideSchema);
