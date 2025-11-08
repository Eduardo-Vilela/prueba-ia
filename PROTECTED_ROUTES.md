# 🔐 Sistema de Rutas Protegidas

## Implementación Completa de Autenticación y Protección de Rutas

Este documento explica el sistema de **rutas protegidas** implementado en la aplicación.

---

## 🎯 Objetivos Implementados

✅ **Sin sesión** → Solo ver páginas de autenticación (`/auth/login`, `/auth/register`)  
✅ **Con sesión** → Acceso completo a módulos (`/users`, `/products`, etc.)  
✅ **Redirección automática** según estado de autenticación  
✅ **Sidebar oculto** en páginas de auth  
✅ **Botón de logout** funcional  
✅ **Cookies + localStorage** para persistencia en servidor y cliente  

---

## 📁 Archivos Modificados/Creados

### 1. **`middleware.ts`** (Nuevo)
Intercepta todas las peticiones y verifica autenticación:

```typescript
// Sin sesión + ruta protegida → Redirige a /auth/login
// Con sesión + ruta de auth → Redirige a /users
// Página principal "/" → Redirige según sesión
```

**Ubicación:** Raíz del proyecto

---

### 2. **`src/modules/auth/authService.ts`** (Actualizado)
Ahora guarda tokens en **localStorage Y cookies** con opción de "Recordarme":

```typescript
// Función actualizada con parámetro rememberMe
export const saveTokens = (
  accessToken: string, 
  refreshToken: string, 
  rememberMe: boolean = false
): void => {
  localStorage.setItem('access_token', accessToken);
  
  if (rememberMe) {
    // Cookie persistente (8 horas)
    document.cookie = `access_token=${accessToken}; path=/; max-age=28800`;
  } else {
    // Cookie de sesión (se borra al cerrar navegador)
    document.cookie = `access_token=${accessToken}; path=/`;
  }
};
```

**Por qué cookies:** El middleware se ejecuta en el servidor y solo puede leer cookies.  
**Por qué rememberMe:** El usuario decide si quiere persistencia o no.

---

### 3. **`src/components/ClientLayout.tsx`** (Nuevo)
Layout inteligente que **oculta el Sidebar** en páginas de auth:

```typescript
const isAuthPage = pathname.startsWith('/auth/');

if (isAuthPage) {
  return <main>{children}</main>; // Sin sidebar
}

return (
  <div className="d-flex">
    <Sidebar />
    <main>{children}</main>
  </div>
);
```

---

### 4. **`src/components/Sidebar.tsx`** (Actualizado)
Ahora es **Client Component** con botón de logout:

```typescript
'use client';

const handleLogout = () => {
  removeToken(); // Limpia localStorage + cookies
  router.push('/auth/login');
};
```

**Cambios:**
- ❌ Removidos enlaces a `/auth/login` y `/auth/register` (ya no son necesarios)
- ✅ Agregado botón **🚪 Cerrar Sesión**
- ✅ Muestra "✅ Sesión activa" en footer

---

### 5. **`src/app/layout.tsx`** (Actualizado)
Usa el nuevo `ClientLayout`:

```typescript
<body>
  <ClientLayout>
    {children}
  </ClientLayout>
</body>
```

---

### 6. **`src/modules/shared/api/axiosInstance.ts`** (Actualizado)
Limpia **cookies además de localStorage** cuando el token expira:

```typescript
if (error.response?.status === 401) {
  localStorage.removeItem('access_token');
  document.cookie = 'access_token=; path=/; max-age=0'; // ← Nuevo
  window.location.href = '/auth/login?expired=true';
}
```

---

## 🔄 Flujo de Autenticación

### Escenario 1: Usuario sin sesión

```
Usuario visita http://localhost:3000
         ↓
middleware.ts detecta: NO hay cookie 'access_token'
         ↓
Redirige a /auth/login
         ↓
ClientLayout oculta Sidebar
         ↓
Usuario ve formulario de login fullscreen
```

---

### Escenario 2: Usuario inicia sesión

```
Usuario completa formulario en /auth/login
         ↓
Usuario decide: ☑ Recordarme (o no)
         ↓
POST /auth/login → API responde con tokens
         ↓
authService.saveTokens(token, refreshToken, rememberMe) guarda en:
  - localStorage.setItem('access_token', token)
  - Cookie persistente (si rememberMe=true) o de sesión (si false)
         ↓
Redirige a /users
         ↓
middleware.ts detecta: SÍ hay cookie
         ↓
Permite acceso ✅
```

---

### Escenario 3: Usuario con sesión intenta ir a /auth/login

```
Usuario con sesión visita /auth/login
         ↓
middleware.ts detecta: HAY cookie + ruta es /auth/*
         ↓
Redirige automáticamente a /users
```

---

### Escenario 4: Token expira (401)

```
Usuario hace petición GET /users/list
         ↓
API responde 401 Unauthorized
         ↓
axiosInstance interceptor:
  - Limpia localStorage
  - Limpia cookies
  - Redirige a /auth/login?expired=true
         ↓
LoginForm muestra: "⏰ Sesión Expirada"
```

---

### Escenario 5: Usuario hace logout

```
Usuario hace clic en "🚪 Cerrar Sesión"
         ↓
Sidebar.handleLogout():
  - removeToken() limpia localStorage + cookies
  - router.push('/auth/login')
         ↓
middleware.ts detecta: NO hay cookie
         ↓
Permite acceso solo a /auth/* ✅
```

---

## 🛡️ Configuración del Middleware

### Rutas Públicas (Accesibles sin token)
```typescript
const publicRoutes = ['/auth/login', '/auth/register'];
```

### Rutas Protegidas (Requieren token)
**Todas las demás rutas** excepto:
- `/_next/*` (archivos estáticos de Next.js)
- `/api/*` (API routes)
- `/auth/*` (páginas de autenticación)

### Página Principal `/`
```typescript
if (pathname === '/') {
  if (token) {
    return redirect('/users'); // Con sesión
  } else {
    return redirect('/auth/login'); // Sin sesión
  }
}
```

---

## 🎨 UI Mejorada

### Páginas de Auth (`/auth/login`, `/auth/register`)
- ✅ Fullscreen (sin Sidebar)
- ✅ Centrado vertical y horizontal
- ✅ Logo "Gym App" grande
- ✅ Alerta de sesión expirada (si viene de redirección 401)

### Páginas Protegidas (`/users`, `/products`)
- ✅ Sidebar visible
- ✅ Botón "🚪 Cerrar Sesión"
- ✅ Indicador "✅ Sesión activa"
- ✅ Navegación completa

---

## 📊 Comparación Antes vs Ahora

| Característica | ❌ Antes | ✅ Ahora |
|----------------|----------|----------|
| Sin sesión puede ver `/users` | Sí (error 401) | No (redirige a login) |
| Con sesión ve `/auth/login` | Sí | No (redirige a /users) |
| Token guardado solo en localStorage | Sí | No (también en cookies) |
| Sidebar en páginas de auth | Sí | No (oculto) |
| Botón de logout | No | Sí |
| Redirección automática | Parcial | Completa |
| Limpieza de cookies en 401 | No | Sí |

---

## 🧪 Cómo Probar

### 1. **Probar sin sesión**
```bash
# Abre la consola del navegador (F12)
localStorage.clear()
document.cookie = 'access_token=; path=/; max-age=0'

# Ahora intenta ir a:
http://localhost:3000/users
# ✅ Debe redirigir a /auth/login
```

---

### 2. **Probar con sesión**
```bash
# Inicia sesión en:
http://localhost:3000/auth/login

# Luego intenta ir a:
http://localhost:3000/auth/login
# ✅ Debe redirigir a /users
```

---

### 3. **Probar expiración de token**
```bash
# En consola del navegador:
document.cookie = 'access_token=token_invalido; path=/'

# Ve a:
http://localhost:3000/users
# ✅ API responde 401 → Redirige a /auth/login?expired=true
```

---

### 4. **Probar logout**
```bash
# Con sesión activa, haz clic en:
🚪 Cerrar Sesión (en el Sidebar)

# ✅ Debe limpiar todo y redirigir a /auth/login
```

---

## 🔒 Seguridad

### Cookies Configuradas (Opcionales)

**Con "Recordarme" marcado:**
```typescript
document.cookie = `access_token=${token}; path=/; max-age=28800; SameSite=Strict`;
```

**Sin "Recordarme" (default):**
```typescript
document.cookie = `access_token=${token}; path=/; SameSite=Strict`;
```

- **`path=/`** → Cookie disponible en toda la app
- **`max-age=28800`** → (Solo si rememberMe) Expira en 8 horas
- **Sin `max-age`** → (Default) Cookie de sesión, se borra al cerrar navegador
- **`SameSite=Strict`** → Protección contra CSRF

### Nota de Seguridad
⚠️ En producción, considera agregar:
```typescript
Secure; // Solo HTTPS (necesario en producción)
HttpOnly; // No accesible desde JavaScript (mayor seguridad)
```

**Problema con HttpOnly:** Si la cookie es `HttpOnly`, el JavaScript no puede leerla, lo que imposibilita el `localStorage` como backup. Evalúa según tus necesidades.

---

## 🚀 Próximas Mejoras Sugeridas

### 1. **Refresh Token Automático**
```typescript
// Antes de que expire, renovar el token
if (tokenExpiresSoon()) {
  const newToken = await refreshToken();
  saveTokens(newToken, refreshToken);
}
```

### 2. **Persistencia de Ruta Deseada**
```typescript
// middleware.ts ya guarda la ruta:
loginUrl.searchParams.set('redirect', pathname);

// Después del login, redirigir a esa ruta:
const redirect = searchParams.get('redirect') || '/users';
router.push(redirect);
```

### 3. **Indicador de Usuario en Sidebar**
```typescript
const [user, setUser] = useState<User | null>(null);

useEffect(() => {
  const userData = localStorage.getItem('user');
  if (userData) setUser(JSON.parse(userData));
}, []);

// Mostrar avatar y nombre en Sidebar
```

---

## ✅ Checklist de Testing

- [x] Sin sesión redirige a /auth/login
- [x] Con sesión redirige /auth/* a /users
- [x] Página "/" redirige según sesión
- [x] Sidebar oculto en auth
- [x] Sidebar visible en rutas protegidas
- [x] Botón de logout funciona
- [x] Limpia localStorage + cookies al hacer logout
- [x] Error 401 limpia cookies y redirige
- [x] Mensaje "Sesión Expirada" se muestra
- [x] Tokens guardados en cookies Y localStorage
- [x] Checkbox "Recordarme" visible y funcional
- [x] Cookie persistente (8h) cuando checkbox está marcado
- [x] Cookie de sesión (hasta cerrar navegador) cuando NO está marcado
- [x] Feedback visual del checkbox muestra tipo de cookie

---

## 📚 Documentación Relacionada

- `src/modules/auth/REMEMBER_ME.md` - **Sistema de "Recordarme" (Checkbox)**
- `src/modules/auth/README.md` - Sistema de autenticación
- `src/ARCHITECTURE.md` - Nueva arquitectura del proyecto
- `middleware.ts` - Código del middleware (comentado)

---

**Última actualización:** Noviembre 2025  
**Estado:** ✅ Completamente funcional  
**Protección de rutas:** ✅ Implementada

