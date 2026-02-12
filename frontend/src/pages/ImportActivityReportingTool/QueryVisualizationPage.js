import React, { useState, useEffect } from 'react';
import { getQueryVisualizationData } from '../services/apiService';
import './QueryVisualizationPage.css';

const QueryVisualizationPage = () => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getQueryVisualizationData();
        setData(response);
      } catch (err) {
        setError('Failed to load chart data');
      }
    };
    fetchData();
  }, []);

  if (error) return <div>{error}</div>;

  return (
    <div className="query-visualization-container">
      <h1>Import Query Visualization</h1>
      {data.length > 0 ? (
        <div className="chart-container">
          {/* Example: Placeholder for chart rendering logic */}
          {data.map((item, index) => (
            <div key={index} className="chart-item">
              <h2>{item.type}</h2>
              <p>{item.value}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>No data available to display</p>
      )}
    </div>
  );
};

export default QueryVisualizationPage;