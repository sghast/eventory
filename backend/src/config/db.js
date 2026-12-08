import mongoose from 'mongoose'

const conectarDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('Conexión exitosa a MongoDB')
    } catch (error) {
        console.error('Conexión fallida a MongoDB:', error.message)
        process.exit(1)
    }
}

export default conectarDB