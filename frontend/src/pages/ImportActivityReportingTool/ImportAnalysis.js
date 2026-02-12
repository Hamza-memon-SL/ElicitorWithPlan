import React, { useState, useEffect } from 'react';
import { fetchImportData } from '../services/queryService';
import "../../assets/css/style.css";

const ImportAnalysis = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await fetchImportData();
        setData(response);
      } catch (err) {
        setError('Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []);

  if (loading) return <div>Loading analysis...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="analysis-page">
      <h1>Import Analysis</h1>
      <table className="analysis-table">
        <thead>
          <tr>
            <th>Query ID</th>
            <th>Status</th>
            <th>Created At</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.status}</td>
              <td>{item.createdAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ImportAnalysis;