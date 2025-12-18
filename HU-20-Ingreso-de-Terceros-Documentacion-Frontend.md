## 📘 HU-20: Ingreso de Terceros - Documentación para Frontend

- **Fecha**: 2025-12-17
- **Backend**: Completado ✅
- **Branch**: `hu/20-actualizada`
- **Tests**: 14/14 passing ✅

---

## 📋 Resumen

La HU-20 implementa el flujo completo de registro y login para contratistas externos (terceros). El backend proporciona 4 endpoints que manejan todo el proceso desde la validación del email hasta el login exitoso.

### ⚠️ IMPORTANTE - Pendiente

Las URLs de los documentos legales (Términos y Condiciones y Política de Privacidad) son actualmente placeholders (`/terms` y `/privacy`). Estamos esperando que el equipo Legal/Contenido nos proporcione las URLs finales.

**El frontend debe consumir dinámicamente las URLs que retorna el backend.**

---

## 🔗 Endpoints Disponibles

| Endpoint | Método | Propósito |
|---|---:|---|
| `/pdt/api/v1/auth/contractor/check-email/` | POST | Validar si un email puede registrarse |
| `/pdt/api/v1/auth/contractor/register/` | POST | Registrar contratista (aceptar T&C, privacidad, phone) |
| `/pdt/api/v1/auth/contractor/set-password/` | POST | Definir contraseña inicial |
| `/pdt/api/v1/auth/contractor/login/` | POST | Login con email y contraseña |

---

## 1️⃣ Endpoint: Check Email

- **URL**: `POST /pdt/api/v1/auth/contractor/check-email/`
- **Propósito**: Validar si un email puede proceder con el registro.

### Request

```json
{
  "email": "contractor@empresa.com"
}
```

### Responses

#### ✅ Caso 1: Email válido para registro (200 OK)

```json
{
  "status": "valid",
  "user_data": {
    "email": "contractor@empresa.com",
    "nombre": "Juan Pérez",
    "company_name": "Constructora ABC"
  },
  "legal_links": {
    "terms_url": "/terms",
    "privacy_url": "/privacy"
  }
}
```

**Acción Frontend**:
- Precargar `nombre` y `company_name` (**solo lectura**)
- Mostrar checkboxes con links a documentos legales:
  - ☑️ Acepto los `terms_url`
  - ☑️ Acepto la `privacy_url`
- Solicitar `phone_number` (**campo obligatorio**)
- Habilitar botón **"Registrarme"**

#### ❌ Caso 2: Email ya registrado (400 Bad Request)

```json
{
  "status": "already_registered",
  "message": "Ya estás registrado, debes loguearte",
  "redirect": "login"
}
```

**Acción Frontend**:
- Mostrar mensaje: **"Ya estás registrado, debes loguearte"**
- Redirigir a pantalla de **login**

#### ❌ Caso 3: Email NO existe en base de datos (404 Not Found)

```json
{
  "error": "not_found",
  "message": "No eres un usuario permitido, contacta al administrador"
}
```

**Acción Frontend**:
- Mostrar mensaje: **"No eres un usuario permitido, contacta al administrador"**
- No permitir continuar

#### ❌ Caso 4: Email con formato inválido (400 Bad Request)

```json
{
  "email": [
    "Enter a valid email address."
  ]
}
```

**Acción Frontend**:
- Validar formato de email **antes de enviar**
- Mostrar error de validación

---

## 2️⃣ Endpoint: Register

- **URL**: `POST /pdt/api/v1/auth/contractor/register/`
- **Propósito**: Registrar al contratista aceptando términos, privacidad y proporcionando teléfono.

### Request

```json
{
  "email": "contractor@empresa.com",
  "accepts_terms": true,
  "accepts_privacy": true,
  "phone_number": "+50761234567"
}
```

⚠️ **Todos los campos son OBLIGATORIOS**

### Responses

#### ✅ Caso 1: Registro exitoso (200 OK)

```json
{
  "status": "success",
  "email": "contractor@empresa.com",
  "next_step": "set_password"
}
```

**Acción Frontend**:
- Redirigir a pantalla de **"Definir Contraseña"**
- Pasar el `email` al siguiente paso

#### ❌ Caso 2: Ya registrado (400 Bad Request)

```json
{
  "status": "already_registered",
  "message": "Ya estás registrado",
  "redirect": "login"
}
```

**Acción Frontend**:
- Mostrar mensaje: **"Ya estás registrado"**
- Redirigir a **login**

#### ❌ Caso 3: Usuario no permitido (404 Not Found)

```json
{
  "error": "not_found",
  "message": "No eres un usuario permitido"
}
```

#### ❌ Caso 4: Falta phone_number (400 Bad Request)

```json
{
  "phone_number": [
    "El número de celular es obligatorio"
  ]
}
```

**Acción Frontend**:
- Mostrar error en campo de teléfono: **"El número de celular es obligatorio"**

#### ❌ Caso 5: No aceptó términos (400 Bad Request)

```json
{
  "accepts_terms": [
    "Debes aceptar los términos y condiciones"
  ]
}
```

**Acción Frontend**:
- Resaltar checkbox de términos
- Mostrar error: **"Debes aceptar los términos y condiciones"**

#### ❌ Caso 6: No aceptó privacidad (400 Bad Request)

```json
{
  "accepts_privacy": [
    "Debes aceptar la política de privacidad"
  ]
}
```

**Acción Frontend**:
- Resaltar checkbox de privacidad
- Mostrar error: **"Debes aceptar la política de privacidad"**

---

## 3️⃣ Endpoint: Set Password

- **URL**: `POST /pdt/api/v1/auth/contractor/set-password/`
- **Propósito**: Definir contraseña inicial del contratista.

### Request

```json
{
  "email": "contractor@empresa.com",
  "password": "MiPassword123!",
  "password_confirm": "MiPassword123!"
}
```

**Validaciones**:
- `password` mínimo **8 caracteres**
- `password_confirm` debe coincidir con `password`

### Responses

#### ✅ Caso 1: Contraseña definida exitosamente (200 OK)

```json
{
  "status": "success",
  "message": "Password set successfully",
  "email": "contractor@empresa.com",
  "next_step": "login"
}
```

**Acción Frontend**:
- Mostrar mensaje de éxito: **"Contraseña creada exitosamente"**
- Redirigir a **login**

#### ❌ Caso 2: Contraseñas no coinciden (400 Bad Request)

```json
{
  "password_confirm": [
    "Passwords do not match"
  ]
}
```

**Acción Frontend**:
- Mostrar error en campo de confirmación: **"Las contraseñas no coinciden"**

#### ❌ Caso 3: Contraseña muy corta (400 Bad Request)

```json
{
  "password": [
    "Ensure this field has at least 8 characters."
  ]
}
```

#### ❌ Caso 4: Contraseña ya definida (400 Bad Request)

```json
{
  "error": "password_already_set",
  "message": "Password already set"
}
```

**Acción Frontend**:
- Mostrar: **"Ya tienes una contraseña definida, usa el login"**
- Redirigir a **login**

---

## 4️⃣ Endpoint: Login

- **URL**: `POST /pdt/api/v1/auth/contractor/login/`
- **Propósito**: Login de contratista con email y contraseña.

### Request

```json
{
  "email": "contractor@empresa.com",
  "password": "MiPassword123!"
}
```

### Responses

#### ✅ Caso 1: Login exitoso (200 OK)

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 123,
    "username": "contractorempresa.com",
    "email": "contractor@empresa.com",
    "first_name": "Juan",
    "last_name": "Pérez",
    "nombre": "Juan Pérez",
    "perfil": "EJECUTOR",
    "brigadista": false,
    "operation": 7,
    "operation_info": {
      "id": 7,
      "name": "Cervecería PANAMA",
      "short_id": "PAN",
      "country_name": "Panama",
      "regional_name": "CAC",
      "zone_name": "MAZ"
    },
    "complete_location": "Zona: MAZ | Regional: CAC | País: Panama | Operación: Cervecería PANAMA (PAN)",
    "roles": [
      {
        "id": 10,
        "name": "CONTRATISTA_EXTERNO"
      }
    ],
    "full_name": "Juan Pérez",
    "roles_list": ["CONTRATISTA_EXTERNO"]
  },
  "message": "Login exitoso"
}
```

**Acción Frontend**:
- Guardar `access_token` y `refresh_token`
- Guardar datos del `user`
- Redirigir al dashboard/home del contratista

#### ❌ Caso 2: Email no existe (404 Not Found)

```json
{
  "status": "not_found",
  "message": "No eres un usuario permitido, contacta al administrador"
}
```

**Acción Frontend**:
- Mostrar mensaje: **"No eres un usuario permitido, contacta al administrador"**

#### ❌ Caso 3: Usuario no registrado (sin contraseña) (400 Bad Request)

```json
{
  "status": "not_registered",
  "message": "Debes registrarte antes de ingresar",
  "redirect": "register"
}
```

**Acción Frontend**:
- Mostrar mensaje: **"Debes registrarte antes de ingresar"**
- Ofrecer botón/link para ir a **registro**

#### ❌ Caso 4: Contraseña incorrecta (401 Unauthorized)

```json
{
  "status": "invalid_password",
  "message": "Error en la contraseña, vuelve a intentarlo"
}
```

**Acción Frontend**:
- Mostrar mensaje: **"Error en la contraseña, vuelve a intentarlo"**
- Limpiar campo de contraseña
- Mantener email

---

## 📊 Flujos Completos

### 🟢 Flujo: Usuario Nuevo (Primera Vez)

1. Usuario ingresa email
2. Frontend → `POST /check-email/`
3. Backend → `200 OK (valid)`
4. Frontend muestra:
   - Nombre precargado (read-only)
   - Empresa precargada (read-only)
   - Campo: Número de celular *
   - Checkbox: Acepto T&C * (con link)
   - Checkbox: Acepto Privacidad * (con link)
5. Usuario completa y acepta
6. Frontend → `POST /register/`
7. Backend → `200 OK (success)`
8. Frontend → Pantalla **"Definir Contraseña"**
9. Usuario define contraseña
10. Frontend → `POST /set-password/`
11. Backend → `200 OK (success)`
12. Frontend → Pantalla de **Login**
13. Usuario ingresa email + password
14. Frontend → `POST /login/`
15. Backend → `200 OK` con tokens
16. Frontend → Dashboard ✅

### 🟡 Flujo: Usuario Ya Registrado

1. Usuario ingresa email + password
2. Frontend → `POST /login/`
3. Backend → `200 OK` con tokens
4. Frontend → Dashboard ✅

### 🔴 Flujo: Email No Autorizado

1. Usuario ingresa email
2. Frontend → `POST /check-email/`
3. Backend → `404 Not Found`
4. Frontend muestra: **"No eres un usuario permitido, contacta al administrador"**
5. No permitir continuar ❌

---

## ✅ Validaciones Frontend

### Campo: Email

- ✅ Formato de email válido
- ✅ No vacío
- ✅ Validar con backend antes de continuar

### Campo: Phone Number

- ✅ OBLIGATORIO
- ✅ No vacío
- ✅ Formato: Se recomienda validar formato internacional (ej: `+507XXXXXXXX`)

### Checkboxes Legales

- ✅ AMBOS OBLIGATORIOS
- ✅ `accepts_terms` debe ser `true`
- ✅ `accepts_privacy` debe ser `true`
- ✅ Deshabilitar botón **"Registrarme"** hasta que ambos estén marcados

### Campo: Password

- ✅ Mínimo 8 caracteres
- ✅ Recomendado: Validar complejidad (mayúscula, minúscula, número, símbolo)

### Campo: Password Confirm

- ✅ Debe coincidir exactamente con Password

---

## 🎨 Mensajes de Error en Español

Todos los mensajes de error del backend están en español según criterios de aceptación:

| Escenario | Mensaje |
|---|---|
| Email no existe | "No eres un usuario permitido, contacta al administrador" |
| Ya registrado (check-email) | "Ya estás registrado, debes loguearte" |
| Ya registrado (register) | "Ya estás registrado" |
| No registrado (login) | "Debes registrarte antes de ingresar" |
| Contraseña incorrecta | "Error en la contraseña, vuelve a intentarlo" |
| Falta phone_number | "El número de celular es obligatorio" |
| No aceptó términos | "Debes aceptar los términos y condiciones" |
| No aceptó privacidad | "Debes aceptar la política de privacidad" |

---

## ⚠️ Consideraciones Importantes

### 1. Autenticación JWT

- Los tokens tienen tiempo de expiración
- `access_token`: 60 minutos (configurable)
- `refresh_token`: 7 días (configurable)
- Implementar refresh de tokens antes de expiración

### 2. Manejo de Errores

- Todos los errores HTTP `400/401/404` tienen mensajes descriptivos
- Mostrar mensajes al usuario en lugar de errores técnicos
- Los mensajes están en español para mejor UX

### 3. URLs de Documentos Legales

- IMPORTANTE: Las URLs actuales son placeholders
- Consumir dinámicamente `legal_links.terms_url` y `legal_links.privacy_url`
- **No hardcodear** las URLs en el frontend
- Cuando Legal proporcione las URLs finales, el backend las actualizará

### 4. Validación de Campos

- Validar en frontend ANTES de enviar al backend
- Mejorar UX con validación en tiempo real
- Backend siempre valida de nuevo (seguridad)

### 5. Seguridad

- No almacenar contraseñas en `localStorage`/`sessionStorage`
- Solo almacenar tokens JWT
- Implementar HTTPS en producción
- Los tokens deben enviarse en headers: `Authorization: Bearer <token>`
