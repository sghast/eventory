import { loginSchema } from '../validators/authValidator.js'

const validarLogin = (req, res, next) => {
    const resultado = loginSchema.safeParse(req.body)

    if (!resultado.success) {
        return res.status(400).json({
            mensaje: 'Datos de inicio de sesión inválidos',
            errores: resultado.error.issues.map(error => ({
                campo: error.path.join('.'),
                mensaje: error.message
            }))
        })
    }

    req.body = resultado.data
    next()
}

export default validarLogin
