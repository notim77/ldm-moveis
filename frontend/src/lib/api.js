import axios from 'axios';

const BASE = process.env.REACT_APP_BACKEND_URL;
export const API = `${BASE}/api`;

export const api = axios.create({ baseURL: API });

// attach admin token if present
api.interceptors.request.use((cfg) => {
  const t = localStorage.getItem('ldm_token');
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

export const listProducts = (params = {}) => api.get('/products', { params }).then((r) => r.data);
export const getProduct = (slug) => api.get(`/products/${slug}`).then((r) => r.data);
export const listCategories = () => api.get('/categories').then((r) => r.data);
export const createLead = (payload) => api.post('/leads', payload).then((r) => r.data);

// admin
export const login = (email, password) => api.post('/auth/login', { email, password }).then((r) => r.data);
export const getMe = () => api.get('/auth/me').then((r) => r.data);
export const adminStats = () => api.get('/admin/stats').then((r) => r.data);
export const adminListLeads = (status) => api.get('/admin/leads', { params: status ? { status } : {} }).then((r) => r.data);
export const adminUpdateLead = (id, data) => api.patch(`/admin/leads/${id}`, data).then((r) => r.data);
export const adminDeleteLead = (id) => api.delete(`/admin/leads/${id}`).then((r) => r.data);
export const adminCreateProduct = (data) => api.post('/admin/products', data).then((r) => r.data);
export const adminUpdateProduct = (id, data) => api.patch(`/admin/products/${id}`, data).then((r) => r.data);
export const adminDeleteProduct = (id) => api.delete(`/admin/products/${id}`).then((r) => r.data);

// blog
export const listPosts = (params = {}) => api.get('/blog', { params }).then((r) => r.data);
export const getPost = (slug) => api.get(`/blog/${slug}`).then((r) => r.data);
export const listBlogCategories = () => api.get('/blog/categories').then((r) => r.data);
export const adminListPosts = () => api.get('/admin/posts').then((r) => r.data);
export const adminCreatePost = (data) => api.post('/admin/posts', data).then((r) => r.data);
export const adminUpdatePost = (id, data) => api.patch(`/admin/posts/${id}`, data).then((r) => r.data);
export const adminDeletePost = (id) => api.delete(`/admin/posts/${id}`).then((r) => r.data);
