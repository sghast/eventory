import { randomBytes, createHash } from 'node:crypto'
import bcrypt from 'bcryptjs'
import User from '../models/User.js'
import transporter from '../config/mailer.js'
import jwt from 'jsonwebtoken'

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


export const activarCuenta = async (req, res) => {
    try {
        const { token } = req.query

        if (!token) {
            return res.status(400).json({
                mensaje: 'El token de activación es obligatorio'
            })
        }

        const activationTokenHash = createHash('sha256')
            .update(token)
            .digest('hex')

        const usuario = await User.findOne({
            activationTokenHash,
            activationTokenExpires: { $gt: new Date() },
            isActive: false
        })

        if (!usuario) {
            return res.status(400).json({
                mensaje: 'El enlace de activación es inválido, expiró o ya fue utilizado'
            })
        }

        usuario.isActive = true
        usuario.activationTokenHash = null
        usuario.activationTokenExpires = null

        await usuario.save()

        return res.status(200).json({
            mensaje: 'Tu cuenta ha sido activada correctamente'
        })

    } catch (error) {
        console.error('Error al activar cuenta:', error.message)

        return res.status(500).json({
            mensaje: 'Error interno al activar la cuenta'
        })
    }
}

export const iniciarSesion = async (req, res) => {
    try {
        const { email, password } = req.body

        const usuario = await User.findOne({ email })

        if (!usuario) {
            return res.status(401).json({
                mensaje: 'Correo electrónico o contraseña incorrectos'
            })
        }

        const passwordValida = await bcrypt.compare(
            password,
            usuario.passwordHash
        )

        if (!passwordValida) {
            return res.status(401).json({
                mensaje: 'Correo electrónico o contraseña incorrectos'
            })
        }

        if (!usuario.isActive) {
            return res.status(403).json({
                mensaje: 'Debes activar tu cuenta antes de iniciar sesión'
            })
        }

        const token = jwt.sign(
            {
                id: usuario._id,
                role: usuario.role,
                tokenVersion: usuario.tokenVersion
            },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        return res.status(200).json({
            mensaje: 'Inicio de sesión exitoso',
            token,
            usuario: {
                id: usuario._id,
                firstName: usuario.firstName,
                lastName: usuario.lastName,
                alias: usuario.alias,
                email: usuario.email,
                role: usuario.role
            }
        })

    } catch (error) {
        console.error('Error al iniciar sesión:', error.message)

        return res.status(500).json({
            mensaje: 'Error interno al iniciar sesión'
        })
    }
}

export const cerrarSesion = async (req, res) => {
    try {
        req.usuario.tokenVersion += 1

        await req.usuario.save()

        return res.status(200).json({
            mensaje: 'Sesión cerrada correctamente'
        })

    } catch (error) {
        console.error('Error al cerrar sesión:', error.message)

        return res.status(500).json({
            mensaje: 'Error interno al cerrar sesión'
        })
    }
}
