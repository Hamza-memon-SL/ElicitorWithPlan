const emailService = require('../../../shared/utilities/emailService');

const alertController = {
  sendWarehouseAlert: async (req, res, next) => {
    try {
      const { importId, importDetails, warehouseEmail } = req.body;

      if (!importId || !importDetails || !warehouseEmail) {
        return res.status(400).send({ message: 'Missing required fields.' });
      }

      const emailContent = {
        to: warehouseEmail,
        subject: `Incoming Import Notification - ID: ${importId}`,
        body: `Please prepare for the incoming import. Details: ${JSON.stringify(importDetails)}.`
      };

      await emailService.sendEmail(emailContent);

      res.status(200).send({ message: 'Warehouse alert sent successfully.' });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = alertController;