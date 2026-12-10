import { Router } from 'express'
import validarRegistro from '../middlewares/validarRegistro.js'
import { registrarUsuario } from '../controllers/authController.js'

const router = Router()

router.post('/register', validarRegistro, registrarUsuario)

export default router
