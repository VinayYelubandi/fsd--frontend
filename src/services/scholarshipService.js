import api from './api';

export const scholarshipService = {
  getAll: (params) => api.get('/scholarships', { params }),
  getById: (id) => api.get(`/scholarships/${id}`),
  create: (data) => api.post('/scholarships', data),
  update: (id, data) => api.put(`/scholarships/${id}`, data),
  delete: (id) => api.delete(`/scholarships/${id}`),
  save: (id) => api.post(`/scholarships/${id}/save`),
  unsave: (id) => api.delete(`/scholarships/${id}/save`),
  getSaved: () => api.get('/scholarships/saved'),
  getCategories: () => api.get('/scholarships/categories'),
};
