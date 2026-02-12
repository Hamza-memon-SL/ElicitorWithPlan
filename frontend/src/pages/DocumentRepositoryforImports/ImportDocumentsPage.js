import React, { useEffect, useState } from 'react';
import { apiClient } from '../services/apiClient';
import Layout from '../layout/Layout';
import '../assets/css/style.css';

const ImportDocumentsPage = () => {
  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const response = await apiClient.get('/api/import-documents');
        setDocuments(response.data);
      } catch (error) {
        console.error('Failed to fetch import documents:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDocuments();
  }, []);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <Layout>
      <div className="import-documents-container">
        <h1>Import Documentation</h1>
        <ul className="documents-list">
          {documents.map((doc) => (
            <li key={doc.id}>
              <a href={doc.url} target="_blank" rel="noopener noreferrer">
                {doc.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
};

export default ImportDocumentsPage;