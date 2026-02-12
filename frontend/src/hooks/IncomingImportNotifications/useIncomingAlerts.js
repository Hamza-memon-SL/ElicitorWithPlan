import { useEffect } from 'react';
import { toast } from 'react-toastify';
import apiService from '../services/apiService';

const useIncomingAlerts = () => {
    useEffect(() => {
        const fetchIncomingAlerts = async () => {
            try {
                const response = await apiService.get('/alerts/incoming-imports');
                if (response.data && response.data.alerts) {
                    response.data.alerts.forEach(alert => {
                        toast.info(`Incoming Import Alert: ${alert.message}`, {
                            position: 'top-right',
                            autoClose: 5000,
                        });
                    });
                }
            } catch (error) {
                console.error('Error fetching incoming import alerts:', error);
            }
        };

        fetchIncomingAlerts();

        const interval = setInterval(fetchIncomingAlerts, 60000);
        return () => clearInterval(interval);
    }, []);
};

export default useIncomingAlerts;