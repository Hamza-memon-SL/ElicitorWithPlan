const queryService = require('../services/queryService');

const submitImportQuery = async (req, res, next) => {
  try {
    const { queryTitle, queryDetails } = req.body;
    if (!queryTitle || !queryDetails) {
      return res.status(400).json({ message: 'Both query title and details are required.' });
    }

    const newQuery = await queryService.createQuery({
      title: queryTitle,
      details: queryDetails,
      submittedBy: req.user.id,
    });

    res.status(201).json({
      message: 'Query submitted successfully.',
      query: newQuery,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitImportQuery,
};