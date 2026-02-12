import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNotification } from '../hooks/useNotification';
import apiService from '../services/apiService';
import './ImportDocsPage.css';

const ImportDocsPage = () => {
  const { user } = useAuth();
  const { notify } = useNotification();
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const response = await apiService.get('/import-documents', { headers: { Authorization: `Bearer ${user.token}` } });
        setDocuments(response.data);
      } catch (error) {
        notify('Failed to fetch import documents', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchDocuments();
  }, [user.token, notify]);

  if (loading) return <div>Loading documents...</div>;

  return (
    <div className="import-docs">
      <h1>Import Documentation</h1>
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

export default ImportDocsPage;