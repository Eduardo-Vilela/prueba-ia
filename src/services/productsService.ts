/**
 * Servicio CRUD para Products - API de Balanza Backend
 * Endpoints: GET /products/list, GET /products/{productUuid}, POST /products, PUT /products/{productUuid}, DELETE /products/{productUuid}
 */

import { api } from '@/modules/shared/api/axiosInstance';
import { PaginatedResponse } from '@/modules/shared/types/balanzaTypes';
import { BalanzaProduct, CreateProductPayload, UpdateProductPayload } from '../types';

/**
 * Obtener todos los productos desde /products/list
 * La API puede devolver { meta, items } o un array directo
 */
export const getAllProducts = async (): Promise<BalanzaProduct[]> => {
  try {
    const response = await api.get<PaginatedResponse<BalanzaProduct> | BalanzaProduct[]>('/products/list');
    console.log('✅ Respuesta de /products/list:', response.data);
    
    // Verificar si es una respuesta paginada o un array directo
    if (Array.isArray(response.data)) {
      // Es un array directo
      console.log(`📊 Total: ${response.data.length} productos (array directo)`);
      return response.data;
    } else {
      // Es una respuesta paginada con { meta, items }
      console.log(`📊 Total: ${response.data.meta.totalItems} productos (paginado)`);
      return response.data.items;
    }
  } catch (error: any) {
    console.error('❌ Error al obtener productos:', error.response?.data || error.message);
    throw new Error('No se pudieron cargar los productos');
  }
};

/**
 * Obtener producto por UUID desde /products/{productUuid}
 */
export const getProductByUuid = async (uuid: string): Promise<BalanzaProduct> => {
  try {
    const response = await api.get<BalanzaProduct>(`/products/${uuid}`);
    console.log(`✅ Respuesta de /products/${uuid}:`, response.data);
    return response.data;
  } catch (error: any) {
    console.error(`❌ Error al obtener producto ${uuid}:`, error.response?.data || error.message);
    throw new Error('No se pudo cargar el producto');
  }
};

/**
 * Crear nuevo producto en /products
 */
export const createProduct = async (payload: CreateProductPayload): Promise<BalanzaProduct> => {
  try {
    const response = await api.post<BalanzaProduct>('/products', payload);
    console.log('✅ Producto creado:', response.data);
    return response.data;
  } catch (error: any) {
    console.error('❌ Error al crear producto:', error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'No se pudo crear el producto');
  }
};

/**
 * Actualizar producto existente en /products/{productUuid}
 */
export const updateProduct = async (uuid: string, payload: UpdateProductPayload): Promise<BalanzaProduct> => {
  try {
    const response = await api.put<BalanzaProduct>(`/products/${uuid}`, payload);
    console.log(`✅ Producto ${uuid} actualizado:`, response.data);
    return response.data;
  } catch (error: any) {
    console.error(`❌ Error al actualizar producto ${uuid}:`, error.response?.data || error.message);
    throw new Error(error.response?.data?.message || 'No se pudo actualizar el producto');
  }
};

/**
 * Eliminar uno o varios productos en /products
 * La API espera un array de UUIDs: { arrayUuids: [...] }
 */
export const deleteProduct = async (uuid: string): Promise<void> => {
  try {
    await api.delete('/products', {
      data: {
        arrayUuids: [uuid]
      }
    });
    console.log(`✅ Producto ${uuid} eliminado`);
  } catch (error: any) {
    console.error(`❌ Error al eliminar producto ${uuid}:`, error.response?.data || error.message);
    throw new Error('No se pudo eliminar el producto');
  }
};

/**
 * Eliminar múltiples productos en /products
 * La API espera un array de UUIDs: { arrayUuids: [...] }
 */
export const deleteProducts = async (uuids: string[]): Promise<void> => {
  try {
    await api.delete('/products', {
      data: {
        arrayUuids: uuids
      }
    });
    console.log(`✅ ${uuids.length} productos eliminados:`, uuids);
  } catch (error: any) {
    console.error(`❌ Error al eliminar productos:`, error.response?.data || error.message);
    throw new Error('No se pudieron eliminar los productos');
  }
};

