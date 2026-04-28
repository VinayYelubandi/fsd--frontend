import api from './api';

export const applicationService = {
  apply: (scholarshipId, data) => api.post(`/applications/${scholarshipId}`, data),
  getMyApplications: () => api.get('/applications/my'),
  getById: (id) => api.get(`/applications/${id}`),
  withdraw: (id) => api.delete(`/applications/${id}`),
  // Admin
  getAll: (params) => api.get('/admin/applications', { params }),
  updateStatus: (id, status) => api.put(`/admin/applications/${id}/status`, { status }),
  getDashboardStats: () => api.get('/admin/dashboard'),
  getUsers: () => api.get('/admin/users'),
  updateUserStatus: (id, status) => api.put(`/admin/users/${id}/status`, { status }),
  getFinancialAids: () => api.get('/financial-aids'),
  createFinancialAid: (data) => api.post('/financial-aids', data),
  updateFinancialAid: (id, data) => api.put(`/financial-aids/${id}`, data),
  deleteFinancialAid: (id) => api.delete(`/financial-aids/${id}`),
};
