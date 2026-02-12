const shipmentService = require('../services/shipmentStatusService');
const responseHandler = require('../utils/responseHandler');

const getShipmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const status = await shipmentService.fetchShipmentStatus(id);
    responseHandler.success(res, status);
  } catch (error) {
    responseHandler.error(res, error);
  }
};

module.exports = {
  getShipmentStatus
};