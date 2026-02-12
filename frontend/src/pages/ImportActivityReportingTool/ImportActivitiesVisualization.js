import React, { useState, useEffect } from 'react';
import apiService from '../services/apiService';
import './ImportActivitiesVisualization.css';

const ImportActivitiesVisualization = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImportData = async () => {
      try {
        const response = await apiService.get('/import-activities');
        setData(response.data);
      } catch (error) {
        console.error('Error fetching import activities:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchImportData();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="import-activities">
      <h1>Import Activities</h1>
      <table className="activities-table">
        <thead>
          <tr>
            <th>Activity</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((activity) => (
            <tr key={activity.id}>
              <td>{activity.name}</td>
              <td>{new Date(activity.date).toLocaleDateString()}</td>
              <td>{activity.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ImportActivitiesVisualization;