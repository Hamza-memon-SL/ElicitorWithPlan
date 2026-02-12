const db = require('../../shared/utils/helpers');

const getImportActivity = async (req, res) => {
  try {
    const result = await db.query(
      `SELECT date, SUM(volume) as volume FROM import_activity GROUP BY date ORDER BY date ASC`
    );
    res.status(200).json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch import activity data' });
  }
};

module.exports = { getImportActivity };