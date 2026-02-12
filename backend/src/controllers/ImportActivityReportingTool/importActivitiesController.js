const { getImportActivities } = require('../services/importActivitiesService');
const responseHandler = require('../utils/responseHandler');

exports.getImportActivities = async (req, res) => {
  try {
    const activities = await getImportActivities();
    responseHandler.success(res, activities);
  } catch (error) {
    responseHandler.error(res, error);
  }
};