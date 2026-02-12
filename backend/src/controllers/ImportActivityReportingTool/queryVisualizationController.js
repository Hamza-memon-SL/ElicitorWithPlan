const queryService = require('../services/queryService');

const getQueryVisualizationData = async (req, res) => {
  try {
    const data = await queryService.getQueryStats();
    res.status(200).json(data);
  } catch (error) {
    console.error('Error fetching visualization data:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = {
  getQueryVisualizationData,
};