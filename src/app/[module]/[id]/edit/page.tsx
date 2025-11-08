/**
 * Página dinámica para editar elementos de cualquier módulo
 * Ruta: /[module]/[id]/edit (ej: /users/123/edit, /products/456/edit)
 * Client Component (formulario con datos precargados)
 */

import Link from 'next/link';

interface PageProps {
  params: {
    module: string;
    id: string;
  };
}

const validModules = ['users', 'products'];

export default async function EditPage({ params }: PageProps) {
  const { module, id } = params;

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
            Editar
          </li>
        </ol>
      </nav>

      {/* Formulario con ID para modo edición */}
      <FormComponent id={id} />
    </div>
  );
}

