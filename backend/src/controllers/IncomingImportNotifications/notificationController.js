const { alertWarehouseOperators } = require('../services/alertService');

/**
 * Controller to handle sending alerts to warehouse operators.
 * @param {Object} req - HTTP request object.
 * @param {Object} res - HTTP response object.
 */
async function notifyWarehouseOperators(req, res) {
    try {
        const importDetails = req.body;

        if (!importDetails || !importDetails.name || !importDetails.expectedArrival) {
            return res.status(400).json({ success: false, message: 'Invalid import details' });
        }

        const result = await alertWarehouseOperators(importDetails);
        return res.status(200).json(result);
    } catch (error) {
        console.error('Error in notifyWarehouseOperators:', error);
        return res.status(500).json({ success: false, message: 'Failed to send alerts', error: error.message });
    }
}

module.exports = { notifyWarehouseOperators };