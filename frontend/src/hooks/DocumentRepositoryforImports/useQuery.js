import { useContext } from 'react';
import QueryContext from '../context/QueryContext';
import apiService from '../services/apiService';

export const useQuery = () => {
  const context = useContext(QueryContext);

  const fetchImportDocuments = async () => {
    try {
      const response = await apiService.get('/import-documents');
      return response.data;
    } catch (error) {
      throw new Error(error.message || 'Error fetching import documents');
    }
  };

  return {
    ...context,
    fetchImportDocuments
  };
};

export default useQuery;