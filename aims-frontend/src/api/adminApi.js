import axiosInstance from './axiosConfig';

/**
 * Get all media (for admin)
 */
export const getAllMediaAdmin = async () => {
  const response = await axiosInstance.get('/media');
  return response.data;
};

/**
 * Delete media by ID
 */
export const deleteMedia = async (id) => {
  const response = await axiosInstance.delete(`/media/${id}`);
  return response.data;
};

/**
 * Create new media
 */
export const createMedia = async (mediaData) => {
  const response = await axiosInstance.post('/media', mediaData);
  return response.data;
};

/**
 * Update media
 */
export const updateMedia = async (id, mediaData) => {
  const response = await axiosInstance.put(`/media/${id}`, mediaData);
  return response.data;
};
