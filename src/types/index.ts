/**
 * Tipos TypeScript consolidados del proyecto
 * Exporta todos los tipos, interfaces y payloads
 */

import { BaseEntity } from '@/modules/shared/types/balanzaTypes';

// ============================================
// USUARIOS
// ============================================

export interface BalanzaUser extends BaseEntity {
  uuid: string;
  firstName?: string;
  lastName?: string;
  email: string;
  imgProfile?: {
    url: string;
    type: string;
  };
  companyUuid?: string;
  roleUuid?: string;
  role?: string;
  active?: number;
}

export interface CreateUserPayload {
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  password: string;
  imgProfile?: string;
  roleUuid: string;
}

export interface UpdateUserPayload {
  firstName?: string;
  lastName?: string;
  username?: string;
  email?: string;
  password?: string;
  imgProfile?: string;
  roleUuid?: string;
}

// ============================================
// PRODUCTOS
// ============================================

export interface BalanzaProduct extends BaseEntity {
  uuid: string;
  code: number;
  name: string;
  active?: number;
}

export interface CreateProductPayload {
  code: number;
  name: string;
}

export interface UpdateProductPayload {
  code?: number;
  name?: string;
}

// ============================================
// ROLES
// ============================================

export interface BalanzaRole extends BaseEntity {
  uuid: string;
  name: string;
  description?: string;
  active?: number;
  permissions?: any[];
}

// ============================================
// TIPOS LEGACY (mantener por compatibilidad)
// ============================================

export interface User {
  id: string;
  name: string;
  email: string;
  role?: string;
  createdAt?: string;
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  stock?: number;
  category?: string;
  createdAt?: string;
}

