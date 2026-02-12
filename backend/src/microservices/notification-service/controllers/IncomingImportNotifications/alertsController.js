const notificationService = require('../services/emailService');

const sendWarehouseAlert = async (req, res) => {
  const { warehouseOperators, importDetails } = req.body;

  if (!warehouseOperators || !importDetails) {
    return res.status(400).json({ message: 'Warehouse operators and import details are required.' });
  }

  try {
    const alertMessages = warehouseOperators.map(operator => ({
      email: operator.email,
      subject: `Alert: Incoming Import - ${importDetails.title}`,
      body: `Hello ${operator.name},\n\nPlease prepare for the incoming import with the following details:\n\nDescription: ${importDetails.description}\nExpected Arrival Date: ${importDetails.arrivalDate}\n\nThank you.`,
    }));

    await Promise.all(alertMessages.map(notificationService.sendEmail));

    res.status(200).json({ message: 'Alerts sent successfully.' });
  } catch (error) {
    console.error('Error sending alerts:', error.message);
    res.status(500).json({ message: 'Failed to send alerts.' });
  }
};

module.exports = {
  sendWarehouseAlert,
};