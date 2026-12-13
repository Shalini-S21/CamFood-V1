import api from './api';

export const vendorService = {
  getDashboard: async () => {
    const response = await api.get('/vendor/dashboard');
    return response.data;
  },

  getActiveQueue: async () => {
    const response = await api.get('/vendor/tokens/active');
    return response.data;
  },

  markDistributed: async (tokenId) => {
    const response = await api.post(`/vendor/tokens/${tokenId}/distributed`);
    return response.data;
  },

  markNoShow: async (tokenId) => {
    const response = await api.post(`/vendor/tokens/${tokenId}/no-show`);
    return response.data;
  },

  getOrderHistory: async () => {
    const response = await api.get('/vendor/orders/history');
    return response.data;
  },

  updateDiningCapacity: async (totalCapacity) => {
    const response = await api.put(`/vendor/dining-capacity?totalCapacity=${totalCapacity}`);
    return response.data;
  }
};
