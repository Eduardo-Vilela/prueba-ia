/**
 * Página dinámica para crear elementos de cualquier módulo
 * Ruta: /[module]/create (ej: /users/create, /products/create)
 * Client Component (formulario)
 */

import Link from 'next/link';

interface PageProps {
  params: {
    module: string;
  };
}

const validModules = ['users', 'products'];

export default async function CreatePage({ params }: PageProps) {
  const { module } = params;

  // Validar módulo
  if (!validModules.includes(module)) {
    return (
      <div className="container mt-5">
        <div className="alert alert-warning">
          Módulo no encontrado: {module}
        </div>
      </div>
    );
  }

  // Importar dinámicamente el Form
  let FormComponent;
  try {
    const componentName = module === 'products' ? 'ProductForm' : 'UserForm';
    const moduleImport = await import(`@/components/${componentName}`);
    FormComponent = moduleImport.default;
  } catch (error) {
    console.error(`Error al cargar formulario de ${module}:`, error);
    return (
      <div className="container mt-5">
        <div className="alert alert-danger">
          Error al cargar el formulario
        </div>
      </div>
    );
  }

  const moduleTitle = module.charAt(0).toUpperCase() + module.slice(1);

  return (
    <div className="container mt-4">
      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="mb-4">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">
            <Link href={`/${module}`}>{moduleTitle}</Link>
          </li>
          <li className="breadcrumb-item active" aria-current="page">
            Crear
          </li>
        </ol>
      </nav>

      {/* Formulario */}
      <FormComponent />
    </div>
  );
}

