const db = require('../config/dbConfig');

const fetchShipmentStatus = async (shipmentId) => {
  const query = 'SELECT status FROM shipments WHERE id = $1';
  const values = [shipmentId];

  try {
    const result = await db.query(query, values);
    if (result.rows.length === 0) {
      throw new Error('Shipment not found');
    }

    return { shipmentId, status: result.rows[0].status };
  } catch (error) {
    throw new Error(error.message);
  }
};

module.exports = {
  fetchShipmentStatus
};