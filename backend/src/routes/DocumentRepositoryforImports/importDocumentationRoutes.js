const express = require('express');
const router = express.Router();
const path = require('path');
const fs = require('fs');

router.get('/import-documents', async (req, res) => {
  try {
    const documentsDir = path.join(__dirname, '../../data/import-documents');
    const files = fs.readdirSync(documentsDir);
    const documents = files.map(file => ({
      id: file.replace(/\.[^/.]+$/, ''),
      name: file,
      url: `/data/import-documents/${file}`
    }));
    res.status(200).json(documents);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to retrieve documents' });
  }
});

module.exports = router;