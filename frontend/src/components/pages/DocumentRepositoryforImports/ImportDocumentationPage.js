import React from 'react';
import Layout from '../layout/Layout';
import { useQuery } from '../../hooks/useQuery';

const ImportDocumentationPage = () => {
  const { fetchImportDocuments } = useQuery();
  const [documents, setDocuments] = React.useState([]);

  React.useEffect(() => {
    async function loadDocuments() {
      try {
        const result = await fetchImportDocuments();
        setDocuments(result);
      } catch (error) {
        console.error('Failed to fetch import documentation', error);
      }
    }
    loadDocuments();
  }, [fetchImportDocuments]);

  return (
    <Layout>
      <h1>Import Documentation</h1>
      <div>
        {documents.length > 0 ? (
          <ul>
            {documents.map((doc) => (
              <li key={doc.id}>
                <a href={doc.url} target="_blank" rel="noopener noreferrer">{doc.name}</a>
              </li>
            ))}
          </ul>
        ) : (
          <p>No documentation available.</p>
        )}
      </div>
    </Layout>
  );
};

export default ImportDocumentationPage;