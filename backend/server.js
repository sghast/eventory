import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { fileURLToPath } from 'node:url'
import swaggerJsdoc from 'swagger-jsdoc'
import swaggerUi from 'swagger-ui-express'
import conectarDB from './src/config/db.js'
import authRoutes from './src/routes/authRoutes.js'

const app = express()
const swaggerSpec = swaggerJsdoc({
    definition: {
        openapi: '3.0.3',
        info: {
            title: 'EVENTORY API',
            version: '1.0.0',
            description: 'Documentación de la API REST de autenticación de EVENTORY.'
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Servidor local'
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT'
                }
            },
            schemas: {
                RegisterRequest: {
                    type: 'object',
                    required: ['firstName', 'lastName', 'alias', 'email', 'password', 'confirmPassword'],
                    properties: {
                        firstName: { type: 'string', minLength: 1, description: 'Nombres del usuario.', example: 'Ana' },
                        lastName: { type: 'string', minLength: 1, description: 'Apellidos del usuario.', example: 'García' },
                        alias: { type: 'string', minLength: 1, description: 'Alias público del usuario.', example: 'ana_g' },
                        email: { type: 'string', format: 'email', description: 'Correo electrónico normalizado a minúsculas.', example: 'ana.garcia@example.com' },
                        password: { type: 'string', format: 'password', minLength: 8, description: 'Debe incluir mayúscula, minúscula, número y carácter especial.', example: 'EjemploSeguro1!' },
                        confirmPassword: { type: 'string', format: 'password', minLength: 1, description: 'Debe coincidir con password.', example: 'EjemploSeguro1!' }
                    }
                },
                LoginRequest: {
                    type: 'object',
                    required: ['email', 'password'],
                    properties: {
                        email: { type: 'string', format: 'email', example: 'ana.garcia@example.com' },
                        password: { type: 'string', format: 'password', minLength: 1, example: 'EjemploSeguro1!' }
                    }
                },
                UserData: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', example: '507f1f77bcf86cd799439011' },
                        firstName: { type: 'string', example: 'Ana' },
                        lastName: { type: 'string', example: 'García' },
                        alias: { type: 'string', example: 'ana_g' },
                        email: { type: 'string', format: 'email', example: 'ana.garcia@example.com' },
                        role: { type: 'string', enum: ['admin', 'guest'], example: 'guest' }
                    }
                },
                ApiMessage: {
                    type: 'object',
                    required: ['mensaje'],
                    properties: {
                        mensaje: { type: 'string', example: 'Operación realizada correctamente' }
                    }
                },
                ValidationError: {
                    type: 'object',
                    required: ['mensaje', 'errores'],
                    properties: {
                        mensaje: { type: 'string', example: 'Datos de registro inválidos' },
                        errores: {
                            type: 'array',
                            items: {
                                type: 'object',
                                properties: {
                                    campo: { type: 'string', example: 'password' },
                                    mensaje: { type: 'string', example: 'La contraseña debe tener al menos 8 caracteres' }
                                }
                            }
                        }
                    }
                }
            }
        }
    },
    apis: [
        fileURLToPath(new URL('./src/docs/authDocs.js', import.meta.url))
    ]
})

app.use(cors())
app.use(express.json())

// ruta de prueba
app.get('/api/health', (req, res) => {
    res.status(200).json({
        mensaje: 'Servidor de EVENTORY funcionando correctamente'
    })
})

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
app.get('/api-docs-json', (_req, res) => {
    res.status(200).json(swaggerSpec)
})

app.use('/api/auth', authRoutes)

const iniciarServidor = async () => {
    await conectarDB()

    const PORT = process.env.PORT || 3000

    app.listen(PORT, () => {
        console.log(`Servidor ejecutándose en el puerto ${PORT}`)
    })
}

iniciarServidor()
