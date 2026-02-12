import apiService from './apiService';

const alertService = {
  sendWarehouseAlert: async (importDetails) => {
    try {
      const response = await apiService.post('/alerts/warehouse', importDetails);
      return response.data;
    } catch (error) {
      console.error('Error sending warehouse alert:', error);
      throw error;
    }
  }
};

export default alertService;