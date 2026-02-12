const express = require('express');
const axios = require('axios');
const router = express.Router();

router.get('/api/shipments/status', async (req, res) => {
  try {
    // Simulate fetching shipment status from QueryService
    const shipmentStatusResponse = await axios.get(process.env.QUERY_SERVICE_BASE_URL + '/shipments/status');
    res.status(200).json(shipmentStatusResponse.data);
  } catch (error) {
    console.error('Error fetching shipment status:', error.message);
    res.status(500).json({ error: 'Failed to fetch shipment status' });
  }
});

module.exports = router;