import React, { useState, useEffect } from 'react';
import useFetch from '../hooks/useFetch';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';

const ImportActivityPage = () => {
  const [chartData, setChartData] = useState(null);
  const { data, loading, error } = useFetch('/api/analytics/import-activity');

  useEffect(() => {
    if (data) {
      const formattedData = {
        labels: data.map(item => item.date),
        datasets: [
          {
            label: 'Import Activity Volume',
            data: data.map(item => item.volume),
            borderColor: 'rgba(75, 192, 192, 1)',
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            borderWidth: 1,
          },
        ],
      };
      setChartData(formattedData);
    }
  }, [data]);

  if (loading) return <div>Loading data...</div>;
  if (error) return <div>Error loading data</div>;

  return (
    <div className="import-activity-page">
      <h1>Import Activity Trend</h1>
      {chartData ? (
        <Line data={chartData} />
      ) : (
        <div>No data available</div>
      )}
    </div>
  );
};

export default ImportActivityPage;