import axios from 'axios';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('admin_token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Auth
export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

// Generic CRUD factory
const crud = (resource) => ({
  getAll: (params) => api.get(`/${resource}`, { params }),
  getOne: (id) => api.get(`/${resource}/${id}`),
  create: (data) => {
    if (data instanceof FormData) {
      return api.post(`/${resource}`, data, { headers: { 'Content-Type': 'multipart/form-data' } });
    }
    return api.post(`/${resource}`, data);
  },
  update: (id, data) => {
    if (data instanceof FormData) {
      return api.put(`/${resource}/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } });
    }
    return api.put(`/${resource}/${id}`, data);
  },
  delete: (id) => api.delete(`/${resource}/${id}`),
});

export const projectsAPI = crud('projects');
export const blogsAPI = {
  ...crud('blogs'),
  getBySlug: (slug) => api.get(`/blogs/slug/${slug}`),
  getById: (id) => api.get(`/blogs/id/${id}`),
};
export const skillsAPI = crud('skills');
export const experienceAPI = crud('experience');
export const certificationsAPI = crud('certifications');
export const activitiesAPI = crud('activities');
export const achievementsAPI = crud('achievements');
export const educationAPI = crud('education');
export const eventsAPI = crud('events');
export const currentlyBuildingAPI = crud('currently-building');

export const aboutAPI = {
  get: () => api.get('/about'),
  update: (data) => {
    if (data instanceof FormData) {
      return api.put('/about', data, { headers: { 'Content-Type': 'multipart/form-data' } });
    }
    return api.put('/about', data);
  },
};

export const uploadAPI = {
  single: (file, folder) => {
    const fd = new FormData();
    fd.append('file', file);
    fd.append('folder', folder || 'misc');
    return api.post('/upload/single', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
  multiple: (files, folder) => {
    const fd = new FormData();
    files.forEach(f => fd.append('files', f));
    fd.append('folder', folder || 'misc');
    return api.post('/upload/multiple', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
  },
};

export default api;
