const express = require('express');
const router = express.Router();
const { notifyWarehouseOperators } = require('../services/alertService');

router.post('/warehouse', async (req, res) => {
  try {
    const { importDetails } = req.body;
    if (!importDetails) {
      return res.status(400).json({ message: 'Missing import details' });
    }

    await notifyWarehouseOperators(importDetails);
    res.status(200).json({ message: 'Warehouse operators alerted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error alerting warehouse operators' });
  }
});

module.exports = router;