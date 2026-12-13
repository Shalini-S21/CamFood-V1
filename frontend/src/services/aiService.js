import api from './api';

export const aiService = {
  getHotSales: async (category = 'FOOD', canteenId = null) => {
    const params = { category };
    if (canteenId) params.canteenId = canteenId;
    const response = await api.get('/ai/hot-sales', { params });
    return response.data;
  },

  getDemandPrediction: async (canteenId = null) => {
    const params = {};
    if (canteenId) params.canteenId = canteenId;
    const response = await api.get('/ai/demand-prediction', { params });
    return response.data;
  },

  getQueueInsights: async (canteenId = null) => {
    const params = {};
    if (canteenId) params.canteenId = canteenId;
    const response = await api.get('/ai/queue-insights', { params });
    return response.data;
  }
};
