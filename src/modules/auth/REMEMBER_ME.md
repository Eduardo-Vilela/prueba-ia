# 🍪 Sistema de "Recordarme" con Cookies

## Implementación de Checkbox "Recordarme"

Ahora el usuario **decide** si quiere que sus credenciales persistan o no mediante un checkbox en el formulario de login.

---

## 🎯 Opciones del Usuario

### ✅ Checkbox MARCADO: "Recordarme por 8 horas"

```typescript
rememberMe = true
```

**Comportamiento:**
- ✅ **Cookie persistente** con `max-age=28800` (8 horas)
- ✅ La sesión permanece aunque **cierres el navegador**
- ✅ Después de 8 horas, la cookie expira automáticamente
- ✅ localStorage también guarda los tokens

**Uso:** Para dispositivos personales donde quieres mantener la sesión.

---

### ⬜ Checkbox NO MARCADO: "Cookies de sesión"

```typescript
rememberMe = false
```

**Comportamiento:**
- 🔒 **Cookie de sesión** (sin `max-age`)
- 🔒 La sesión se **borra al cerrar el navegador**
- 🔒 Más seguro para dispositivos compartidos
- 🔒 localStorage mantiene tokens (pero la cookie desaparece)

**Uso:** Para dispositivos compartidos o públicos.

---

## 💻 Implementación Técnica

### 1. **authService.ts - Función Actualizada**

```typescript
export const saveTokens = (
  accessToken: string, 
  refreshToken: string, 
  rememberMe: boolean = false
): void => {
  // Siempre guardar en localStorage
  localStorage.setItem('access_token', accessToken);
  localStorage.setItem('refresh_token', refreshToken);
  
  if (rememberMe) {
    // Cookie persistente (8 horas)
    document.cookie = `access_token=${accessToken}; path=/; max-age=28800; SameSite=Strict`;
    console.log('🍪 Cookies persistentes');
  } else {
    // Cookie de sesión (hasta cerrar navegador)
    document.cookie = `access_token=${accessToken}; path=/; SameSite=Strict`;
    console.log('🔒 Cookies de sesión');
  }
};
```

**Diferencia clave:** La presencia o ausencia de `max-age`.

---

### 2. **LoginForm.tsx - Checkbox Interactivo**

```typescript
const [rememberMe, setRememberMe] = useState(false);

// Al hacer submit
saveTokens(response.access_token, response.refresh_token, rememberMe);
```

**UI del Checkbox:**

```tsx
<div className="mb-3 form-check">
  <input
    type="checkbox"
    id="rememberMe"
    checked={rememberMe}
    onChange={(e) => setRememberMe(e.target.checked)}
  />
  <label htmlFor="rememberMe">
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
```

---

## 🔄 Flujos Completos

### Escenario 1: Usuario Marca "Recordarme" ✅

```
1. Usuario hace login con checkbox MARCADO
         ↓
2. saveTokens(token, refreshToken, rememberMe=true)
         ↓
3. Se guardan:
   - localStorage.setItem('access_token', token)
   - Cookie: access_token=xxx; max-age=28800
         ↓
4. Usuario CIERRA el navegador
         ↓
5. Usuario ABRE el navegador
         ↓
6. middleware.ts lee la cookie (todavía existe)
         ↓
7. ✅ Usuario sigue con sesión activa
```

---

### Escenario 2: Usuario NO Marca "Recordarme" ⬜

```
1. Usuario hace login con checkbox NO MARCADO
         ↓
2. saveTokens(token, refreshToken, rememberMe=false)
         ↓
3. Se guardan:
   - localStorage.setItem('access_token', token)
   - Cookie: access_token=xxx (sin max-age)
         ↓
4. Usuario CIERRA el navegador
         ↓
5. Cookie de sesión se BORRA automáticamente
         ↓
6. Usuario ABRE el navegador
         ↓
7. middleware.ts NO encuentra cookie
         ↓
8. 🔒 Redirige a /auth/login (sesión cerrada)
```

---

### Escenario 3: Cookie Persistente Expira (8 horas)

```
1. Usuario marca "Recordarme" y hace login
         ↓
2. Cookie con max-age=28800 (8 horas)
         ↓
3. Pasan 8 horas...
         ↓
4. Cookie expira automáticamente
         ↓
5. Usuario intenta ir a /users
         ↓
6. middleware.ts NO encuentra cookie válida
         ↓
7. Redirige a /auth/login
         ↓
8. localStorage todavía tiene el token (pero middleware no lo lee)
         ↓
9. Usuario hace petición → API responde 401
         ↓
10. axiosInstance limpia todo y redirige
```

---

## 📊 Comparación de Opciones

| Característica | ✅ Recordarme | ⬜ Sin Recordarme |
|----------------|---------------|-------------------|
| **Tipo de cookie** | Persistente | Sesión |
| **Duración** | 8 horas | Hasta cerrar navegador |
| **Parámetro cookie** | `max-age=28800` | Sin `max-age` |
| **localStorage** | ✅ Sí | ✅ Sí |
| **Cierra navegador** | Sesión se mantiene | Sesión se pierde |
| **Seguridad** | Menor (cookie persiste) | Mayor (cookie efímera) |
| **Uso recomendado** | Dispositivo personal | Dispositivo compartido |

---

## 🎨 UI del Checkbox

El checkbox muestra **feedback visual dinámico**:

**✅ Cuando está MARCADO:**
```
☑ Recordarme por 8 horas
🍪 Se guardarán cookies persistentes
```

**⬜ Cuando NO está marcado:**
```
☐ Recordarme por 8 horas
🔒 Cookies de sesión (se borran al cerrar navegador)
```

---

## 🔍 Verificación en Consola del Navegador

### Ver Cookies Guardadas

```javascript
// En DevTools → Application → Cookies → localhost:3000
// Busca: access_token

// Si tiene "Expires / Max-Age": Cookie persistente ✅
// Si dice "Session": Cookie de sesión 🔒
```

### Probar Cookie de Sesión

```javascript
// 1. Login SIN marcar "Recordarme"
// 2. Verifica en consola:
console.log(document.cookie); // access_token=xxx

// 3. Cierra el navegador completamente
// 4. Abre el navegador
// 5. Ve a localhost:3000/users
// ✅ Debe redirigir a /auth/login (cookie se borró)
```

### Probar Cookie Persistente

```javascript
// 1. Login CON "Recordarme" marcado
// 2. Verifica en consola:
console.log(document.cookie); // access_token=xxx

// 3. Cierra el navegador
// 4. Abre el navegador (dentro de 8 horas)
// 5. Ve a localhost:3000/users
// ✅ Debe mostrar la página (cookie sigue ahí)
```

---

## ⚙️ Configuración Avanzada

### Cambiar Duración de Cookie Persistente

```typescript
// authService.ts línea 89
const MAX_AGE = 24 * 60 * 60; // 24 horas en segundos
document.cookie = `access_token=${accessToken}; path=/; max-age=${MAX_AGE}; SameSite=Strict`;
```

### Diferentes Duraciones según Rol

```typescript
export const saveTokens = (
  accessToken: string, 
  refreshToken: string, 
  rememberMe: boolean = false,
  userRole?: string
): void => {
  let maxAge = 28800; // 8 horas default
  
  if (userRole === 'admin') {
    maxAge = 3600; // 1 hora para admins (más seguro)
  }
  
  if (rememberMe) {
    document.cookie = `access_token=${accessToken}; path=/; max-age=${maxAge}; SameSite=Strict`;
  } else {
    document.cookie = `access_token=${accessToken}; path=/; SameSite=Strict`;
  }
};
```

---

## 🔐 Consideraciones de Seguridad

### ✅ Buenas Prácticas Implementadas

1. **SameSite=Strict** → Previene CSRF
2. **path=/** → Cookie disponible en toda la app
3. **Opción de sesión** → Usuario decide persistencia

### 🚨 Para Producción (Agregar)

```typescript
// En HTTPS (producción)
document.cookie = `access_token=${accessToken}; path=/; max-age=28800; SameSite=Strict; Secure`;
//                                                                                          ^^^^^^
// Secure = Solo HTTPS
```

### ⚠️ HttpOnly (Nota)

**NO usamos `HttpOnly`** porque:
- Necesitamos leer el token desde JavaScript (axiosInstance)
- localStorage también guarda el token

Si prefieres mayor seguridad:
- Eliminar localStorage
- Usar solo cookies HttpOnly
- Enviar token automáticamente en cada petición (el navegador lo hace)

---

## 🧪 Testing Checklist

- [x] Checkbox "Recordarme" visible en login
- [x] Feedback visual cambia según estado del checkbox
- [x] Login con checkbox marcado → cookie persistente
- [x] Login sin checkbox → cookie de sesión
- [x] Cookie persistente sobrevive al cerrar navegador
- [x] Cookie de sesión se borra al cerrar navegador
- [x] Console.log muestra tipo de cookie guardada
- [x] Middleware lee ambos tipos de cookies correctamente

---

## 📚 Documentación Relacionada

- `PROTECTED_ROUTES.md` - Sistema de rutas protegidas
- `src/modules/auth/README.md` - Autenticación general
- `middleware.ts` - Validación de cookies

---

**Última actualización:** Noviembre 2025  
**Checkbox "Recordarme":** ✅ Implementado  
**Control del usuario:** ✅ Completo

