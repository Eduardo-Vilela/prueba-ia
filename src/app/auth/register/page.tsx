/**
 * Página de Registro
 * Ruta: /auth/register
 * Ruta pública (no requiere autenticación)
 */

import RegisterForm from '@/modules/auth/RegisterForm';

export default function RegisterPage() {
  return (
    <div className="container">
      <div className="row justify-content-center align-items-center min-vh-100">
        <div className="col-md-6 col-lg-5">
          <div className="text-center mb-4">
            <h1 className="display-5">Gym App</h1>
            <p className="text-muted">Crea tu cuenta para comenzar</p>
          </div>
          
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}

