import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import conectarDB from './src/config/db.js'
import authRoutes from './src/routes/authRoutes.js'

const app = express()

app.use(cors())
app.use(express.json())

// ruta de prueba
app.get('/api/health', (req, res) => {
    res.status(200).json({
        mensaje: 'Servidor de EVENTORY funcionando correctamente'
    })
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
