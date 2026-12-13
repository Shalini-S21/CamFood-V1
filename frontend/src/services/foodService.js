import api from './api';

export const foodService = {
  getVendorFoods: async () => {
    const response = await api.get('/vendor/foods');
    return response.data;
  },

  addFood: async (foodData) => {
    const response = await api.post('/vendor/foods', foodData);
    return response.data;
  },

  updateFood: async (id, foodData) => {
    const response = await api.put(`/vendor/foods/${id}`, foodData);
    return response.data;
  },

  toggleAvailability: async (id) => {
    const response = await api.patch(`/vendor/foods/${id}/availability`);
    return response.data;
  },

  deleteFood: async (id) => {
    const response = await api.delete(`/vendor/foods/${id}`);
    return response.data;
  }
};
