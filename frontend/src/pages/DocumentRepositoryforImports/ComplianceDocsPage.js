import React from 'react';
import { useAuth } from '../hooks/useAuth';
import apiService from '../services/apiService';
import './ComplianceDocsPage.css';

const ComplianceDocsPage = () => {
  const { user } = useAuth();
  const [docs, setDocs] = React.useState([]);

  React.useEffect(() => {
    const fetchDocs = async () => {
      if (user && user.role === 'ComplianceOfficer') {
        try {
          const response = await apiService.get('/compliance-docs');
          setDocs(response.data);
        } catch (error) {
          console.error('Error fetching compliance documents:', error);
        }
      }
    };

    fetchDocs();
  }, [user]);

  if (!user || user.role !== 'ComplianceOfficer') {
    return <div>You do not have access to this page.</div>;
  }

  return (
    <div className="compliance-docs-page">
      <h1>Import Compliance Documents</h1>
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
  );
};

export default ComplianceDocsPage;