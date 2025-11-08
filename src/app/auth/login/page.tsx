/**
 * Página de Login
 * Ruta: /auth/login
 * Ruta pública (no requiere autenticación)
 */

import { Suspense } from 'react';
import LoginForm from '@/modules/auth/LoginForm';

export default function LoginPage() {
  return (
    <div className="container">
      <div className="row justify-content-center align-items-center min-vh-100">
        <div className="col-md-6 col-lg-5">
          <div className="text-center mb-4">
            <h1 className="display-5">Gym App</h1>
            <p className="text-muted">Gestión integral de tu gimnasio</p>
          </div>
          
          <Suspense fallback={<div>Cargando...</div>}>
            <LoginForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

