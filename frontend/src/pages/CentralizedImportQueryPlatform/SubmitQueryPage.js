import React, { useState, useContext } from 'react';
import { QueryContext } from '../context/QueryContext';
import '../assets/styles/global.css';

const SubmitQueryPage = () => {
  const { addQuery } = useContext(QueryContext);
  const [form, setForm] = useState({ title: '', description: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description) return;
    await addQuery(form);
    setForm({ title: '', description: '' });
  };

  return (
    <div className="submit-query-page">
      <h1>Submit a Query</h1>
      <form onSubmit={handleSubmit} className="query-form">
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            id="title"
            name="title"
            value={form.title}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter query title"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter query description"
            required
          />
        </div>
        <button type="submit" className="btn-submit">Submit</button>
      </form>
    </div>
  );
};

export default SubmitQueryPage;