const express = require('express');
const router = express.Router();
const { sendWarehouseAlert } = require('../controllers/warehouseAlertController');

router.post('/send-alert', sendWarehouseAlert);

module.exports = router;