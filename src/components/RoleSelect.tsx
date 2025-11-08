/**
 * Componente reutilizable: Select de Roles
 * Usa Zustand store para cachear roles y evitar peticiones repetidas
 * Uso: <RoleSelect value={roleUuid} onChange={setRoleUuid} required />
 */

'use client';

import { useEffect } from 'react';
import { useRolesStore } from '../stores/rolesStore';

interface RoleSelectProps {
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
  label?: string;
  placeholder?: string;
}

export default function RoleSelect({
  value,
  onChange,
  required = false,
  disabled = false,
  label = 'Rol',
  placeholder = 'Seleccionar rol...'
}: RoleSelectProps) {
  // Obtener datos del store global
  const { roles, loading, error, fetchRoles } = useRolesStore();

  useEffect(() => {
    // Solo carga si no hay datos en cache
    fetchRoles();
  }, [fetchRoles]);

  return (
    <div className="mb-3">
      <label htmlFor="roleSelect" className="form-label">
        {label} {required && <span className="text-danger">*</span>}
      </label>
      
      {error ? (
        <div className="alert alert-warning">
          <small>⚠️ {error}</small>
        </div>
      ) : null}

      <select
        id="roleSelect"
        className="form-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        disabled={disabled || loading}
      >
        <option value="">
          {loading ? '⏳ Cargando roles...' : placeholder}
        </option>
        
        {roles.map((role) => (
          <option key={role.uuid} value={role.uuid}>
            {role.name} {role.description ? `- ${role.description}` : ''}
          </option>
        ))}
      </select>

      {roles.length > 0 && (
        <small className="form-text text-muted">
          {roles.length} rol(es) disponible(s)
        </small>
      )}
    </div>
  );
}

