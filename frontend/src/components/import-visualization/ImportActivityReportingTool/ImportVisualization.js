import React, { useState, useEffect } from 'react';
import { fetchImportData } from '../../services/apiService';
import './ImportVisualization.css';

const ImportVisualization = () => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const response = await fetchImportData();
        setData(response);
      } catch (err) {
        setError('Failed to load import data.');
      }
    };

    loadData();
  }, []);

  return (
    <div className="import-visualization">
      <h2>Import Visualization</h2>
      {error ? (
        <p className="error">{error}</p>
      ) : (
        <table className="visualization-table">
          <thead>
            <tr>
              <th>Import ID</th>
              <th>Commodity</th>
              <th>Quantity</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.commodity}</td>
                <td>{item.quantity}</td>
                <td>{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ImportVisualization;