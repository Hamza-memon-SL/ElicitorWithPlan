import { useState, useEffect } from 'react';
import apiService from '../services/apiService';

const useIncomingImports = () => {
  const [alerts, setAlerts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const response = await apiService.get('/imports/alerts');
        setAlerts(response.data);
      } catch (err) {
        setError('Failed to fetch import alerts');
      }
    };

    fetchAlerts();
  }, []);

  return { alerts, error };
};

export default useIncomingImports;