const queryService = require('../services/queryService');

const getImportAnalytics = async (req, res, next) => {
  try {
    const totalQueries = await queryService.getTotalQueryCount();
    const resolvedQueries = await queryService.getResolvedQueryCount();
    const pendingQueries = totalQueries - resolvedQueries;

    return res.status(200).json({
      totalQueries,
      resolvedQueries,
      pendingQueries
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getImportAnalytics
};