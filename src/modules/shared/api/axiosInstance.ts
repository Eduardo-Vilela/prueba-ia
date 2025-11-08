/**
 * Instancia centralizada de Axios con configuración base y interceptor de autenticación
 * Uso: import { api } from '@/modules/shared/api/axiosInstance'
 */

import axios from 'axios';

// Crear instancia con configuración base
export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'https://balanza-backend.vercel.app',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor de request: añade token de autorización desde localStorage
api.interceptors.request.use(
  (config) => {
    // Obtener token desde localStorage (guardado por authService después del login)
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('access_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor de response: manejo de errores comunes
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Si el token expiró o es inválido (401), limpiar y redirigir
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      console.warn('🔒 Token expirado o inválido. Redirigiendo a login...');
      
      // Limpiar localStorage
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      
      // Limpiar cookies
      document.cookie = 'access_token=; path=/; max-age=0';
      document.cookie = 'refresh_token=; path=/; max-age=0';
      
      // Redirigir a login (excepto si ya está en páginas de auth)
      const currentPath = window.location.pathname;
      if (!currentPath.startsWith('/auth/')) {
        window.location.href = '/auth/login?expired=true';
      }
    }
    return Promise.reject(error);
  }
);


