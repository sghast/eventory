# EVENTORY

Sistema web para el registro y autenticación de usuarios de EVENTORY, una plataforma orientada a compartir fotografías de eventos.

## Descripción

EVENTORY permite que los usuarios creen una cuenta, activen su cuenta mediante correo electrónico e inicien sesión de forma segura.

Este proyecto corresponde al módulo de registro y autenticación de usuarios.

## Tecnologías utilizadas

### Backend
- Node.js
- Express
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Nodemailer
- Zod

### Frontend
- React
- Vite
- React Router DOM
- Zustand
- Axios
- React Hook Form
- Zod

## Estructura del proyecto

```text
EVENTORY/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   └── validators/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── store/
│   └── package.json
│
├── docs/
│   └── API.md
│
├── .gitignore
└── README.md
```

## Requisitos previos

- Node.js y npm.
- MongoDB Atlas o una instancia de MongoDB.
- Una cuenta de correo y credenciales SMTP para enviar los correos de activación.
- Git.

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/sghast/eventory.git
cd eventory
```

### 1. Configurar el backend

Ingresar a la carpeta:

```bash
cd backend
npm install
```

Crear un archivo `.env` dentro de `backend/` con las siguientes variables:

```env
PORT=3000
MONGO_URI=tu_uri_de_mongodb
JWT_SECRET=tu_secreto_jwt
FRONTEND_URL=http://localhost:5173

SMTP_HOST=tu_servidor_smtp
SMTP_PORT=587
SMTP_USER=tu_correo
SMTP_PASS=tu_clave_smtp
```

Reemplazar los valores de ejemplo por las credenciales correspondientes. No compartir ni subir este archivo al repositorio.

### 2. Configurar el frontend

Desde la raíz del proyecto:

```bash
cd frontend
npm install
```

Crear un archivo `.env` dentro de `frontend/`:

```env
VITE_API_URL=http://localhost:3000/api
```

## Ejecución

Se necesitan dos terminales abiertas.

**Terminal 1 - Backend**

```bash
cd backend
npm run dev
```

El servidor estará disponible en:

`http://localhost:3000`

**Terminal 2 - Frontend**

```bash
cd frontend
npm run dev
```

Vite mostrará la dirección local para acceder a la aplicación, normalmente:

`http://localhost:5173`

## Funcionalidades implementadas

- Registro de usuarios con validación de datos.
- Validación de correo electrónico único.
- Validación de contraseñas seguras y confirmación.
- Almacenamiento seguro de contraseñas mediante bcrypt.
- Envío de correo electrónico de activación.
- Activación de cuentas mediante token seguro y temporal.
- Bloqueo del inicio de sesión para cuentas inactivas.
- Inicio de sesión mediante JWT.
- Protección de rutas privadas.
- Consulta del perfil del usuario autenticado.
- Cierre de sesión e invalidación de tokens.
- Interfaces adaptables a dispositivos móviles y escritorio.

## Pruebas

Se realizaron 14 casos de prueba utilizando Postman, relacionados con:

- Registro y validaciones.
- Activación de cuentas.
- Inicio de sesión.
- Protección de rutas.
- Cierre de sesión e invalidación de tokens.

La documentación de los endpoints se encuentra en `docs/API.md`.

## Repositorio

[EVENTORY - GitHub](https://github.com/sghast/eventory)

## Seguridad

- No subir archivos `.env` al repositorio.
- No compartir credenciales de MongoDB ni del servicio SMTP.
- No almacenar contraseñas en texto plano.
- Utilizar secretos seguros para la firma de JWT.
