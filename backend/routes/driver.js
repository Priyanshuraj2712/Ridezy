const express = require('express');
const { getRequests, acceptRide, updateStatus } = require('../controllers/driverController');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/requests', auth, getRequests);
router.post('/accept/:id', auth, acceptRide);
router.post('/status/:id', auth, updateStatus);

module.exports = router;
