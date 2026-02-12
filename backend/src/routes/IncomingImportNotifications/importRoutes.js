const express = require('express');
const router = express.Router();
const importController = require('../controllers/importController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/alerts', authMiddleware, importController.getImportAlerts);

module.exports = router;