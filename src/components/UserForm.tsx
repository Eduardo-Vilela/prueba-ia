/**
 * Formulario de creación/edición de usuarios - Client Component
 * Adaptado para API de Balanza
 * Props: id (opcional, si está presente es modo edición)
 */

'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import {
  getUserByUuid,
  createUser,
  updateUser
} from '../services/usersService';
import { CreateUserPayload, UpdateUserPayload } from '../types';
import RoleSelect from './RoleSelect';
import { useUsersStore } from '../stores/usersStore';

interface FormProps {
  id?: string;
}

export default function UserForm({ id }: FormProps) {
  const router = useRouter();
  const isEditMode = Boolean(id);
  
  // Obtener función para invalidar cache del store
  const invalidate = useUsersStore((state) => state.invalidate);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [imgProfile, setImgProfile] = useState('');
  const [roleUuid, setRoleUuid] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(isEditMode);
  const [error, setError] = useState('');

  // Si es modo edición, cargar datos del usuario
  useEffect(() => {
    if (id) {
      loadUser(id);
    }
  }, [id]);

  const loadUser = async (userId: string) => {
    try {
      setLoadingData(true);
      const user = await getUserByUuid(userId);
      setFirstName(user.firstName || '');
      setLastName(user.lastName || '');
      setUsername(user.email.split('@')[0]); // Derivar username del email si no existe
      setEmail(user.email);
      setImgProfile(user.imgProfile?.url || '');
      setRoleUuid(user.roleUuid || '');
    } catch (err: any) {
      setError(err.message || 'Error al cargar usuario');
    } finally {
      setLoadingData(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isEditMode && id) {
        // Actualizar usuario existente
        const payload: UpdateUserPayload = {
          firstName,
          lastName,
          username,
          email,
          imgProfile: imgProfile || undefined,
          roleUuid: roleUuid || undefined,
        };
        // Solo incluir password si se ingresó uno nuevo
        if (password) {
          payload.password = password;
        }
        await updateUser(id, payload);
      } else {
        // Crear nuevo usuario
        const payload: CreateUserPayload = {
          firstName,
          lastName,
          username,
          email,
          password,
          imgProfile: imgProfile || '',
          roleUuid,
        };
        await createUser(payload);
      }

      // Invalidar cache para que se recargue la lista
      invalidate();
      
      // Redirigir a lista y forzar refresh
      router.push('/users');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Error al guardar usuario');
      setLoading(false);
    }
  };

  if (loadingData) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="card-title mb-4">
          {isEditMode ? 'Editar Usuario' : 'Nuevo Usuario'}
        </h2>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label htmlFor="firstName" className="form-label">
                Nombre <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                className="form-control"
                id="firstName"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                disabled={loading}
                placeholder="Juan"
              />
            </div>

            <div className="col-md-6 mb-3">
              <label htmlFor="lastName" className="form-label">
                Apellido <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                className="form-control"
                id="lastName"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
                disabled={loading}
                placeholder="Pérez"
              />
            </div>
          </div>

          <div className="mb-3">
            <label htmlFor="username" className="form-label">
              Nombre de Usuario <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              className="form-control"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              disabled={loading}
              placeholder="juanperez"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email <span className="text-danger">*</span>
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
              disabled={loading}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Contraseña {!isEditMode && <span className="text-danger">*</span>}
            </label>
            <input
              type="password"
              className="form-control"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={isEditMode ? 'new-password' : 'new-password'}
              required={!isEditMode}
              disabled={loading}
              minLength={6}
            />
            <small className="form-text text-muted">
              {isEditMode ? 'Dejar vacío si no deseas cambiarla. Mínimo 6 caracteres.' : 'Mínimo 6 caracteres'}
            </small>
          </div>

          <div className="mb-3">
            <label htmlFor="imgProfile" className="form-label">
              URL de Imagen de Perfil
            </label>
            <input
              type="url"
              className="form-control"
              id="imgProfile"
              value={imgProfile}
              onChange={(e) => setImgProfile(e.target.value)}
              disabled={loading}
              placeholder="https://ejemplo.com/foto.jpg"
            />
          </div>

          {/* Selector de Roles (componente reutilizable) */}
          <RoleSelect
            value={roleUuid}
            onChange={setRoleUuid}
            required
            disabled={loading}
          />

          <div className="d-flex gap-2">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Guardando...' : isEditMode ? 'Actualizar' : 'Crear'}
            </button>
            
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => router.back()}
              disabled={loading}
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

