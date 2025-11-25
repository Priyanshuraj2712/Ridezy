const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String, index: true, sparse: true },
  phone: { type: String, index: true, sparse: true },
  password: { type: String }, // hashed
  role: { type: String, enum: ['rider', 'driver', 'admin'], required: true },
  vehicle: {
    model: String,
    number: String,
    rcUrl: String
  },
  balance: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
