/**
 * Middleware de Next.js para protección de rutas
 * Verifica autenticación antes de permitir acceso a rutas protegidas
 */

import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Rutas públicas (accesibles sin autenticación)
const publicRoutes = ['/auth/login', '/auth/register'];

// Rutas de autenticación (si ya tienes sesión, redirige a home)
const authRoutes = ['/auth/login', '/auth/register'];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Obtener token desde cookies (guardado por authService)
  const token = request.cookies.get('access_token')?.value;
  
  // Página principal "/" - redirigir según autenticación
  if (pathname === '/') {
    if (token) {
      // Con sesión → ir a usuarios
      return NextResponse.redirect(new URL('/users', request.url));
    } else {
      // Sin sesión → ir a login
      return NextResponse.redirect(new URL('/auth/login', request.url));
    }
  }
  
  // Si NO hay token y está intentando acceder a ruta protegida
  const isProtectedRoute = !publicRoutes.includes(pathname) && 
                           !pathname.startsWith('/_next') && 
                           !pathname.startsWith('/api') &&
                           !pathname.startsWith('/auth');
  
  if (!token && isProtectedRoute) {
    // Redirigir a login con la ruta de destino
    const loginUrl = new URL('/auth/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }
  
  // Si HAY token y está intentando acceder a rutas de auth
  if (token && authRoutes.includes(pathname)) {
    // Redirigir a usuarios (home)
    return NextResponse.redirect(new URL('/users', request.url));
  }
  
  return NextResponse.next();
}

// Configurar qué rutas deben pasar por el middleware
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).)*',
  ],
};

