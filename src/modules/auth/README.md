# 🔐 Sistema de Autenticación

## Flujo de Autenticación Mejorado

Este módulo ahora incluye **redirección automática** cuando el token JWT expira o es inválido.

---

## 🔄 ¿Cómo Funciona?

### 1. **Login Exitoso**

```
Usuario completa el formulario
         ↓
POST /auth/login
         ↓
Respuesta: { access_token, refresh_token }
         ↓
Tokens guardados en localStorage
         ↓
Redirección a /users
```

**Código:** `LoginForm.tsx` líneas 25-32

---

### 2. **Peticiones Autenticadas**

Cada vez que haces una petición a la API:

```typescript
// axiosInstance.ts - Interceptor Request
config.headers.Authorization = `Bearer ${localStorage.getItem('access_token')}`;
```

---

### 3. **Token Expirado (401)** ⏰

Cuando el backend responde con `401 Unauthorized`:

```
API responde 401
         ↓
Interceptor detecta error
         ↓
Limpia localStorage
         ↓
Redirección automática a /auth/login?expired=true
         ↓
Muestra mensaje: "⏰ Sesión Expirada"
```

**Código:** `axiosInstance.ts` líneas 50-61

---

## ✨ Mejoras Implementadas

### ✅ Redirección Automática

```typescript
// axiosInstance.ts
if (error.response?.status === 401) {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
  
  if (!currentPath.startsWith('/auth/')) {
    window.location.href = '/auth/login?expired=true';
  }
}
```

### ✅ Mensaje de Sesión Expirada

```typescript
// LoginForm.tsx
const searchParams = useSearchParams();
if (searchParams.get('expired') === 'true') {
  // Muestra alerta warning
}
```

### ✅ Evita Redirecciones Infinitas

Si el usuario ya está en `/auth/login` o `/auth/register`, **NO redirige**.

---

## 🎯 Uso

### Iniciar Sesión

1. Ve a: `http://localhost:3000/auth/login`
2. Ingresa credenciales
3. El token se guarda automáticamente
4. Redirige a `/users`

### Cuando el Token Expira

1. Haces una petición a `/users/list`
2. API responde 401
3. **Automáticamente** te redirige al login
4. Ves mensaje: "⏰ Sesión Expirada"
5. Inicias sesión nuevamente

---

## 🔧 Configuración

### Token Hardcodeado (Desarrollo)

```typescript
// axiosInstance.ts línea 21
const BALANZA_TOKEN = 'tu_token_aqui';
```

### Token desde Variable de Entorno

```env
# .env.local
NEXT_PUBLIC_API_TOKEN=tu_token_aqui
```

### Token desde localStorage (Producción)

El sistema usa **automáticamente** el token guardado después del login.

---

## 📁 Archivos Importantes

- `axiosInstance.ts` - Interceptor con manejo de 401
- `LoginForm.tsx` - Formulario con alerta de expiración
- `authService.ts` - Funciones login/register
- `/auth/login/page.tsx` - Página de login con Suspense

---

## 🚀 Próximas Mejoras Sugeridas

### 1. **Refresh Token Automático**
Implementar renovación automática del token antes de que expire:

```typescript
// Antes de que expire, renovar
if (tokenExpiresSoon()) {
  const newToken = await refreshToken();
  saveTokens(newToken);
}
```

### 2. **Hook useAuth**
Crear hook personalizado:

```typescript
const { user, isAuthenticated, login, logout } = useAuth();
```

### 3. **Protected Routes**
Middleware para proteger rutas:

```typescript
// middleware.ts
if (!isAuthenticated && !isPublicRoute) {
  redirect('/auth/login');
}
```

---

## ✅ Checklist de Testing

- [x] Login guarda tokens en localStorage
- [x] Peticiones incluyen header Authorization
- [x] Error 401 limpia tokens
- [x] Error 401 redirige a login
- [x] Muestra mensaje de sesión expirada
- [x] No redirige si ya estás en /auth/*
- [ ] Refresh token funcional
- [ ] Logout limpia todo

---

**Última actualización:** Noviembre 2025  
**Autor:** Sistema de Autenticación Mejorado

