const express = require('express');
const router = express.Router();
const importDocsController = require('../controllers/importDocsController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/import-docs', authMiddleware, importDocsController.getImportDocs);

module.exports = router;