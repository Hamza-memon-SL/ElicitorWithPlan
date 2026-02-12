const { sendNotification } = require('../utils/responseHandler');
const userModel = require('../models/userModel');

/**
 * Sends alerts to warehouse operators about incoming imports.
 * @param {Object} importDetails - Details of the incoming import.
 */
async function alertWarehouseOperators(importDetails) {
    try {
        // Fetch all warehouse operators from the user model
        const operators = await userModel.find({ role: 'warehouse-operator' });
        const notifications = operators.map(operator => {
            return {
                userId: operator._id,
                message: `New incoming import: ${importDetails.name} expected at ${importDetails.expectedArrival}`
            };
        });

        // Send notifications to all operators
        await Promise.all(notifications.map(notif => sendNotification(notif)));

        return { success: true, message: 'Alerts sent to warehouse operators' };
    } catch (error) {
        console.error('Error sending alerts to warehouse operators:', error);
        throw error;
    }
}

module.exports = { alertWarehouseOperators };