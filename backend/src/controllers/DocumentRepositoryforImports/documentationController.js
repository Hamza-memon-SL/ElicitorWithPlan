const documentationService = require('../services/documentationService');

const getImportDocuments = async (req, res, next) => {
  try {
    const documents = await documentationService.fetchDocumentation();
    res.status(200).json(documents);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getImportDocuments
};