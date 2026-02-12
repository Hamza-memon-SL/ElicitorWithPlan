import apiService from './apiService';

const incomingImportService = {
  sendAlert: async (importDetails) => {
    try {
      const response = await apiService.post('/alerts/incoming-import', importDetails);
      return response.data;
    } catch (error) {
      console.error('Failed to send import alert:', error);
      throw error;
    }
  },
};

export default incomingImportService;