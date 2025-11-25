require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const path = require('path');

const authRoutes = require('./routes/auth');
const riderRoutes = require('./routes/rider');
const driverRoutes = require('./routes/driver');
const adminRoutes = require('./routes/admin');
const paymentRoutes = require('./routes/payment');

const app = express();

// Allow frontend origin from env (if set)
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || '*';
app.use(cors({ origin: FRONTEND_ORIGIN }));
app.use(express.json());

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/riders', riderRoutes);
app.use('/api/drivers', driverRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/payments', paymentRoutes);

// create HTTP server (for socket.io)
const server = http.createServer(app);

const { Server } = require('socket.io');
const io = new Server(server, {
  cors: { origin: FRONTEND_ORIGIN }
});

// Simple in-memory driver presence store (demo only)
const activeDrivers = {}; // driverId -> { socketId, lat, lng, updatedAt }

io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id);

  socket.on('driver-join', (payload) => {
    // payload: { driverId }
    if (!payload || !payload.driverId) return;
    activeDrivers[payload.driverId] = activeDrivers[payload.driverId] || {};
    activeDrivers[payload.driverId].socketId = socket.id;
    activeDrivers[payload.driverId].updatedAt = Date.now();
    console.log('Driver joined (realtime):', payload.driverId);
  });

  socket.on('driver-location', (data) => {
    /**
     * data: { driverId, riderId, lat, lng, speed?, heading? }
     * - We broadcast location updates to the rider channel `location-update-<riderId>`
     * - You can change this to rooms per ride
     */
    try {
      const { driverId, riderId, lat, lng } = data;
      if (driverId) {
        activeDrivers[driverId] = { ...(activeDrivers[driverId]||{}), lat, lng, socketId: activeDrivers[driverId]?.socketId, updatedAt: Date.now() };
      }
      if (riderId) {
        io.emit(`location-update-${riderId}`, { driverId, lat, lng, ts: Date.now() });
      } else if (driverId) {
        // broadcast to driver-specific channel (optional)
        io.emit(`driver-location-${driverId}`, { driverId, lat, lng });
      }
    } catch (e) {
      console.error('Error handling driver-location:', e);
    }
  });

  socket.on('join-ride-room', ({ rideId, userId }) => {
    // convenience: join socket.io room for a ride
    if (rideId) {
      socket.join(`ride-${rideId}`);
    }
  });

  socket.on('disconnect', () => {
    // remove driver by socketId
    for (const d in activeDrivers) {
      if (activeDrivers[d].socketId === socket.id) {
        delete activeDrivers[d];
        console.log('Driver disconnected and removed:', d);
      }
    }
  });
});

// Expose io and activeDrivers for controllers/services
module.exports.io = io;
module.exports.activeDrivers = activeDrivers;

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI, { })
  .then(() => {
    console.log('MongoDB connected');
    server.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });
