import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const fetchImportData = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/queries/analysis`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Error fetching import data');
  }
};