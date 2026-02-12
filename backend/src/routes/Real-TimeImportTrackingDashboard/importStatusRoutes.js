const express = require('express');
const router = express.Router();
const { getImportStatuses } = require('../controllers/importStatusController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/api/import-status', authMiddleware, getImportStatuses);

module.exports = router;