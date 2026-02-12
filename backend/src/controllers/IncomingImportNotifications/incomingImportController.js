const notificationService = require('../services/notificationService');
const responseHandler = require('../utils/responseHandler');

const sendAlert = async (req, res) => {
  try {
    const { importDetails } = req.body;

    if (!importDetails || !importDetails.warehouseId || !importDetails.importDate) {
      return responseHandler.badRequest(res, 'Missing required import details');
    }

    await notificationService.sendWarehouseAlert(importDetails);
    responseHandler.success(res, 'Alert sent successfully');
  } catch (error) {
    console.error('Error sending import alert:', error);
    responseHandler.error(res, 'Failed to send alert');
  }
};

module.exports = { sendAlert };