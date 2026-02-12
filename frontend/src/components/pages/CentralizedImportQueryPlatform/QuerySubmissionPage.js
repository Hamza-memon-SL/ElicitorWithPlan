import React, { useState, useContext } from 'react';
import { QueryContext } from '../../context/QueryContext';

const QuerySubmissionPage = () => {
  const { submitQuery } = useContext(QueryContext);
  const [formData, setFormData] = useState({ subject: '', description: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.subject && formData.description) {
      await submitQuery(formData);
      setFormData({ subject: '', description: '' });
      alert('Query submitted successfully.');
    } else {
      alert('Please fill out all fields.');
    }
  };

  return (
    <div>
      <h1>Submit Import Query</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="subject">Subject</label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
          />
        </div>
        <div>
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
          ></textarea>
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default QuerySubmissionPage;