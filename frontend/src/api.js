import axios from 'axios';

const api = axios.create({
    baseURL: 'https://inventory-management-backend-production-c3f1.up.railway.app/api', // backend URL
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export default api;
