import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000';

const getImportDocuments = async () => {
  const response = await axios.get(`${API_URL}/api/import-documents`);
  return response.data;
};

const queryService = {
  getImportDocuments
};

export default queryService;