/**
 * Formulario de Login - Client Component
 * Permite autenticación y guarda token en localStorage
 */

'use client';

import { useState, FormEvent, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { login, saveTokens } from './authService';

export default function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showExpiredWarning, setShowExpiredWarning] = useState(false);

  useEffect(() => {
    // Mostrar alerta si viene desde una redirección por token expirado
    if (searchParams.get('expired') === 'true') {
      setShowExpiredWarning(true);
    }
  }, [searchParams]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await login({ email, password });
      
      // Guardar tokens con opción de "Recordarme"
      // Si rememberMe = true: cookie persistente (8h)
      // Si rememberMe = false: cookie de sesión (se borra al cerrar navegador)
      saveTokens(response.access_token, response.refresh_token, rememberMe);

      // Guardar información del usuario para el Navbar
      if (response.user) {
        const userName = `${response.user.firstName || ''} ${response.user.lastName || ''}`.trim() || response.user.email;
        localStorage.setItem('user_name', userName);
        localStorage.setItem('user_email', response.user.email);
      }

      // IMPORTANTE: Usar window.location.href en lugar de router.push()
      // Razón: router.push() es navegación client-side y las cookies no se envían
      // inmediatamente al servidor. El middleware necesita leer las cookies desde
      // el request.headers, lo cual solo funciona con navegación hard (server-side).
      window.location.href = '/users';
    } catch (err: any) {
      setError(err.message || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h2 className="card-title mb-4">Iniciar Sesión</h2>
        
        {showExpiredWarning && (
          <div className="alert alert-warning alert-dismissible fade show" role="alert">
            <strong>⏰ Sesión Expirada</strong>
            <br />
            Tu token ha expirado. Por favor, inicia sesión nuevamente.
            <button 
              type="button" 
              className="btn-close" 
              onClick={() => setShowExpiredWarning(false)}
              aria-label="Close"
            ></button>
          </div>
        )}
        
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
              disabled={loading}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Contraseña
            </label>
            <input
              type="password"
              className="form-control"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              disabled={loading}
            />
          </div>

          <div className="mb-3 form-check">
            <input
              type="checkbox"
              className="form-check-input"
              id="rememberMe"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              disabled={loading}
            />
            <label className="form-check-label" htmlFor="rememberMe">
              Recordarme por 8 horas
            </label>
            <div className="form-text">
              {rememberMe ? (
                <small className="text-success">
                  🍪 Se guardarán cookies persistentes
                </small>
              ) : (
                <small className="text-muted">
                  🔒 Cookies de sesión (se borran al cerrar navegador)
                </small>
              )}
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading ? 'Iniciando sesión...' : 'Ingresar'}
          </button>
        </form>

        <div className="mt-3 text-center">
          <a href="/auth/register" className="text-decoration-none">
            ¿No tienes cuenta? Regístrate
          </a>
        </div>
      </div>
    </div>
  );
}

