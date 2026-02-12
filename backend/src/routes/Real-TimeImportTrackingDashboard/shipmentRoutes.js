const express = require('express');
const router = express.Router();
const shipmentController = require('../controllers/shipmentController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/status', authMiddleware, shipmentController.getShipmentStatus);

module.exports = router;