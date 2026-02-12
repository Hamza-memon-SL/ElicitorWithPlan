import React, { useEffect, useState } from 'react';
import apiService from '../../services/apiService';
import './ImportDocViewer.css';

const ImportDocViewer = ({ queryId }) => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchDocuments = async () => {
      setLoading(true);
      try {
        const response = await apiService.get(`/queries/${queryId}/documents`);
        setDocuments(response.data);
      } catch (error) {
        console.error('Error fetching documents:', error);
      } finally {
        setLoading(false);
      }
    };

    if (queryId) fetchDocuments();
  }, [queryId]);

  if (loading) return <div>Loading documents...</div>;

  return (
    <div className="import-doc-viewer">
      {documents.length === 0 ? (
        <p>No documents available for this query.</p>
      ) : (
        <ul>
          {documents.map((doc) => (
            <li key={doc.id}>
              <a href={doc.url} target="_blank" rel="noopener noreferrer">
                {doc.name}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ImportDocViewer;