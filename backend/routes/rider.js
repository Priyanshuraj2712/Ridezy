const express = require('express');
const { requestRide, getMyRides } = require('../controllers/riderController');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/request', auth, requestRide);
router.get('/myrides', auth, getMyRides);

module.exports = router;
