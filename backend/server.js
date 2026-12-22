import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import swaggerJsdoc from 'swagger-jsdoc'
import swaggerUi from 'swagger-ui-express'
import conectarDB from './src/config/db.js'
import authRoutes from './src/routes/authRoutes.js'

const app = express()
const swaggerJson = JSON.parse(
    fs.readFileSync(new URL('./src/docs/swagger.json', import.meta.url), 'utf8')
)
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
            }
        }
    },
    apis: [
        fileURLToPath(new URL('./src/docs/swagger.yaml', import.meta.url)),
        fileURLToPath(new URL('./src/routes/authRoutes.js', import.meta.url))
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
    res.status(200).json(swaggerJson)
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
