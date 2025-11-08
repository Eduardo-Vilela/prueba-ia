/**
 * Página dinámica para listar elementos de cualquier módulo
 * Ruta: /[module] (ej: /users, /products)
 * Server Component con Suspense para streaming SSR
 */

import { Suspense } from 'react';
import Link from 'next/link';

interface PageProps {
  params: {
    module: string;
  };
}

// Mapeo de módulos válidos (puedes extender esto)
const validModules = ['users', 'products'];

export default async function ModulePage({ params }: PageProps) {
  const { module } = params;

  // Validar que el módulo existe
  if (!validModules.includes(module)) {
    return (
      <div className="container mt-5">
        <div className="alert alert-warning">
          <h4>Módulo no encontrado</h4>
          <p>El módulo <strong>{module}</strong> no existe.</p>
          <Link href="/" className="btn btn-primary">
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  // Importar dinámicamente el componente List
  let ListComponent;
  try {
    const componentName = module === 'products' ? 'ProductList' : 'UserList';
    const moduleImport = await import(`@/components/${componentName}`);
    ListComponent = moduleImport.default;
  } catch (error) {
    console.error(`Error al cargar módulo ${module}:`, error);
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">
          Error al cargar el módulo {module}
        </div>
      </div>
    );
  }

  // Capitalize first letter para título
  const moduleTitle = module.charAt(0).toUpperCase() + module.slice(1);

  return (
    <div className="container mt-4">
      {/* Header con título y botón crear */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>{moduleTitle}</h1>
        <Link href={`/${module}/create`} className="btn btn-primary">
          + Crear {moduleTitle.slice(0, -1)}
        </Link>
      </div>

      {/* Lista con Suspense para streaming */}
      <Suspense
        fallback={
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>
            <p className="mt-3 text-muted">Cargando {module}...</p>
          </div>
        }
      >
        <ListComponent />
      </Suspense>
    </div>
  );
}

