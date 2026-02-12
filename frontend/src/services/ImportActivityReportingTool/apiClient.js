import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

export const fetchImportStatistics = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/imports/statistics`);
    return response.data;
  } catch (error) {
    console.error('Failed to fetch import statistics:', error);
    throw error;
  }
};