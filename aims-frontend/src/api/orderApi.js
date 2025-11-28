import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api/v1';

/**
 * Create a new order
 * @param {Object} orderData - Order payload
 * @returns {Promise<Object>} Response data
 */
export const createOrder = async (orderData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/orders`, orderData);
    return response.data;
  } catch (error) {
    // Extract error message
    const errorMessage = error.response?.data?.error || 
                        error.response?.data?.message || 
                        'Failed to place order';
    throw new Error(errorMessage);
  }
};
