import api from './api';

export const orderService = {
  getStudentOrders: async () => {
    const response = await api.get('/student/orders');
    return response.data;
  },

  getVendorHistory: async () => {
    const response = await api.get('/vendor/orders/history');
    return response.data;
  }
};
