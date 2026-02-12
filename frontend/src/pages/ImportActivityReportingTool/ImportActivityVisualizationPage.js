import React, { useEffect, useState } from 'react';
import { fetchImportStatistics } from '../services/apiClient';
import Layout from '../layout/Layout';
import './ImportActivityVisualizationPage.css';

const ImportActivityVisualizationPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getData = async () => {
      try {
        const stats = await fetchImportStatistics();
        setData(stats);
      } catch (err) {
        setError('Failed to load data');
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <Layout>
      <div className="import-activity-visualization">
        <h1>Import Activity</h1>
        {data && (
          <ul>
            {data.map((item, idx) => (
              <li key={idx}>{item.name}: {item.value}</li>
            ))}
          </ul>
        )}
      </div>
    </Layout>
  );
};

export default ImportActivityVisualizationPage;