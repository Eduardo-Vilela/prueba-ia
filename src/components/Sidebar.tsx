/**
 * Sidebar de navegación
 * Menú lateral con links principales
 */

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();
  
  const isActive = (path: string) => {
    return pathname === path || pathname.startsWith(path + '/');
  };
  return (
    <aside
      className="bg-dark text-white d-flex flex-column p-3"
      style={{ width: '250px', minHeight: '100vh' }}
    >
      {/* Logo / Brand */}
      <div className="mb-4">
        <Link href="/" className="text-white text-decoration-none">
          <h3 className="mb-0">💪 Gym App</h3>
        </Link>
        <small className="text-muted">v1.0.0</small>
      </div>

      {/* Navegación */}
      <nav className="flex-grow-1">
        <ul className="nav nav-pills flex-column gap-2">
          <li className="nav-item">
            <Link 
              href="/users" 
              className={`nav-link text-white ${isActive('/users') ? 'active bg-primary' : ''}`}
            >
              👥 Usuarios
            </Link>
          </li>
          <li className="nav-item">
            <Link 
              href="/products" 
              className={`nav-link text-white ${isActive('/products') ? 'active bg-primary' : ''}`}
            >
              🛒 Productos
            </Link>
          </li>
        </ul>
      </nav>

      {/* Footer info */}
      <div className="mt-auto pt-3 border-top border-secondary">
        <small className="text-muted">
          © 2025 Gym App
          <br />
          <span className="text-success">
            ✅ Sesión activa
          </span>
        </small>
      </div>
    </aside>
  );
}

