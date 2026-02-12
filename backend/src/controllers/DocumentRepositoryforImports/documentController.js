const express = require('express');
const router = express.Router();
const { getDocumentsByQueryId } = require('../services/documentService');
const responseHandler = require('../utils/responseHandler');

// Get documents for a specific query
router.get('/:queryId/documents', async (req, res) => {
  const { queryId } = req.params;

  try {
    const documents = await getDocumentsByQueryId(queryId);
    responseHandler(res, 200, documents);
  } catch (error) {
    responseHandler(res, error.statusCode || 500, null, error.message);
  }
});

module.exports = router;