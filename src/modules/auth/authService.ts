/**
 * Servicio de autenticación: login y registro
 * Maneja llamadas a /auth/login y /auth/register
 */

import { api } from '@/modules/shared/api/axiosInstance';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  name?: string;
}

// Respuesta real de la API de Balanza
export interface AuthResponse {
  access_token: string;
  refresh_token: string;
  user: {
    uuid: string;
    firstName: string;
    lastName: string;
    email: string;
    imgProfile: {
      url: string;
      type: string;
    };
    companyUuid: string;
    roleUuid: string;
    role: string;
  };
}

/**
 * Autenticar usuario y obtener token
 * API de Balanza requiere application/x-www-form-urlencoded
 */
export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  try {
    // Convertir a URLSearchParams para form-urlencoded
    const formData = new URLSearchParams();
    formData.append('email', credentials.email);
    formData.append('password', credentials.password);

    const response = await api.post<AuthResponse>('/auth/login', formData, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    
    return response.data;
  } catch (error: any) {
    console.error('Error en login:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'Error al iniciar sesión');
  }
};

/**
 * Registrar nuevo usuario y obtener token
 */
export const register = async (payload: RegisterPayload): Promise<AuthResponse> => {
  try {
    const response = await api.post<AuthResponse>('/auth/register', payload);
    return response.data;
  } catch (error: any) {
    console.error('Error en registro:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'Error al registrar usuario');
  }
};

/**
 * Guardar tokens en localStorage Y cookies (para middleware)
 * @param accessToken - Token de acceso JWT
 * @param refreshToken - Token de refresco
 * @param rememberMe - Si es true, cookie persistente (8h). Si es false, cookie de sesión (se borra al cerrar navegador)
 */
export const saveTokens = (accessToken: string, refreshToken: string, rememberMe: boolean = false): void => {
  if (typeof window !== 'undefined') {
    // Guardar en localStorage (para uso en cliente)
    localStorage.setItem('access_token', accessToken);
    localStorage.setItem('refresh_token', refreshToken);
    
    if (rememberMe) {
      // Cookie persistente - expira en 8 horas (28800 segundos)
      document.cookie = `access_token=${accessToken}; path=/; max-age=28800; SameSite=Strict`;
      document.cookie = `refresh_token=${refreshToken}; path=/; max-age=28800; SameSite=Strict`;
      console.log('🍪 Cookies persistentes guardadas (8 horas)');
    } else {
      // Cookie de sesión - se borra al cerrar el navegador (sin max-age)
      document.cookie = `access_token=${accessToken}; path=/; SameSite=Strict`;
      document.cookie = `refresh_token=${refreshToken}; path=/; SameSite=Strict`;
      console.log('🍪 Cookies de sesión guardadas (hasta cerrar navegador)');
    }
  }
};

/**
 * Guardar token de acceso (retrocompatibilidad)
 */
export const saveToken = (token: string): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('access_token', token);
  }
};

/**
 * Eliminar tokens (logout) - localStorage Y cookies
 */
export const removeToken = (): void => {
  if (typeof window !== 'undefined') {
    // Limpiar localStorage (tokens y datos de usuario)
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_name');
    localStorage.removeItem('user_email');
    
    // Limpiar cookies (establecer max-age=0)
    document.cookie = 'access_token=; path=/; max-age=0';
    document.cookie = 'refresh_token=; path=/; max-age=0';
  }
};

/**
 * Obtener token de acceso guardado
 */
export const getToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('access_token');
  }
  return null;
};

/**
 * Obtener refresh token guardado
 */
export const getRefreshToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('refresh_token');
  }
  return null;
};

