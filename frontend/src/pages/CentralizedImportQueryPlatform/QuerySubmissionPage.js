import React, { useState, useContext } from 'react';
import { UserContext } from '../context/UserContext';
import apiService from '../services/apiService';

const QuerySubmissionPage = () => {
  const { user } = useContext(UserContext);
  const [formData, setFormData] = useState({ title: '', description: '' });
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await apiService.post('/queries', { ...formData, userId: user.id });
      if (response.status === 201) {
        setSuccessMessage('Query submitted successfully!');
        setFormData({ title: '', description: '' });
      }
    } catch (error) {
      console.error('Error submitting query:', error);
      setSuccessMessage('Failed to submit query. Please try again later.');
    }
  };

  return (
    <div>
      <h1>Submit Import-Related Query</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title:</label>
          <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} required />
        </div>
        <div>
          <label htmlFor="description">Description:</label>
          <textarea id="description" name="description" value={formData.description} onChange={handleChange} required />
        </div>
        <button type="submit">Submit Query</button>
      </form>
      {successMessage && <p>{successMessage}</p>}
    </div>
  );
};

export default QuerySubmissionPage;