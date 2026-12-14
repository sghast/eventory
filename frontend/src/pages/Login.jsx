
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate, Link } from 'react-router-dom'
import { useState } from 'react'
import api from '../services/api'
import useAuthStore from '../store/authStore'
import logoLetras from '../assets/logo_letras_eventory.png'
import './Login.css'

const loginSchema = z.object({
    email: z.string()
        .trim()
        .email('Ingresa un correo válido'),
    password: z.string()
        .min(1, 'La contraseña es obligatoria')
})

function Login() {
    const navigate = useNavigate()
    const iniciarSesion = useAuthStore((state) => state.iniciarSesion)
    const [errorServidor, setErrorServidor] = useState('')

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(loginSchema)
    })

    const ingresar = async (datos) => {
        setErrorServidor('')

        try {
            const respuesta = await api.post('/auth/login', datos)

            iniciarSesion(
                respuesta.data.usuario,
                respuesta.data.token
            )

            navigate('/dashboard')

        } catch (error) {
            setErrorServidor(
                error.response?.data?.mensaje ||
                'No se pudo iniciar sesión. Inténtalo nuevamente.'
            )
        }
    }

    return (
        <main className="auth-page login-container">
            <form className="auth-card login-card" onSubmit={handleSubmit(ingresar)}>
                <img
                    className="auth-logo login-logo"
                    src={logoLetras}
                    alt="EVENTORY"
                />
                <h1>Te damos la bienvenida</h1>
                <p>Ingresa a tu cuenta para continuar</p>

                <div className="login-campo">
                    <label htmlFor="email">Correo electrónico</label>
                    <input
                        id="email"
                        type="email"
                        {...register('email')}
                    />
                    {errors.email && <span>{errors.email.message}</span>}
                </div>

                <div className="login-campo">
                    <label htmlFor="password">Contraseña</label>
                    <input
                        id="password"
                        type="password"
                        {...register('password')}
                    />
                    {errors.password && <span>{errors.password.message}</span>}
                </div>

                {errorServidor && (
                    <p className="login-error">{errorServidor}</p>
                )}

                <button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Ingresando...' : 'Iniciar sesión'}
                </button>

                <p className="login-registro">
                    ¿Todavía no tienes cuenta?{' '}
                    <Link to="/registro">Regístrate</Link>
                </p>
            </form>
        </main>
    )
}

export default Login
