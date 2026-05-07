import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const authAPI = {
  login: (data) => API.post('/auth/login', data),
  register: (data) => API.post('/auth/register', data),
  getMe: () => API.get('/auth/me'),
};

export const memberAPI = {
  getAll: () => API.get('/members'),
  getById: (id) => API.get(`/members/${id}`),
  create: (data) => API.post('/members', data),
  update: (id, data) => API.put(`/members/${id}`, data),
  delete: (id) => API.delete(`/members/${id}`),
};

export const trainerAPI = {
  getAll: () => API.get('/trainers'),
  getById: (id) => API.get(`/trainers/${id}`),
  create: (data) => API.post('/trainers', data),
  update: (id, data) => API.put(`/trainers/${id}`, data),
  delete: (id) => API.delete(`/trainers/${id}`),
};

export const subscriptionAPI = {
  getAll: () => API.get('/subscriptions'),
  getById: (id) => API.get(`/subscriptions/${id}`),
  create: (data) => API.post('/subscriptions', data),
  update: (id, data) => API.put(`/subscriptions/${id}`, data),
  delete: (id) => API.delete(`/subscriptions/${id}`),
};

export const paymentAPI = {
  getAll: () => API.get('/payments'),
  getById: (id) => API.get(`/payments/${id}`),
  create: (data) => API.post('/payments', data),
  update: (id, data) => API.put(`/payments/${id}`, data),
  delete: (id) => API.delete(`/payments/${id}`),
};

export const reportAPI = {
  revenue: () => API.get('/reports/revenue'),
  members: () => API.get('/reports/members'),
  trainers: () => API.get('/reports/trainers'),
  bill: (id) => API.get(`/reports/bill/${id}`),
};

export default API;
