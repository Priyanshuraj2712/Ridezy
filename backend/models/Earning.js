const mongoose = require('mongoose');

const earningSchema = new mongoose.Schema({
  driver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  ride: { type: mongoose.Schema.Types.ObjectId, ref: 'Ride', required: true },
  amount: { type: Number, required: true },
  paid: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Earning', earningSchema);
