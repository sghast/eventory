import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const verificarToken = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                mensaje: 'No estás autenticado'
            })
        }

        const token = authHeader.split(' ')[1]

        const datosToken = jwt.verify(token, process.env.JWT_SECRET)

        const usuario = await User.findById(datosToken.id)


        if (
            !usuario ||
            !usuario.isActive ||
            usuario.tokenVersion !== datosToken.tokenVersion
        ) {
            return res.status(401).json({
                mensaje: 'Sesión no válida'
            })
        }

        req.usuario = usuario

        next()

    } catch (error) {
        return res.status(401).json({
            mensaje: 'Token inválido o expirado'
        })
    }
}

export default verificarToken
