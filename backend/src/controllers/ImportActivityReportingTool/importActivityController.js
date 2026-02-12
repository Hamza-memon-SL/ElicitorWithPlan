const db = require('../config/dbConfig');

const getImportActivity = async (req, res) => {
  try {
    const query = `
      SELECT MONTH(createdAt) AS month, COUNT(*) AS activityCount
      FROM import_queries
      GROUP BY MONTH(createdAt)
      ORDER BY MONTH(createdAt);
    `;
    const [results] = await db.execute(query);
    res.status(200).json(results.map(item => ({
      month: item.month,
      activityCount: item.activityCount
    })));
  } catch (error) {
    console.error('Error fetching import activity:', error);
    res.status(500).json({ message: 'Server error occurred' });
  }
};

module.exports = { getImportActivity };
