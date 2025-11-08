/**
 * Página de inicio (home)
 * Ruta: /
 */

import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          {/* Hero section */}
          <div className="text-center mb-5">
            <h1 className="display-3 fw-bold mb-3">
              💪 Bienvenido a Gym App
            </h1>
            <p className="lead text-muted">
              Sistema integral de gestión para tu gimnasio. Administra usuarios,
              productos y más desde una sola plataforma.
            </p>
          </div>

          {/* Feature cards */}
          <div className="row g-4 mb-5">
            <div className="col-md-6">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body text-center p-4">
                  <div className="display-4 mb-3">👥</div>
                  <h3 className="card-title h5">Gestión de Usuarios</h3>
                  <p className="card-text text-muted">
                    Administra miembros, entrenadores y personal desde un panel intuitivo.
                  </p>
                  <Link href="/users" className="btn btn-primary mt-3">
                    Ver Usuarios
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body text-center p-4">
                  <div className="display-4 mb-3">🛒</div>
                  <h3 className="card-title h5">Catálogo de Productos</h3>
                  <p className="card-text text-muted">
                    Gestiona inventario de suplementos, equipamiento y más.
                  </p>
                  <Link href="/products" className="btn btn-primary mt-3">
                    Ver Productos
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Tech stack info */}
          <div className="card bg-light border-0 shadow-sm">
            <div className="card-body p-4">
              <h4 className="card-title mb-3">🚀 Stack Tecnológico</h4>
              <div className="row">
                <div className="col-md-6">
                  <ul className="list-unstyled">
                    <li className="mb-2">✅ Next.js 14 (App Router)</li>
                    <li className="mb-2">✅ TypeScript</li>
                    <li className="mb-2">✅ React Server Components</li>
                  </ul>
                </div>
                <div className="col-md-6">
                  <ul className="list-unstyled">
                    <li className="mb-2">✅ Bootstrap 5 + SCSS</li>
                    <li className="mb-2">✅ Axios con interceptores</li>
                    <li className="mb-2">✅ Arquitectura modular CRUD</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* CTA section */}
          <div className="text-center mt-5">
            <p className="text-muted mb-3">¿Aún no tienes cuenta?</p>
            <div className="d-flex gap-3 justify-content-center">
              <Link href="/auth/login" className="btn btn-outline-primary btn-lg">
                Iniciar Sesión
              </Link>
              <Link href="/auth/register" className="btn btn-primary btn-lg">
                Registrarse
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

