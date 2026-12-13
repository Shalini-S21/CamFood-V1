import api from './api';

export const studentService = {
  getDashboard: async () => {
    const response = await api.get('/student/dashboard');
    return response.data;
  },

  getRecommendations: async () => {
    const response = await api.get('/student/recommendations');
    return response.data;
  },

  getCanteens: async () => {
    const response = await api.get('/student/canteens');
    return response.data;
  },

  getCanteenMenu: async (canteenId) => {
    const response = await api.get(`/student/canteens/${canteenId}/foods`);
    return response.data;
  },

  getActiveToken: async () => {
    const response = await api.get('/student/tokens/active');
    return response.data;
  },

  getOrders: async () => {
    const response = await api.get('/student/orders');
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('/student/profile');
    return response.data;
  },

  getOffers: async () => {
    const response = await api.get('/student/offers');
    return response.data;
  },

  updateProfile: async (data) => {
    const response = await api.put('/student/profile', data);
    return response.data;
  }
};
