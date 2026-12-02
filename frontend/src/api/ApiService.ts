import axios from 'axios';
/* !!!!! Ojo con la baseURL: tu default termina en / (http://localhost:3000/) y tus services usan /${baseEndpoint}. Axios lo normaliza, pero si en .env ponés algo distinto (por ejemplo con /api), verificalo. */
const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/';

// Creamos una instancia de Axios con la URL base
const api = axios.create({
  baseURL: apiUrl,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor: Antes de cada petición, inyecta el token si existe
api.interceptors.request.use((config:any) => {
  const token = localStorage.getItem('token'); // O como guardes tu token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const ApiService = {
  get: async (url: string, params?: any) => {
    try {
      const { data } = await api.get(url, { params });
      return data;
    } catch (error) {
      console.error(`GET ${url} →`, error);
      throw error;
    }
  },

  post: async (url: string, body: any) => {
    try {
      const { data } = await api.post(url, body);
      return data;
    } catch (error) {
      console.error(`POST ${url} →`, error);
      throw error;
    }
  },

  put: async (url: string, body: any) => {
    try {
      const { data } = await api.put(url, body);
      return data;
    } catch (error) {
      console.error(`PUT ${url} →`, error);
      throw error;
    }
  },

  patch: async (url: string, body?: any) => {
    try {
      const { data } = await api.patch(url, body);
      return data;
    } catch (error) {
      console.error(`PATCH ${url} →`, error);
      throw error;
    }
  },

  delete: async (url: string, usuarioId?: number) => {
    try {
      // Si el backend requiere un usuarioId para auditar quién borró, se lo pasamos por query param
      const { data } = await api.delete(url, { params: { usuarioId } });
      return data;
    } catch (error) {
      console.error(`DELETE ${url} →`, error);
      throw error;
    }
  },
};