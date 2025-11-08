# 💪 Gym Frontend - Sistema Modular de Gestión

Sistema completo de gestión para gimnasios construido con **Next.js 14 (App Router)**, **TypeScript**, **Bootstrap** y **Axios**. Implementa arquitectura modular con rutas dinámicas para CRUD genérico.

## 🚀 Características

- ✅ **Next.js 14 App Router** con Server Components y Streaming SSR
- ✅ **Rutas dinámicas genéricas** `/[module]` para CRUD reutilizable
- ✅ **TypeScript** estricto en todo el proyecto
- ✅ **Bootstrap 5** con SCSS modules para estilos
- ✅ **Axios centralizado** con interceptor de autenticación
- ✅ **Autenticación JWT** con localStorage
- ✅ **Suspense** para streaming de datos
- ✅ **Arquitectura modular** fácilmente extensible

## 📦 Stack Tecnológico

- **Framework:** Next.js 14.0.4
- **Lenguaje:** TypeScript 5
- **UI:** Bootstrap 5.3.2 + SCSS
- **HTTP Client:** Axios 1.6.2
- **Node:** >= 18.x

## 🔧 Instalación

### 1. Navegar a la carpeta del proyecto

El proyecto está en tu Desktop:

```bash
cd C:\Users\Edu\Desktop\gym-frontend
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

El archivo `.env.local` ya está creado. Edítalo para cambiar la URL de tu API:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

⚠️ **IMPORTANTE:** Cambia esta URL por la de tu servidor backend real.

### 4. Ejecutar en desarrollo

```bash
npm run dev
```

La aplicación estará disponible en: **http://localhost:3000**

## 🗺️ Rutas de la Aplicación

### Rutas Públicas
- `/` - Página de inicio
- `/auth/login` - Iniciar sesión
- `/auth/register` - Crear cuenta

### Rutas Dinámicas (requieren auth)
- `/users` - Lista de usuarios (SSR streaming)
- `/users/create` - Crear usuario
- `/users/:id/edit` - Editar usuario

- `/products` - Lista de productos (SSR streaming)
- `/products/create` - Crear producto
- `/products/:id/edit` - Editar producto

## 🔑 Configuración de la API

### Endpoints esperados por el backend

#### Autenticación
- `POST /auth/login` - Body: `{ email, password }` - Response: `{ token, user }`
- `POST /auth/register` - Body: `{ email, password, name }` - Response: `{ token, user }`

#### Usuarios
- `GET /users` - Lista todos los usuarios
- `GET /users/:id` - Obtiene un usuario por ID
- `POST /users` - Crea nuevo usuario
- `PUT /users/:id` - Actualiza usuario
- `DELETE /users/:id` - Elimina usuario

#### Productos
- `GET /products` - Lista todos los productos
- `GET /products/:id` - Obtiene un producto por ID
- `POST /products` - Crea nuevo producto
- `PUT /products/:id` - Actualiza producto
- `DELETE /products/:id` - Elimina producto

### Headers de autenticación

Todas las peticiones (excepto login/register) incluyen automáticamente:

```
Authorization: Bearer <token>
```

El token se guarda en `localStorage` al hacer login/registro.

## 📝 Agregar Nuevos Módulos

Para agregar un nuevo módulo (ej: `classes`):

### 1. Crear estructura en `/src/modules/classes/`

```
src/modules/classes/
├── types.ts          # Interfaces TypeScript
├── service.ts        # Llamadas a la API
├── ListAsync.tsx     # Server Component (lista)
└── Form.tsx          # Client Component (crear/editar)
```

### 2. Agregar a rutas válidas

En los siguientes archivos, añadir `'classes'` al array `validModules`:
- `src/app/[module]/page.tsx`
- `src/app/[module]/create/page.tsx`
- `src/app/[module]/[id]/edit/page.tsx`

### 3. Actualizar Sidebar

En `src/components/Sidebar.tsx`, agregar link:

```tsx
<li className="nav-item">
  <Link href="/classes" className="nav-link text-white">
    📅 Clases
  </Link>
</li>
```

¡Listo! Las rutas `/classes`, `/classes/create` y `/classes/:id/edit` funcionarán automáticamente.

## 🚀 Comandos Disponibles

```bash
# Desarrollo
npm run dev          # http://localhost:3000

# Producción
npm run build        # Compilar para producción
npm start            # Ejecutar build compilado

# Linting
npm run lint         # Verificar código
```

## 🔒 Consideraciones de Seguridad

### localStorage vs httpOnly Cookies

**Estado actual:** El token JWT se guarda en `localStorage`.

**Limitación conocida:** `localStorage` es vulnerable a ataques XSS.

**Alternativa recomendada para producción:**
1. Usar cookies `httpOnly` para el token
2. Implementar endpoint `/auth/me` para validar sesión
3. Crear middleware de Next.js para proteger rutas

## 📚 Recursos

- [Next.js Documentation](https://nextjs.org/docs)
- [Bootstrap 5 Docs](https://getbootstrap.com/docs/5.3)
- [Axios Documentation](https://axios-http.com/docs/intro)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 📄 Licencia

Este proyecto es código abierto y está disponible bajo la licencia MIT.

---

**Commit sugerido:**
```
feat: scaffold modular Next.js app with generic [module] routing + axios + auth module (login/register)
```

**Desarrollado con ❤️ usando Next.js + TypeScript + Bootstrap**

