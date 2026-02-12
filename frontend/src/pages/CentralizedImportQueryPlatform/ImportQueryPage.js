import React, { useState } from 'react';
import { useQuery } from '../../hooks/useQuery';
import QueryForm from '../query/QueryForm';
import QueryList from '../query/QueryList';
import '../../assets/css/style.css';

const ImportQueryPage = () => {
  const { queries, createQuery } = useQuery();
  const [formVisible, setFormVisible] = useState(false);

  const toggleFormVisibility = () => {
    setFormVisible(!formVisible);
  };

  const handleQuerySubmit = (queryData) => {
    createQuery(queryData);
    toggleFormVisibility();
  };

  return (
    <div className="import-query-page">
      <header className="page-header">
        <h1>Import Query Tracker</h1>
        <button onClick={toggleFormVisibility} className="btn btn-primary">
          {formVisible ? 'Close Form' : 'New Query'}
        </button>
      </header>
      {formVisible && <QueryForm onQuerySubmit={handleQuerySubmit} />}
      <QueryList queries={queries} />
    </div>
  );
};

export default ImportQueryPage;