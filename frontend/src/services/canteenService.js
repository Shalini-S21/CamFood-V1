import api from './api';

export const canteenService = {
  getCollegeCanteens: async () => {
    const response = await api.get('/student/canteens');
    return response.data;
  },

  getCanteenMenu: async (canteenId) => {
    const response = await api.get(`/student/canteens/${canteenId}/foods`);
    return response.data;
  }
};
