import React, { useEffect, useState } from 'react';
import useAuth from '../hooks/useAuth';
import apiService from '../services/apiService';
import { formatDate } from '../utils/formatDate';

const QueryStatusPage = () => {
  const { user } = useAuth();
  const [queries, setQueries] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchQueries = async () => {
      try {
        const response = await apiService.get('/queries/status');
        setQueries(response.data);
      } catch (err) {
        setError(err.message || 'Failed to load queries.');
      }
    };

    if (user?.role === 'logistics_manager') {
      fetchQueries();
    }
  }, [user]);

  if (!user || user.role !== 'logistics_manager') return <p>Access Denied</p>;

  return (
    <div>
      <h1>Import Queries Status</h1>
      {error ? (
        <p>Error: {error}</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Query ID</th>
              <th>Title</th>
              <th>Status</th>
              <th>Last Updated</th>
            </tr>
          </thead>
          <tbody>
            {queries.map((query) => (
              <tr key={query.id}>
                <td>{query.id}</td>
                <td>{query.title}</td>
                <td>{query.status}</td>
                <td>{formatDate(query.updatedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default QueryStatusPage;