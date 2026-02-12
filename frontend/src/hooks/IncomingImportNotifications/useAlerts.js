import { useState, useEffect } from 'react';
import { fetchAlerts } from '../services/apiService';

const useAlerts = () => {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchIncomingAlerts = async () => {
      setLoading(true);
      try {
        const data = await fetchAlerts();
        setAlerts(data);
        setLoading(false);
      } catch (err) {
        setError(err);
        setLoading(false);
      }
    };

    fetchIncomingAlerts();
  }, []);

  return { alerts, loading, error };
};

export default useAlerts;