const queryService = require('../services/queryService');
const logger = require('../utils/logger');

const submitQuery = async (req, res) => {
  try {
    const { title, description, submittedBy } = req.body;
    if (!title || !description || !submittedBy) {
      return res.status(400).json({ message: 'Invalid query data' });
    }

    const query = await queryService.createQuery({
      title,
      description,
      submittedBy,
      status: 'Pending',
      createdAt: new Date(),
    });

    res.status(201).json(query);
  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ message: 'Error submitting query' });
  }
};

module.exports = {
  submitQuery,
};