const express = require('express');
const router = express.Router();
const { getAllShipmentStatuses } = require('../controllers/shipmentController');

// Route to fetch all shipment statuses
router.get('/status', getAllShipmentStatuses);

module.exports = router;