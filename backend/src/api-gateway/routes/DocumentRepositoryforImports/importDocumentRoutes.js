const express = require('express');
const router = express.Router();

// Mock data for demonstration purposes
const mockDocuments = [
  { id: 1, title: 'Import Regulations 2023', url: '/files/doc1.pdf' },
  { id: 2, title: 'Compliance Checklist', url: '/files/doc2.pdf' },
  { id: 3, title: 'Customs Guidelines', url: '/files/doc3.pdf' }
];

router.get('/api/import-documents', (req, res) => {
  res.status(200).json(mockDocuments);
});

module.exports = router;