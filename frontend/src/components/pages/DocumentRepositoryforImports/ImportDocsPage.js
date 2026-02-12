import React, { useState, useEffect } from 'react';
import apiService from '../../services/apiService';
import Layout from '../layout/Layout';

const ImportDocsPage = () => {
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDocs = async () => {
      try {
        const response = await apiService.get('/import-docs');
        setDocs(response.data);
      } catch (err) {
        setError('Failed to fetch documents.');
      } finally {
        setLoading(false);
      }
    };

    fetchDocs();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <Layout>
      <div className="import-docs">
        <h1>Import Documentation</h1>
        <ul>
          {docs.map((doc) => (
            <li key={doc.id}>
              <a href={doc.url} target="_blank" rel="noopener noreferrer">
                {doc.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
};

export default ImportDocsPage;