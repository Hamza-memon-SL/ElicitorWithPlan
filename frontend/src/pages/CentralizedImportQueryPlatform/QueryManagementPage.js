import React, { useState, useEffect } from 'react';
import apiService from '../../services/apiService';
import './QueryManagementPage.css'; // Optional: Add a CSS file for styling

const QueryManagementPage = () => {
  const [queries, setQueries] = useState([]);
  const [newQuery, setNewQuery] = useState('');

  useEffect(() => {
    fetchQueries();
  }, []);

  const fetchQueries = async () => {
    try {
      const data = await apiService.get('/queries');
      setQueries(data);
    } catch (error) {
      console.error('Error fetching queries:', error);
    }
  };

  const handleNewQuerySubmit = async (e) => {
    e.preventDefault();
    if (!newQuery.trim()) return;

    try {
      const data = await apiService.post('/queries', { query: newQuery });
      setQueries((prevQueries) => [...prevQueries, data]);
      setNewQuery('');
    } catch (error) {
      console.error('Error submitting query:', error);
    }
  };

  return (
    <div className="query-management">
      <h1>Query Management</h1>
      <form onSubmit={handleNewQuerySubmit}>
        <input
          type="text"
          placeholder="Enter your query"
          value={newQuery}
          onChange={(e) => setNewQuery(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>

      <ul>
        {queries.map((query) => (
          <li key={query.id}>{query.content}</li>
        ))}
      </ul>
    </div>
  );
};

export default QueryManagementPage;