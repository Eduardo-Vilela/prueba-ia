/**
 * Servicio para obtener roles del sistema desde la API de Balanza
 * Este servicio es compartido y puede usarse en cualquier módulo
 * Endpoints: GET /roles, GET /roles/{roleUuid}
 */

import { api } from '@/modules/shared/api/axiosInstance';
import { PaginatedResponse, BaseEntity } from '@/modules/shared/types/balanzaTypes';

// Tipo para Rol de Balanza
export interface BalanzaRole extends BaseEntity {
  uuid: string;
  name: string;
  description?: string;
  active?: number;
  permissions?: any[];
  // Agregar más campos según la API real
}

/**
 * Obtener todos los roles desde /roles
 * La API puede devolver { meta, items } o un array directo
 */
export const getAllRoles = async (): Promise<BalanzaRole[]> => {
  try {
    const response = await api.get<PaginatedResponse<BalanzaRole> | BalanzaRole[]>('/roles');
    console.log('✅ Respuesta de /roles:', response.data);
    
    // Verificar si es una respuesta paginada o un array directo
    if (Array.isArray(response.data)) {
      // Es un array directo
      console.log(`📊 Total: ${response.data.length} roles (array directo)`);
      return response.data;
    } else {
      // Es una respuesta paginada con { meta, items }
      console.log(`📊 Total: ${response.data.meta.totalItems} roles (paginado)`);
      return response.data.items;
    }
  } catch (error: any) {
    console.error('❌ Error al obtener roles:', error.response?.data || error.message);
    throw new Error('No se pudieron cargar los roles');
  }
};

/**
 * Obtener rol por UUID desde /roles/{roleUuid}
 */
export const getRoleByUuid = async (uuid: string): Promise<BalanzaRole> => {
  try {
    const response = await api.get<BalanzaRole>(`/roles/${uuid}`);
    console.log(`✅ Respuesta de /roles/${uuid}:`, response.data);
    return response.data;
  } catch (error: any) {
    console.error(`❌ Error al obtener rol ${uuid}:`, error.response?.data || error.message);
    throw new Error('No se pudo cargar el rol');
  }
};

