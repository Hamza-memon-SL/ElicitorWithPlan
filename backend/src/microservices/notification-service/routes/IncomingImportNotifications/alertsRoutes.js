const express = require('express');
const router = express.Router();
const alertsController = require('../controllers/alertsController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/send-warehouse-alert', authMiddleware, alertsController.sendWarehouseAlert);

module.exports = router;