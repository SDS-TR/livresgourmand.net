import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
    ? `${import.meta.env.VITE_API_URL}/api`
    : 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      error.userMessage =
        'Impossible de joindre le serveur. Vérifiez que le backend est démarré.';
    } else if (error.response.status >= 500) {
      error.userMessage = 'Erreur serveur. Réessayez plus tard.';
    } else {
      error.userMessage =
        error.response.data?.message ||
        error.response.data ||
        'Une erreur est survenue.';
    }
    return Promise.reject(error);
  }
);

export default api;
