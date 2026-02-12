const express = require('express');
const { getQueryStatuses } = require('../controllers/queryController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/status', authMiddleware, getQueryStatuses);

module.exports = router;