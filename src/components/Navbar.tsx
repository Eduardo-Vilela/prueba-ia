/**
 * Barra de navegación superior
 * Incluye información del usuario y botón de cerrar sesión
 */

'use client';

import { useRouter, usePathname } from 'next/navigation';
import { removeToken } from '@/modules/auth/authService';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [userName, setUserName] = useState<string>('Usuario');

  useEffect(() => {
    // Intentar obtener información del usuario de localStorage
    if (typeof window !== 'undefined') {
      // Puedes guardar el nombre del usuario en localStorage después del login
      const storedUser = localStorage.getItem('user_name');
      if (storedUser) {
        setUserName(storedUser);
      }
    }
  }, []);

  const handleLogout = () => {
    if (window.confirm('¿Estás seguro de cerrar sesión?')) {
      removeToken(); // Limpia localStorage y cookies
      window.location.href = '/auth/login'; // Navegación hard para limpiar estado
    }
  };

  // Obtener título de la página actual
  const getPageTitle = () => {
    if (pathname.includes('/users')) return 'Usuarios';
    if (pathname.includes('/products')) return 'Productos';
    if (pathname === '/') return 'Inicio';
    return 'Gym App';
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom shadow-sm">
      <div className="container-fluid px-4">
        {/* Título de la página */}
        <h1 className="navbar-brand mb-0 h4 fw-bold">
          {getPageTitle()}
        </h1>

        {/* Espaciador */}
        <div className="ms-auto d-flex align-items-center gap-3">
          {/* Información del usuario */}
          <div className="d-none d-md-flex align-items-center gap-2">
            <div className="avatar bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" 
                 style={{ width: '40px', height: '40px' }}>
              <span className="fw-bold">{userName.charAt(0).toUpperCase()}</span>
            </div>
            <div className="d-flex flex-column">
              <small className="fw-semibold text-dark">{userName}</small>
              <small className="text-muted" style={{ fontSize: '0.75rem' }}>
                <span className="badge bg-success-subtle text-success">En línea</span>
              </small>
            </div>
          </div>

          {/* Botón de cerrar sesión */}
          <button
            onClick={handleLogout}
            className="btn btn-outline-danger btn-sm"
            title="Cerrar sesión"
          >
            <span className="d-none d-md-inline">Cerrar Sesión</span>
            <span className="d-md-none">🚪</span>
          </button>
        </div>
      </div>
    </nav>
  );
}

