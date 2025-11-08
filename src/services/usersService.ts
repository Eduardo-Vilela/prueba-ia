/**
 * Servicio CRUD para Users - Adaptado para API de Balanza Backend
 * Endpoints Balanza: GET /users/list, GET /users/{userUuid}, POST /users, PUT /users/{userUuid}, DELETE /users/{userUuid}
 */

import { api } from '@/modules/shared/api/axiosInstance';
import { PaginatedResponse } from '@/modules/shared/types/balanzaTypes';
import { BalanzaUser, CreateUserPayload, UpdateUserPayload } from '../types';

/**
 * Obtener todos los usuarios desde /users/list
 * La API puede devolver { meta, items } o un array directo
 */
export const getAllUsers = async (): Promise<BalanzaUser[]> => {
  try {
    const response = await api.get<PaginatedResponse<BalanzaUser> | BalanzaUser[]>('/users/list');
    console.log('✅ Respuesta de /users/list:', response.data);
    
    // Verificar si es una respuesta paginada o un array directo
    if (Array.isArray(response.data)) {
      // Es un array directo
      console.log(`📊 Total: ${response.data.length} usuarios (array directo)`);
      return response.data;
    } else {
      // Es una respuesta paginada con { meta, items }
      console.log(`📊 Total: ${response.data.meta.totalItems} usuarios (paginado)`);
      return response.data.items;
    }
  } catch (error: any) {
    console.error('❌ Error al obtener usuarios:', error.response?.data || error.message);
    throw new Error('No se pudieron cargar los usuarios');
  }
};

/**
 * Obtener usuario por UUID desde /users/{userUuid}
 */
export const getUserByUuid = async (uuid: string): Promise<BalanzaUser> => {
  try {
    const response = await api.get<BalanzaUser>(`/users/${uuid}`);
    console.log(`✅ Respuesta de /users/${uuid}:`, response.data);
    return response.data;
  } catch (error: any) {
    console.error(`❌ Error al obtener usuario ${uuid}:`, error.response?.data || error.message);
    throw new Error('No se pudo cargar el usuario');
  }
};

/**
 * Crear nuevo usuario en /users
 */
export const createUser = async (payload: CreateUserPayload): Promise<BalanzaUser> => {
  try {
    const response = await api.post<BalanzaUser>('/users', payload);
    console.log('✅ Usuario creado:', response.data);
    return response.data;
  } catch (error: any) {
    console.error('❌ Error al crear usuario:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'No se pudo crear el usuario');
  }
};

/**
 * Actualizar usuario existente en /users/{userUuid}
 */
export const updateUser = async (uuid: string, payload: UpdateUserPayload): Promise<BalanzaUser> => {
  try {
    const response = await api.put<BalanzaUser>(`/users/${uuid}`, payload);
    console.log(`✅ Usuario ${uuid} actualizado:`, response.data);
    return response.data;
  } catch (error: any) {
    console.error(`❌ Error al actualizar usuario ${uuid}:`, error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'No se pudo actualizar el usuario');
  }
};

/**
 * Eliminar uno o varios usuarios en /users
 * La API espera un array de UUIDs: { arrayUuids: [...] }
 */
export const deleteUser = async (uuid: string): Promise<void> => {
  try {
    await api.delete('/users', {
      data: {
        arrayUuids: [uuid]
      }
    });
    console.log(`✅ Usuario ${uuid} eliminado`);
  } catch (error: any) {
    console.error(`❌ Error al eliminar usuario ${uuid}:`, error.response?.data || error.message);
    throw new Error('No se pudo eliminar el usuario');
  }
};

/**
 * Eliminar múltiples usuarios en /users
 * La API espera un array de UUIDs: { arrayUuids: [...] }
 */
export const deleteUsers = async (uuids: string[]): Promise<void> => {
  try {
    await api.delete('/users', {
      data: {
        arrayUuids: uuids
      }
    });
    console.log(`✅ ${uuids.length} usuarios eliminados:`, uuids);
  } catch (error: any) {
    console.error(`❌ Error al eliminar usuarios:`, error.response?.data || error.message);
    throw new Error('No se pudieron eliminar los usuarios');
  }
};

