import axios from 'axios'

const API_URL = process.env.NEXT_PUBLIC_API_URL

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Projects API
export const projectsAPI = {
  getAll: () => api.get('/api/projects'),
  getById: (id) => api.get(`/api/projects/${id}`),
  getFeatured: () => api.get('/api/projects/featured/list'),
}

// Contact API
export const contactAPI = {
  submit: (data) => api.post('/api/contact', data),
}

// Admin API
export const adminAPI = {
  getMessages: (password) =>
    api.get('/api/admin/messages', {
      headers: { 'x-admin-password': password },
    }),
  markAsRead: (id, password) =>
    api.patch(`/api/admin/messages/${id}/read`, {}, {
      headers: { 'x-admin-password': password },
    }),
  deleteMessage: (id, password) =>
    api.delete(`/api/admin/messages/${id}`, {
      headers: { 'x-admin-password': password },
    }),
}

