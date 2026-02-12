const express = require('express');
const { createQuery } = require('../controllers/queryController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Route to handle query submissions
router.post('/queries', authMiddleware, createQuery);

module.exports = router;