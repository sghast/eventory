# EVENTORY - Documentación de la API

## Información general

- Backend: Node.js + Express
- Base de datos: MongoDB
- Autenticación: JWT (Bearer Token)
- URL local: http://localhost:3000/api

## Endpoints de autenticación

### 1. Registrar usuario

- Método: POST
- Ruta: `/auth/register`
- Autenticación: No requerida.

**Body (JSON):**

```json
{
  "firstName": "Alan",
  "lastName": "Prueba",
  "alias": "alan_test",
  "email": "alan@example.com",
  "password": "Eventory123!",
  "confirmPassword": "Eventory123!"
}
```

**Respuestas principales:**
- `201`: Usuario registrado y correo de activación enviado.
- `400`: Datos inválidos.
- `409`: Correo ya registrado.

### 2. Activar cuenta

- Método: GET
- Ruta: `/auth/activate?token=TOKEN`
- Autenticación: No requerida.

**Respuestas principales:**
- `200`: Cuenta activada.
- `400`: Token inválido, expirado o utilizado anteriormente.

### 3. Iniciar sesión

- Método: POST
- Ruta: `/auth/login`
- Autenticación: No requerida.

**Body (JSON):**

```json
{
  "email": "alan@example.com",
  "password": "Eventory123!"
}
```

**Respuestas principales:**
- `200`: Inicio de sesión exitoso. Devuelve JWT y datos del usuario.
- `400`: Datos inválidos.
- `401`: Credenciales incorrectas.
- `403`: Cuenta no activada.

### 4. Consultar perfil

- Método: GET
- Ruta: `/auth/profile`
- Autenticación: Requerida.

**Header:**

`Authorization: Bearer TOKEN`

**Respuestas principales:**
- `200`: Datos del usuario autenticado.
- `401`: Token ausente, inválido o expirado.

### 5. Cerrar sesión

- Método: POST
- Ruta: `/auth/logout`
- Autenticación: Requerida.

**Header:**

`Authorization: Bearer TOKEN`

**Respuestas principales:**
- `200`: Sesión cerrada correctamente.
- `401`: Token ausente, inválido o expirado.

## Seguridad

- Las contraseñas se almacenan utilizando bcrypt.
- Los tokens de activación se almacenan mediante hash.
- Los tokens JWT tienen una duración limitada.
- Las rutas protegidas verifican la autenticidad y vigencia del token.
- El cierre de sesión invalida los tokens anteriores mediante `tokenVersion`.
- Las cuentas deben activarse antes de iniciar sesión.
