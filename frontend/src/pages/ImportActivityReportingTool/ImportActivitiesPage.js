import React, { useEffect, useState } from 'react';
import apiService from '../services/apiService';
import formatDate from '../utils/formatDate';
import './ImportActivitiesPage.css';

export default function ImportActivitiesPage() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await apiService.get('/import-activities');
        setActivities(response.data);
      } catch (err) {
        setError('Failed to fetch import activities.');
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="import-activities-container">
      <h1>Import Activities</h1>
      <table>
        <thead>
          <tr>
            <th>Query ID</th>
            <th>Submitted By</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {activities.map((activity) => (
            <tr key={activity.queryId}>
              <td>{activity.queryId}</td>
              <td>{activity.submittedBy}</td>
              <td>{activity.status}</td>
              <td>{formatDate(activity.date)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}