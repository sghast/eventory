import { registroSchema } from '../validators/authValidator.js'

const validarRegistro = (req, res, next) => {
    const resultado = registroSchema.safeParse(req.body)

    if (!resultado.success) {
        return res.status(400).json({
            mensaje: 'Datos de registro inválidos',
            errores: resultado.error.issues.map(error => ({
                campo: error.path.join('.'),
                mensaje: error.message
            }))
        })
    }

    req.body = resultado.data
    next()
}

export default validarRegistro
