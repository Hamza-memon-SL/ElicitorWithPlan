import React, { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import apiService from '../../services/apiService';

const ImportActivityChart = () => {
  const [chartData, setChartData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImportData = async () => {
      try {
        const response = await apiService.get('/import-activity');
        const data = response.data;
        setChartData({
          labels: data.map(item => item.month),
          datasets: [
            {
              label: 'Import Activities',
              data: data.map(item => item.activityCount),
              backgroundColor: 'rgba(75, 192, 192, 0.6)',
              borderColor: 'rgba(75, 192, 192, 1)',
              borderWidth: 1,
            },
          ],
        });
      } catch (error) {
        console.error('Error fetching import activity data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchImportData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (!chartData) return <div>No data available</div>;

  return (
    <div style={{ width: '100%', maxWidth: '600px', margin: 'auto' }}>
      <h2>Import Activities Overview</h2>
      <Bar data={chartData} options={{ maintainAspectRatio: false }} />
    </div>
  );
};

export default ImportActivityChart;
