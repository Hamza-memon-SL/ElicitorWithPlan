import React, { useEffect, useState } from 'react';
import { fetchImportDocs } from '../services/apiService';
import './ImportDocumentationPage.css';

const ImportDocumentationPage = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getDocuments = async () => {
      try {
        const docs = await fetchImportDocs();
        setDocuments(docs);
      } catch (error) {
        console.error('Failed to fetch documents:', error);
      } finally {
        setLoading(false);
      }
    };
    getDocuments();
  }, []);

  return (
    <div className="import-documentation-page">
      <h2>Import Documentation</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {documents.map((doc, index) => (
            <li key={index}>
              <a href={doc.url} target="_blank" rel="noopener noreferrer">{doc.name}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ImportDocumentationPage;