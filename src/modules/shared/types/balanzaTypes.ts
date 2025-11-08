/**
 * Tipos comunes para las respuestas de la API de Balanza
 */

// Metadatos de paginación
export interface PaginationMeta {
  totalItems: number;
  pageSize: number;
  totalPages: number;
  currentPage: number;
}

// Respuesta paginada genérica
export interface PaginatedResponse<T> {
  meta: PaginationMeta;
  items: T[];
}

// Campos base que comparten todas las entidades
export interface BaseEntity {
  uuid: string;
  createdAt: string;
  updatedAt: string;
  isDeleted: string | null;
}


