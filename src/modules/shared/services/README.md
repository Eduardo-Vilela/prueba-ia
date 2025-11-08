# 🏗️ Servicios Compartidos

## 📋 ¿Qué son los servicios compartidos?

Son servicios que **se reutilizan en múltiples módulos** de la aplicación. En lugar de duplicar código, los centralizamos aquí para mantener el principio DRY (Don't Repeat Yourself).

---

## 🎯 ¿Cuándo crear un servicio compartido?

### ✅ **SÍ debería ser compartido si:**
- Se usa en **2 o más módulos** diferentes
- Son **datos de catálogo** (roles, categorías, estados, etc.)
- Son **datos de configuración** del sistema
- Se usan en **filtros, selects, o dropdowns** en diferentes páginas

### ❌ **NO debería ser compartido si:**
- Solo se usa en **un módulo específico**
- Son datos específicos de una entidad (usuarios, productos, etc.)

---

## 📂 Estructura de Archivos

```
src/modules/shared/
├── api/
│   └── axiosInstance.ts        - Instancia de axios (compartida)
├── services/
│   └── rolesService.ts         - Servicio de roles (compartido)
│   └── [otros servicios...]
├── types/
│   └── balanzaTypes.ts         - Tipos compartidos
└── mocks/
    └── [archivos de mocking]
```

---

## 🔧 Servicios Compartidos Actuales

### 1. **rolesService.ts** ✅

**Endpoint:** `/roles/list`, `/roles/{uuid}`

**Uso:**
```typescript
import { getAllRoles } from '@/modules/shared/services/rolesService';

const roles = await getAllRoles();
// Devuelve: [{ uuid: "...", name: "Administrador", ... }, ...]
```

**Se usa en:**
- ✅ Formulario de creación de usuarios
- ✅ Formulario de edición de usuarios
- 🔄 Filtros de usuarios (futuro)
- 🔄 Reportes por rol (futuro)

---

## 📦 Componentes Reutilizables

### 1. **RoleSelect.tsx** ✅

**Ubicación:** `src/components/RoleSelect.tsx`

**Descripción:** Select/dropdown de roles que carga automáticamente desde la API.

**Props:**
```typescript
interface RoleSelectProps {
  value: string;              // UUID del rol seleccionado
  onChange: (value: string) => void;  // Callback al cambiar
  required?: boolean;         // Si el campo es requerido
  disabled?: boolean;         // Si el campo está deshabilitado
  label?: string;            // Label personalizado
  placeholder?: string;       // Placeholder personalizado
}
```

**Uso:**
```typescript
import RoleSelect from '@/components/RoleSelect';

const [roleUuid, setRoleUuid] = useState('');

<RoleSelect
  value={roleUuid}
  onChange={setRoleUuid}
  required
/>
```

**Características:**
- ✅ Carga automática de roles desde `/roles/list`
- ✅ Loading state mientras carga
- ✅ Manejo de errores
- ✅ Muestra nombre y descripción del rol
- ✅ Contador de roles disponibles

---

## 🚀 Cómo Agregar Nuevos Servicios Compartidos

### Ejemplo: Servicio de Categorías

**1. Crear el servicio:** `src/modules/shared/services/categoriesService.ts`

```typescript
import { api } from '@/modules/shared/api/axiosInstance';

export interface BalanzaCategory {
  uuid: string;
  name: string;
  description?: string;
}

export const getAllCategories = async (): Promise<BalanzaCategory[]> => {
  try {
    const response = await api.get('/categories/list');
    // Manejar paginación si es necesario
    return Array.isArray(response.data) ? response.data : response.data.items;
  } catch (error: any) {
    console.error('Error al obtener categorías:', error);
    throw new Error('No se pudieron cargar las categorías');
  }
};
```

**2. Crear el componente:** `src/components/CategorySelect.tsx`

```typescript
'use client';

import { useState, useEffect } from 'react';
import { getAllCategories, BalanzaCategory } from '@/modules/shared/services/categoriesService';

interface CategorySelectProps {
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}

export default function CategorySelect({ value, onChange, required }: CategorySelectProps) {
  const [categories, setCategories] = useState<BalanzaCategory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      const data = await getAllCategories();
      setCategories(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <select
      className="form-select"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      required={required}
      disabled={loading}
    >
      <option value="">{loading ? 'Cargando...' : 'Seleccionar...'}</option>
      {categories.map((cat) => (
        <option key={cat.uuid} value={cat.uuid}>
          {cat.name}
        </option>
      ))}
    </select>
  );
}
```

**3. Usar en cualquier formulario:**

```typescript
import CategorySelect from '@/components/CategorySelect';

<CategorySelect
  value={categoryUuid}
  onChange={setCategoryUuid}
  required
/>
```

---

## 🎯 Ventajas de esta Arquitectura

### ✅ **Reutilización:**
- Un solo servicio se usa en múltiples lugares
- No duplicas código

### ✅ **Mantenibilidad:**
- Si la API cambia, solo actualizas un archivo
- Fácil de encontrar y modificar

### ✅ **Consistencia:**
- Todos los dropdowns de roles se ven igual
- Mismo comportamiento en toda la app

### ✅ **Performance:**
- Los componentes pueden cachear datos
- Evitas múltiples llamadas a la misma API

### ✅ **Escalabilidad:**
- Fácil agregar nuevos servicios compartidos
- Patrón claro y replicable

---

## 📊 Servicios Compartidos vs. Servicios de Módulo

### **Servicios Compartidos** (`src/modules/shared/services/`)
```
rolesService.ts        - Roles del sistema
categoriesService.ts   - Categorías (futuro)
statusService.ts       - Estados (futuro)
permissionsService.ts  - Permisos (futuro)
```

**Características:**
- Se usan en **múltiples módulos**
- Datos de **catálogo/configuración**
- Suelen ser **solo lectura** (GET)

### **Servicios de Módulo** (`src/modules/{modulo}/`)
```
users/balanzaService.ts      - CRUD de usuarios
products/balanzaService.ts   - CRUD de productos
clients/balanzaService.ts    - CRUD de clientes
```

**Características:**
- Se usan **solo en ese módulo**
- CRUD completo (GET, POST, PUT, DELETE)
- Lógica específica del dominio

---

## 🧪 Ejemplo de Uso Completo

### Formulario de Usuario con RoleSelect

```typescript
import RoleSelect from '@/components/RoleSelect';

export default function UserForm() {
  const [firstName, setFirstName] = useState('');
  const [roleUuid, setRoleUuid] = useState('');

  return (
    <form>
      <input
        value={firstName}
        onChange={(e) => setFirstName(e.target.value)}
        placeholder="Nombre"
      />

      {/* Componente reutilizable */}
      <RoleSelect
        value={roleUuid}
        onChange={setRoleUuid}
        required
      />

      <button type="submit">Crear Usuario</button>
    </form>
  );
}
```

---

## 🎨 Componentes Reutilizables Disponibles

### **RoleSelect** ✅
```typescript
<RoleSelect
  value={roleUuid}
  onChange={setRoleUuid}
  required
  label="Rol del Usuario"
  placeholder="Selecciona un rol..."
/>
```

### **Futuros componentes** (según necesidad):
- `CategorySelect` - Para categorías de productos
- `StatusSelect` - Para estados (activo/inactivo)
- `CompanySelect` - Para empresas
- `PermissionCheckboxes` - Para permisos múltiples

---

## 📝 Resumen

| Tipo | Ubicación | Ejemplo | Uso |
|------|-----------|---------|-----|
| **Servicio Compartido** | `shared/services/` | rolesService.ts | Múltiples módulos |
| **Componente Reutilizable** | `components/` | RoleSelect.tsx | Múltiples formularios |
| **Servicio de Módulo** | `{modulo}/` | users/balanzaService.ts | Un solo módulo |
| **Componente de Módulo** | `{modulo}/` | users/Form.tsx | Un solo módulo |

---

**¡Arquitectura limpia y escalable implementada! 🚀**

