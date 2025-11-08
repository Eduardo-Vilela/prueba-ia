/**
 * Servicio CRUD para Clients - API de Balanza Backend
 * Endpoints: GET /clients/list, GET /clients/{clientUuid}, POST /clients, PUT /clients/{clientUuid}, DELETE /clients/{clientUuid}
 */

import { api } from '@/modules/shared/api/axiosInstance';
import { PaginatedResponse, BaseEntity } from '@/modules/shared/types/balanzaTypes';

// Tipos para Clientes de Balanza (según respuesta real de la API)
export interface BalanzaClient extends BaseEntity {
  uuid: string;
  code?: number;
  name: string;
  active?: number;
  email?: string;
  phone?: string;
  address?: string;
  // Agregar más campos según la API real
}

export interface CreateBalanzaClientPayload {
  code: number;
  name: string;
}

export interface UpdateBalanzaClientPayload {
  code?: number;
  name?: string;
}

/**
 * Obtener todos los clientes desde /clients/list
 * La API puede devolver { meta, items } o un array directo
 */
export const getAllClients = async (): Promise<BalanzaClient[]> => {
  try {
    const response = await api.get<PaginatedResponse<BalanzaClient> | BalanzaClient[]>('/clients/list');
    console.log('✅ Respuesta de /clients/list:', response.data);
    
    // Verificar si es una respuesta paginada o un array directo
    if (Array.isArray(response.data)) {
      // Es un array directo
      console.log(`📊 Total: ${response.data.length} clientes (array directo)`);
      return response.data;
    } else {
      // Es una respuesta paginada con { meta, items }
      console.log(`📊 Total: ${response.data.meta.totalItems} clientes (paginado)`);
      return response.data.items;
    }
  } catch (error: any) {
    console.error('❌ Error al obtener clientes:', error.response?.data || error.message);
    throw new Error('No se pudieron cargar los clientes');
  }
};

/**
 * Obtener cliente por UUID desde /clients/{clientUuid}
 */
export const getClientByUuid = async (uuid: string): Promise<BalanzaClient> => {
  try {
    const response = await api.get<BalanzaClient>(`/clients/${uuid}`);
    console.log(`✅ Respuesta de /balanza/clients/${uuid}:`, response.data);
    return response.data;
  } catch (error: any) {
    console.error(`❌ Error al obtener cliente ${uuid}:`, error.response?.data || error.message);
    throw new Error('No se pudo cargar el cliente');
  }
};

/**
 * Crear nuevo cliente en /clients
 */
export const createClient = async (payload: CreateBalanzaClientPayload): Promise<BalanzaClient> => {
  try {
    const response = await api.post<BalanzaClient>('/clients', payload);
    console.log('✅ Cliente creado:', response.data);
    return response.data;
  } catch (error: any) {
    console.error('❌ Error al crear cliente:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'No se pudo crear el cliente');
  }
};

/**
 * Actualizar cliente existente en /clients/{clientUuid}
 */
export const updateClient = async (uuid: string, payload: UpdateBalanzaClientPayload): Promise<BalanzaClient> => {
  try {
    const response = await api.put<BalanzaClient>(`/clients/${uuid}`, payload);
    console.log(`✅ Cliente ${uuid} actualizado:`, response.data);
    return response.data;
  } catch (error: any) {
    console.error(`❌ Error al actualizar cliente ${uuid}:`, error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'No se pudo actualizar el cliente');
  }
};

/**
 * Eliminar uno o varios clientes en /clients
 * La API espera un array de UUIDs: { arrayUuids: [...] }
 */
export const deleteClient = async (uuid: string): Promise<void> => {
  try {
    await api.delete('/clients', {
      data: {
        arrayUuids: [uuid]
      }
    });
    console.log(`✅ Cliente ${uuid} eliminado`);
  } catch (error: any) {
    console.error(`❌ Error al eliminar cliente ${uuid}:`, error.response?.data || error.message);
    throw new Error('No se pudo eliminar el cliente');
  }
};

/**
 * Eliminar múltiples clientes en /clients
 * La API espera un array de UUIDs: { arrayUuids: [...] }
 */
export const deleteClients = async (uuids: string[]): Promise<void> => {
  try {
    await api.delete('/clients', {
      data: {
        arrayUuids: uuids
      }
    });
    console.log(`✅ ${uuids.length} clientes eliminados:`, uuids);
  } catch (error: any) {
    console.error(`❌ Error al eliminar clientes:`, error.response?.data || error.message);
    throw new Error('No se pudieron eliminar los clientes');
  }
};

