const express = require('express');
const { getUsers, getRides, getEarnings } = require('../controllers/adminController');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/users', auth, getUsers);
router.get('/rides', auth, getRides);
router.get('/earnings', auth, getEarnings);

module.exports = router;
