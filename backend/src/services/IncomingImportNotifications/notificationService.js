const { sendNotification } = require('../utils/logger');

const notifyWarehouseOperators = async (queryId, importDetails) => {
  try {
    const message = `Incoming import: ${importDetails.name}. Please prepare for handling.`;
    const operators = await getWarehouseOperators();
    
    operators.forEach(operator => {
      sendNotification(operator.email, message);
    });
    
    return { success: true, message: 'Notifications sent to warehouse operators.' };
  } catch (error) {
    console.error('Error sending notifications:', error);
    throw new Error('Failed to notify warehouse operators.');
  }
};

const getWarehouseOperators = async () => {
  // Simulated static list of warehouse operators
  return [
    { email: 'operator1@logistics.com' },
    { email: 'operator2@logistics.com' }
  ];
};

module.exports = {
  notifyWarehouseOperators
};