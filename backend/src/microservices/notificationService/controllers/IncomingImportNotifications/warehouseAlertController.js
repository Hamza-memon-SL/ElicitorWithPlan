const emailService = require('../utils/emailService');

const sendWarehouseAlert = async (req, res) => {
  try {
    const { warehouseEmails, importDetails } = req.body;

    if (!warehouseEmails || !Array.isArray(warehouseEmails) || warehouseEmails.length === 0) {
      return res.status(400).json({ error: 'Warehouse email list is required and must be an array.' });
    }

    if (!importDetails || !importDetails.importId || !importDetails.eta) {
      return res.status(400).json({ error: 'Import details must include importId and eta.' });
    }

    const emailSubject = `Alert: Incoming Import [${importDetails.importId}]`;
    const emailBody = `An incoming import with ID ${importDetails.importId} is expected to arrive on ${importDetails.eta}. Please prepare accordingly.`;

    await Promise.all(
      warehouseEmails.map(email => emailService.sendEmail(email, emailSubject, emailBody))
    );

    res.status(200).json({ message: 'Warehouse alert emails sent successfully.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'An error occurred while sending warehouse alert emails.' });
  }
};

module.exports = { sendWarehouseAlert };