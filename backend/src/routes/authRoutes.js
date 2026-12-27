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

router.post('/register', validarRegistro, registrarUsuario)

router.get('/activate', activarCuenta)

router.post('/login', validarLogin, iniciarSesion)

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

router.post('/logout', verificarToken, cerrarSesion)

export default router
