import React, { useState, useContext } from 'react';
import { QueryContext } from '../../context/QueryContext';
import { UserContext } from '../../context/UserContext';
import apiService from '../../services/apiService';

const SubmitQueryPage = () => {
  const { user } = useContext(UserContext);
  const { addQuery } = useContext(QueryContext);
  const [formState, setFormState] = useState({ title: '', description: '' });
  const [error, setError] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState({ ...formState, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await apiService.post('/queries', {
        ...formState,
        submittedBy: user.id,
      });
      addQuery(response.data);
      setFormState({ title: '', description: '' });
    } catch (err) {
      setError(err.message || 'Failed to submit query');
    }
  };

  return (
    <div>
      <h1>Submit Import Query</h1>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            type="text"
            value={formState.title}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formState.description}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Submit Query</button>
      </form>
    </div>
  );
};

export default SubmitQueryPage;