import React, { useState, useEffect } from 'react';
import apiService from '../../services/apiService';
import Chart from 'react-google-charts';

const ImportActivitiesVisualizationPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchImportActivities = async () => {
      try {
        const response = await apiService.get('/import-activities');
        const chartData = [['Month', 'Activities'], ...response.data.map(item => [item.month, item.activities])];
        setData(chartData);
      } catch (err) {
        setError('Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    fetchImportActivities();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div>
      <h2>Import Activities Visualization</h2>
      <Chart
        chartType="ColumnChart"
        data={data}
        options={{
          title: 'Monthly Import Activities',
          hAxis: { title: 'Month' },
          vAxis: { title: 'Activities' },
        }}
        width="100%"
        height="400px"
      />
    </div>
  );
};

export default ImportActivitiesVisualizationPage;