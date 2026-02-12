import axios from 'axios';

const API_URL = '/api/queries';

export const createQuery = async (queryData) => {
  const response = await axios.post(`${API_URL}`, queryData, {
    headers: {
      'Content-Type': 'application/json'
    }
  });
  return response.data;
};