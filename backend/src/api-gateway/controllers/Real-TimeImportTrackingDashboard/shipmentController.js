const shipments = [
  { id: 'S001', status: 'In Transit', estimatedDelivery: '2023-11-10' },
  { id: 'S002', status: 'Delivered', estimatedDelivery: '2023-11-05' },
  { id: 'S003', status: 'Pending', estimatedDelivery: '2023-11-15' },
];

const getShipmentStatus = (req, res) => {
  try {
    res.status(200).json(shipments);
  } catch (error) {
    console.error('Error fetching shipment statuses:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports = { getShipmentStatus };