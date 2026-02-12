import axios from 'axios';

const apiService = {
  post: async (endpoint, data) => {
    try {
      const response = await axios.post(`${process.env.REACT_APP_API_URL}${endpoint}`, data, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      return response.data;
    } catch (err) {
      console.error('API POST error:', err);
      return { success: false, error: err.message };
    }
  },
};

export default apiService;