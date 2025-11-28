import apiClient from './axiosConfig';

/**
 * Get all media or search by title
 * @param {string} title - Optional search keyword
 * @returns {Promise<Array>} List of media
 */
export const getAllMedia = async (title = null) => {
  try {
    const params = {};
    
    // Add title param if provided
    if (title && title.trim()) {
      params.title = title.trim();
    }
    
    const response = await apiClient.get('/media', { params });
    return response.data;
  } catch (error) {
    console.error('Error fetching media:', error);
    throw error;
  }
};

/**
 * Get media by ID
 * @param {number} id - Media ID
 * @returns {Promise<Object>} Media details
 */
export const getMediaById = async (id) => {
  try {
    const response = await apiClient.get(`/media/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching media by ID:', error);
    throw error;
  }
};
