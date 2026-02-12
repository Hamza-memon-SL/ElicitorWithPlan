import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

export const fetchShipmentStatus = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/api/shipments`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch shipment statuses');
  }
};