const shipments = [
  { id: 'SH123', status: 'In Transit', eta: '2023-10-15' },
  { id: 'SH124', status: 'Delivered', eta: '2023-10-10' },
  { id: 'SH125', status: 'Pending Customs', eta: '2023-10-20' }
];

exports.getShipmentStatus = (req, res) => {
  try {
    res.status(200).json(shipments);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch shipment status.' });
  }
};