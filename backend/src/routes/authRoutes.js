import { Router } from 'express'
import validarRegistro from '../middlewares/validarRegistro.js'
import {
    registrarUsuario,
    activarCuenta,
    iniciarSesion,
    cerrarSesion
} from '../controllers/authController.js'
import validarLogin from '../middlewares/validarLogin.js'
import verificarToken from '../middlewares/verificarToken.js'

const router = Router()

/**
 * @openapi
 * /api/auth/register:
 *   post:
 *     tags:
 *       - Autenticación
 *     summary: Registro de nuevos usuarios
 *     description: Valida los datos, crea el usuario y envía un correo con el enlace de activación válido por 24 horas.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterRequest'
 *           example:
 *             firstName: Ana
 *             lastName: García
 *             alias: ana_g
 *             email: ana.garcia@example.com
 *             password: EjemploSeguro1!
 *             confirmPassword: EjemploSeguro1!
 *     responses:
 *       '201':
 *         description: Usuario creado; debe activarse desde el correo.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiMessage'
 *             example:
 *               mensaje: Registro exitoso. Revisa tu correo para activar tu cuenta.
 *       '400':
 *         description: Los datos no cumplen las validaciones de registro.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ValidationError'
 *       '409':
 *         description: El correo ya está registrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiMessage'
 *       '500':
 *         description: Error al registrar o enviar el correo de activación.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiMessage'
 */
router.post('/register', validarRegistro, registrarUsuario)

/**
 * @openapi
 * /api/auth/activate:
 *   get:
 *     tags:
 *       - Autenticación
 *     summary: Activación de cuenta
 *     description: Activa una cuenta mediante el token recibido por correo como parámetro de consulta.
 *     parameters:
 *       - in: query
 *         name: token
 *         required: true
 *         schema:
 *           type: string
 *         description: Token de activación incluido en el enlace enviado al usuario.
 *         example: token-ficticio-de-activacion
 *     responses:
 *       '200':
 *         description: Cuenta activada correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiMessage'
 *             example:
 *               mensaje: Tu cuenta ha sido activada correctamente
 *       '400':
 *         description: Token ausente, inválido, expirado o ya utilizado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiMessage'
 *       '500':
 *         description: Error interno al activar la cuenta.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiMessage'
 */
router.get('/activate', activarCuenta)

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     tags:
 *       - Autenticación
 *     summary: Inicio de sesión
 *     description: Valida las credenciales y devuelve un JWT vigente por una hora junto con los datos del usuario.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *           example:
 *             email: ana.garcia@example.com
 *             password: EjemploSeguro1!
 *     responses:
 *       '200':
 *         description: Inicio de sesión exitoso.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required: [mensaje, token, usuario]
 *               properties:
 *                 mensaje:
 *                   type: string
 *                 token:
 *                   type: string
 *                 usuario:
 *                   $ref: '#/components/schemas/UserData'
 *             example:
 *               mensaje: Inicio de sesión exitoso
 *               token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ejemplo.ejemplo
 *               usuario:
 *                 id: 507f1f77bcf86cd799439011
 *                 firstName: Ana
 *                 lastName: García
 *                 alias: ana_g
 *                 email: ana.garcia@example.com
 *                 role: guest
 *       '400':
 *         description: Datos de inicio de sesión inválidos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ValidationError'
 *       '401':
 *         description: Credenciales incorrectas o token Bearer inválido.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiMessage'
 *       '403':
 *         description: La cuenta todavía no está activada.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiMessage'
 *       '500':
 *         description: Error interno al iniciar sesión.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiMessage'
 */
router.post('/login', validarLogin, iniciarSesion)

/**
 * @openapi
 * /api/auth/profile:
 *   get:
 *     tags:
 *       - Autenticación
 *     summary: Consulta del perfil autenticado
 *     description: Devuelve los datos básicos del usuario asociado al JWT Bearer.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Perfil obtenido correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               required: [mensaje, usuario]
 *               properties:
 *                 mensaje:
 *                   type: string
 *                 usuario:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: string
 *                     firstName:
 *                       type: string
 *                     lastName:
 *                       type: string
 *                     email:
 *                       type: string
 *                       format: email
 *                     role:
 *                       type: string
 *                       enum: [admin, guest]
 *             example:
 *               mensaje: Acceso autorizado
 *               usuario:
 *                 id: 507f1f77bcf86cd799439011
 *                 firstName: Ana
 *                 lastName: García
 *                 email: ana.garcia@example.com
 *                 role: guest
 *       '401':
 *         description: Falta el Bearer token, es inválido o expiró, o la sesión dejó de ser válida.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiMessage'
 */
router.get('/profile', verificarToken, (req, res) => {
    res.status(200).json({
        mensaje: 'Acceso autorizado',
        usuario: {
            id: req.usuario._id,
            firstName: req.usuario.firstName,
            lastName: req.usuario.lastName,
            email: req.usuario.email,
            role: req.usuario.role
        }
    })
})

/**
 * @openapi
 * /api/auth/logout:
 *   post:
 *     tags:
 *       - Autenticación
 *     summary: Cierre de sesión
 *     description: Incrementa la versión del token del usuario autenticado para invalidar los JWT emitidos con la versión anterior.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       '200':
 *         description: Sesión cerrada correctamente.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiMessage'
 *             example:
 *               mensaje: Sesión cerrada correctamente
 *       '401':
 *         description: Falta el Bearer token, es inválido o expiró, o la sesión dejó de ser válida.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiMessage'
 *       '500':
 *         description: Error interno al cerrar la sesión.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiMessage'
 */
router.post('/logout', verificarToken, cerrarSesion)

export default router
