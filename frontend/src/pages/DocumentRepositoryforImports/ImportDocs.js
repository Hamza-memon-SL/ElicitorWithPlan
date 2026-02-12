import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import queryService from '../services/queryService';
import './ImportDocs.css';

const ImportDocs = () => {
  const { user } = useAuth();
  const [documents, setDocuments] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const data = await queryService.getImportDocuments();
        setDocuments(data);
      } catch (err) {
        setError('Failed to load documents. Please try again later.');
      }
    };

    if (user && user.role === 'compliance-officer') {
      fetchDocuments();
    }
  }, [user]);

  if (!user || user.role !== 'compliance-officer') {
    return <div>Access denied. This page is restricted to compliance officers.</div>;
  }

  return (
    <div className="import-docs">
      <h1>Import Documentation</h1>
      {error && <p className="error-message">{error}</p>}
      {!error && documents.length === 0 && <p>No documents available.</p>}
      <ul>
        {documents.map((doc) => (
          <li key={doc.id}>
            <a href={doc.url} target="_blank" rel="noopener noreferrer">
              {doc.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ImportDocs;