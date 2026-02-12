const queryService = require('../services/queryService');

const createQuery = async (req, res) => {
  try {
    const { title, description, userId } = req.body;
    if (!title || !description || !userId) {
      return res.status(400).send({ message: 'Missing required fields.' });
    }
    const query = await queryService.createQuery({ title, description, userId });
    res.status(201).send({ message: 'Query created successfully.', data: query });
  } catch (error) {
    console.error('Error creating query:', error);
    res.status(500).send({ message: 'Failed to create query.' });
  }
};

module.exports = {
  createQuery
};