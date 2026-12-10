import { randomBytes, createHash } from 'node:crypto'
import bcrypt from 'bcryptjs'
import User from '../models/User.js'
import transporter from '../config/mailer.js'

export const registrarUsuario = async (req, res) => {
    try {
        const { firstName, lastName, alias, email, password } = req.body

        const usuarioExistente = await User.findOne({ email })

        if (usuarioExistente) {
            return res.status(409).json({
                mensaje: 'Este correo electrónico ya está registrado'
            })
        }

        const passwordHash = await bcrypt.hash(password, 12)

        const token = randomBytes(32).toString('hex')

        const activationTokenHash = createHash('sha256')
            .update(token)
            .digest('hex')

        const usuario = await User.create({
            firstName,
            lastName,
            alias,
            email,
            passwordHash,
            activationTokenHash,
            activationTokenExpires: new Date(Date.now() + 24 * 60 * 60 * 1000)
        })

        const enlaceActivacion =
            `${process.env.FRONTEND_URL}/activar-cuenta?token=${token}`

        try {
            await transporter.sendMail({
                from: process.env.EMAIL_FROM,
                to: email,
                subject: 'Activa tu cuenta de EVENTORY',
                html: `
                    <h2>¡Bienvenido a EVENTORY!</h2>
                    <p>Hola ${firstName}, gracias por registrarte.</p>
                    <p>Haz clic en el siguiente enlace para activar tu cuenta:</p>
                    <a href="${enlaceActivacion}">Activar mi cuenta</a>
                    <p>Este enlace expirará en 24 horas.</p>
                `
            })
        } catch (errorCorreo) {
            await User.findByIdAndDelete(usuario._id)
            throw errorCorreo
        }

        return res.status(201).json({
            mensaje: 'Registro exitoso. Revisa tu correo para activar tu cuenta.'
        })

    } catch (error) {
        console.error('Error al registrar usuario:', error.message)

        return res.status(500).json({
            mensaje: 'No se pudo completar el registro. Inténtalo nuevamente.'
        })
    }
}
