const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');

router.get('/import-documentation', authMiddleware(['compliance-officer']), async (req, res) => {
  try {
    const documents = [
      { title: 'Import Guidelines', url: 'https://example.com/import-guidelines.pdf' },
      { title: 'Customs Compliance Checklist', url: 'https://example.com/customs-checklist.pdf' }
    ];
    res.json({ documents });
  } catch (error) {
    console.error('Error fetching import documentation:', error);
    res.status(500).json({ error: 'Failed to fetch documentation' });
  }
});

module.exports = router;