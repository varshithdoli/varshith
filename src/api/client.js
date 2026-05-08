import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

export const fetchAbout = () => api.get('/about').then(r => r.data.data);
export const fetchProjects = (params) => api.get('/projects', { params }).then(r => r.data.data);
export const fetchSkills = () => api.get('/skills').then(r => r.data.data);
export const fetchExperience = () => api.get('/experience').then(r => r.data.data);
export const fetchCertifications = () => api.get('/certifications').then(r => r.data.data);
export const fetchActivities = () => api.get('/activities').then(r => r.data.data);
export const fetchAchievements = () => api.get('/achievements').then(r => r.data.data);
export const fetchEducation = () => api.get('/education').then(r => r.data.data);
export const fetchEvents = () => api.get('/events').then(r => r.data.data);
export const fetchCurrentlyBuilding = () => api.get('/currently-building').then(r => r.data.data);
export const fetchBlogs = (params) => api.get('/blogs', { params }).then(r => r.data.data);
export const fetchBlogBySlug = (slug) => api.get(`/blogs/slug/${slug}`).then(r => r.data.data);

export default api;
