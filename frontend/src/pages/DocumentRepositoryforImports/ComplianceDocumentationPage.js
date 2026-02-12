import React, { useEffect, useState } from 'react';
import apiService from '../services/apiService';
import './ComplianceDocumentationPage.css';

const ComplianceDocumentationPage = () => {
  const [documents, setDocuments] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const response = await apiService.get('/compliance-documents');
        if (response.success) {
          setDocuments(response.data);
        } else {
          setError('Failed to load documents.');
        }
      } catch (err) {
        setError('An error occurred while fetching documents.');
      }
    };

    fetchDocuments();
  }, []);

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="documentation-page">
      <h1>Import Compliance Documentation</h1>
      <ul className="document-list">
        {documents.map((doc) => (
          <li key={doc.id} className="document-item">
            <a href={doc.url} target="_blank" rel="noopener noreferrer">
              {doc.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ComplianceDocumentationPage;