# 🏗️ Nueva Arquitectura del Proyecto

## 📁 Estructura Organizada por Tipo

Este proyecto ahora utiliza una arquitectura **organizada por tipo de archivo** en lugar de por módulos/features. Esto facilita la creación de componentes genéricos y reutilizables.

### Estructura Principal

```
src/
├── components/          # Todos los componentes React
│   ├── UserForm.tsx
│   ├── UserList.tsx
│   ├── ProductForm.tsx
│   ├── ProductList.tsx
│   ├── RoleSelect.tsx
│   ├── Sidebar.tsx
│   └── index.ts        # Exports consolidados
│
├── stores/             # Todos los Zustand stores
│   ├── usersStore.ts
│   ├── productsStore.ts
│   ├── rolesStore.ts
│   └── index.ts        # Exports consolidados
│
├── services/           # Todos los servicios de API
│   ├── usersService.ts
│   ├── productsService.ts
│   ├── rolesService.ts
│   └── index.ts        # Exports consolidados
│
├── types/              # Todos los tipos TypeScript
│   └── index.ts        # Tipos consolidados
│
└── modules/            # Módulos legacy (mantener por ahora)
    ├── auth/
    ├── clients/
    └── shared/
```

## 📦 Importaciones Simplificadas

### ✅ Importar desde índices consolidados

```typescript
// Componentes
import { UserForm, ProductForm, RoleSelect } from '@/components';

// Stores
import { useUsersStore, useProductsStore } from '@/stores';

// Services
import { getAllUsers, createProduct } from '@/services';

// Types
import { BalanzaUser, BalanzaProduct, CreateUserPayload } from '@/types';
```

### ✅ Importar directamente desde archivos

```typescript
// También válido si prefieres ser explícito
import { useUsersStore } from '@/stores/usersStore';
import UserForm from '@/components/UserForm';
```

## 🎯 Ventajas de esta Arquitectura

### 1. **Componentes Genéricos**
Facilita la creación de componentes reutilizables que funcionan para múltiples entidades:

```typescript
// Futuro: GenericForm que funciona para users, products, etc.
<GenericForm 
  entity="users"
  fields={userFields}
  onSubmit={handleSubmit}
/>
```

### 2. **Menos Anidación**
```
❌ Antes: src/modules/users/components/UserForm.tsx
✅ Ahora:  src/components/UserForm.tsx
```

### 3. **Fácil Localización**
- ¿Buscas un componente? → `src/components/`
- ¿Buscas un store? → `src/stores/`
- ¿Buscas un servicio? → `src/services/`

### 4. **Imports Limpios**
Todos los archivos exportan desde un `index.ts` central:

```typescript
// Un solo import para múltiples elementos
import { UserForm, ProductForm } from '@/components';
```

## 🔄 Migración Completada

### Archivos Movidos

#### Components (6 archivos)
- ✅ `UserForm.tsx` - Formulario de usuarios
- ✅ `UserList.tsx` - Lista de usuarios
- ✅ `ProductForm.tsx` - Formulario de productos
- ✅ `ProductList.tsx` - Lista de productos
- ✅ `RoleSelect.tsx` - Selector de roles (actualizado)
- ✅ `Sidebar.tsx` - Barra lateral (existente)

#### Stores (3 archivos)
- ✅ `usersStore.ts` - Store de usuarios con cache
- ✅ `productsStore.ts` - Store de productos con cache
- ✅ `rolesStore.ts` - Store de roles con cache

#### Services (3 archivos)
- ✅ `usersService.ts` - CRUD de usuarios
- ✅ `productsService.ts` - CRUD de productos
- ✅ `rolesService.ts` - Servicio de roles

#### Types (1 archivo consolidado)
- ✅ `index.ts` - Todos los tipos, interfaces y payloads

### Importaciones Actualizadas
- ✅ `src/app/[module]/page.tsx` - Página de listado
- ✅ `src/app/[module]/create/page.tsx` - Página de creación
- ✅ `src/app/[module]/[id]/edit/page.tsx` - Página de edición
- ✅ `src/components/RoleSelect.tsx` - Componente RoleSelect

### Limpieza
- ✅ Eliminadas carpetas `src/modules/users/` y `src/modules/products/`
- ✅ Sin errores de linter
- ✅ Todas las rutas actualizadas

## 🚀 Próximos Pasos Sugeridos

### 1. Crear Componentes Genéricos
Ahora que los formularios están juntos, puedes crear un `GenericForm`:

```typescript
// src/components/GenericForm.tsx
interface GenericFormProps<T> {
  entity: string;
  fields: FormField[];
  initialData?: T;
  onSubmit: (data: T) => Promise<void>;
}
```

### 2. Refactorizar Código Duplicado
Observa las similitudes entre `UserList` y `ProductList` para crear un `GenericList`.

### 3. Hooks Personalizados
Crear hooks genéricos en `src/hooks/`:

```typescript
// src/hooks/useEntityCRUD.ts
export function useEntityCRUD(entityType: 'users' | 'products') {
  // Lógica reutilizable
}
```

## 📚 Convenciones

### Nombres de Archivos
- Componentes: `PascalCase.tsx` (ej: `UserForm.tsx`)
- Stores: `camelCase.ts` (ej: `usersStore.ts`)
- Services: `camelCase.ts` (ej: `usersService.ts`)
- Types: `index.ts` con exports nombrados

### Exports
- Componentes: `export default ComponentName`
- Services: `export const serviceName`
- Stores: `export const useStoreName`
- Types: `export interface TypeName`

## 🔍 Estructura Legacy

Los siguientes módulos se mantienen en `src/modules/` por ahora:

- **auth/** - Autenticación y registro
- **clients/** - Servicio de clientes Balanza
- **shared/** - API, hooks, y tipos compartidos

Considera migrar estos también cuando sea apropiado.

## ✨ Conclusión

Esta nueva arquitectura está optimizada para:
- ✅ Componentes genéricos y reutilizables
- ✅ Menos duplicación de código
- ✅ Importaciones más limpias
- ✅ Mejor escalabilidad
- ✅ Fácil mantenimiento

---

**Última actualización:** Noviembre 2025  
**Migración completada:** ✅ 100%

