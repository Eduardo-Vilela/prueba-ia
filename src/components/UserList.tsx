/**
 * Lista de usuarios - Client Component
 * Adaptado para usar API de Balanza
 */

'use client';

import { useState, useEffect } from 'react';
import { deleteUser, deleteUsers } from '../services/usersService';
import { useUsersStore } from '../stores/usersStore';

export default function UserList() {
  // Obtener datos del store global (incluyendo lastFetch para saber si ya cargó)
  const { users, loading, error, fetchUsers, invalidate } = useUsersStore();
  const lastFetch = useUsersStore((state) => state.lastFetch);
  
  const [deleting, setDeleting] = useState<string | null>(null);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  useEffect(() => {
    // Solo carga si no hay datos en cache
    fetchUsers();
  }, [fetchUsers]);

  const handleDelete = async (uuid: string, name: string) => {
    // Confirmar antes de eliminar
    if (!window.confirm(`¿Estás seguro de eliminar al usuario "${name}"?`)) {
      return;
    }

    try {
      setDeleting(uuid);
      await deleteUser(uuid);
      
      // Invalidar cache y recargar
      invalidate();
      await fetchUsers();
      
      alert('Usuario eliminado correctamente');
    } catch (err: any) {
      alert(err.message || 'Error al eliminar usuario');
    } finally {
      setDeleting(null);
    }
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(users.map(u => u.uuid));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (uuid: string, checked: boolean) => {
    if (checked) {
      setSelectedIds([...selectedIds, uuid]);
    } else {
      setSelectedIds(selectedIds.filter(id => id !== uuid));
    }
  };

  const handleDeleteSelected = async () => {
    if (selectedIds.length === 0) {
      alert('No hay usuarios seleccionados');
      return;
    }

    if (!window.confirm(`¿Estás seguro de eliminar ${selectedIds.length} usuario(s)?`)) {
      return;
    }

    try {
      setDeleting('bulk');
      await deleteUsers(selectedIds);
      
      // Limpiar selección, invalidar cache y recargar
      setSelectedIds([]);
      invalidate();
      await fetchUsers();
      
      alert(`${selectedIds.length} usuario(s) eliminado(s) correctamente`);
    } catch (err: any) {
      alert(err.message || 'Error al eliminar usuarios');
    } finally {
      setDeleting(null);
    }
  };

  // Mostrar spinner si está cargando O si nunca se ha cargado nada
  if (loading || (lastFetch === null && users.length === 0)) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
        <p className="mt-3 text-muted">Cargando usuarios...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  // Solo mostrar este mensaje si YA SE CARGÓ (lastFetch existe) y está vacío
  if (users.length === 0) {
    return (
      <div className="alert alert-info">
        No hay usuarios registrados todavía.
      </div>
    );
  }

  const allSelected = users.length > 0 && selectedIds.length === users.length;

  return (
    <>
      {/* Barra de selección múltiple */}
      <div className="d-flex justify-content-between align-items-center mb-3 p-3 bg-light rounded">
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            id="selectAll"
            checked={allSelected}
            onChange={(e) => handleSelectAll(e.target.checked)}
          />
          <label className="form-check-label" htmlFor="selectAll">
            Seleccionar todos ({selectedIds.length}/{users.length})
          </label>
        </div>
        
        {selectedIds.length > 0 && (
          <button
            onClick={handleDeleteSelected}
            className="btn btn-danger btn-sm"
            disabled={deleting === 'bulk'}
          >
            {deleting === 'bulk' ? '⏳ Eliminando...' : `🗑️ Eliminar ${selectedIds.length} seleccionado(s)`}
          </button>
        )}
      </div>

      <div className="list-group">
      {users.map((user) => (
        <div
          key={user.uuid}
          className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center ${selectedIds.includes(user.uuid) ? 'border-primary border-2' : ''}`}
        >
          <div className="d-flex align-items-center gap-3">
            {/* Checkbox de selección */}
            <div className="form-check">
              <input
                className="form-check-input"
                type="checkbox"
                id={`check-${user.uuid}`}
                checked={selectedIds.includes(user.uuid)}
                onChange={(e) => handleSelectOne(user.uuid, e.target.checked)}
              />
            </div>
            
            <div>
            <h5 className="mb-1">
              {user.firstName} {user.lastName}
            </h5>
            <p className="mb-1 text-muted">{user.email}</p>
            <div className="d-flex gap-2 align-items-center">
              {user.role && (
                <small className="badge bg-secondary">{user.role}</small>
              )}
              {user.active === 1 ? (
                <small className="badge bg-success">Activo</small>
              ) : (
                <small className="badge bg-warning">Inactivo</small>
              )}
            </div>
          </div>
          </div>
          <div className="d-flex gap-2">
            <a
              href={`/users/${user.uuid}/edit`}
              className="btn btn-sm btn-outline-primary"
            >
              ✏️ Editar
            </a>
            <button
              onClick={() => handleDelete(user.uuid, `${user.firstName} ${user.lastName}`)}
              className="btn btn-sm btn-outline-danger"
              disabled={deleting === user.uuid}
            >
              {deleting === user.uuid ? '⏳' : '🗑️'}
            </button>
          </div>
        </div>
      ))}
    </div>
    </>
  );
}

