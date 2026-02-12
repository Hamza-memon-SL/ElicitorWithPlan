import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { createQuery } from '../../services/queryService';

const NewQuery = () => {
  const { user } = useAuth();
  const [formState, setFormState] = useState({
    title: '',
    description: '',
    category: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await createQuery({ ...formState, userId: user.id });
      setSuccess(true);
      setFormState({ title: '', description: '', category: '' });
    } catch (err) {
      setError('Failed to submit query. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Submit New Query</h1>
      {success && <p>Your query has been submitted successfully.</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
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
          ></textarea>
        </div>
        <div>
          <label htmlFor="category">Category</label>
          <input
            type="text"
            id="category"
            name="category"
            value={formState.category}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  );
};

export default NewQuery;