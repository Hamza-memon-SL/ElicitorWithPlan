import React, { useEffect, useState } from 'react';
import apiService from '../../services/apiService';
import { Bar } from 'react-chartjs-2';

const ImportActivityAnalyticsPage = () => {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await apiService.get('/analytics/import-activity');
        const formattedData = {
          labels: response.data.map(item => item.month),
          datasets: [
            {
              label: 'Import Volumes',
              data: response.data.map(item => item.volume),
              backgroundColor: 'rgba(75, 192, 192, 0.6)',
            },
          ],
        };
        setChartData(formattedData);
      } catch (error) {
        console.error('Failed to fetch import activity analytics:', error);
      }
    }

    fetchData();
  }, []);

  return (
    <div>
      <h1>Import Activity Analytics</h1>
      {chartData ? (
        <Bar data={chartData} />
      ) : (
        <p>Loading import activity analytics...</p>
      )}
    </div>
  );
};

export default ImportActivityAnalyticsPage;