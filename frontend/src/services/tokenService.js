import api from './api';

export const tokenService = {
  bookToken: async (bookingData) => {
    const response = await api.post('/tokens/book', bookingData);
    return response.data;
  },

  cancelToken: async (tokenId) => {
    const response = await api.post(`/tokens/${tokenId}/cancel`);
    return response.data;
  },

  getActiveToken: async () => {
    const response = await api.get('/student/tokens/active');
    return response.data;
  }
};
