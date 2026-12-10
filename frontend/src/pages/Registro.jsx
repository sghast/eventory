import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import api from '../services/api'
import './Registro.css'

const registroSchema = z.object({
    firstName: z.string().trim().min(1, 'Ingresa tus nombres'),
    lastName: z.string().trim().min(1, 'Ingresa tus apellidos'),
    alias: z.string().trim().min(1, 'Ingresa un alias'),
    email: z.string().trim().email('Ingresa un correo válido'),
    password: z.string()
        .min(8, 'Mínimo 8 caracteres')
        .regex(/[A-Z]/, 'Debe incluir una mayúscula')
        .regex(/[a-z]/, 'Debe incluir una minúscula')
        .regex(/[0-9]/, 'Debe incluir un número')
        .regex(/[^A-Za-z0-9]/, 'Debe incluir un carácter especial'),
    confirmPassword: z.string().min(1, 'Confirma tu contraseña')
}).refine((data) => data.password === data.confirmPassword, {
    message: 'Las contraseñas no coinciden',
    path: ['confirmPassword']
})

function Registro() {
    const navigate = useNavigate()
    const [errorServidor, setErrorServidor] = useState('')

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm({
        resolver: zodResolver(registroSchema)
    })

    const registrar = async (datos) => {
        setErrorServidor('')

        try {
            await api.post('/auth/register', datos)

            navigate('/revisar-correo', {
                state: { email: datos.email }
            })

        } catch (error) {
            setErrorServidor(
                error.response?.data?.mensaje ||
                'No se pudo completar el registro. Inténtalo nuevamente.'
            )
        }
    }

    return (
        <main className="auth-page registro-container">
            <form className="auth-card registro-card" onSubmit={handleSubmit(registrar)}>
                <div className="auth-brand" aria-label="EVENTORY">
                    <span className="auth-brand-mark" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                            <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.7" />
                            <path d="m6.3 6.2 3.2 3.2m8.2-3.2-3.1 3.2m-5 5.2-3.3 3.2m8.3-3.2 3.2 3.2" stroke="currentColor" strokeWidth="1.5" />
                        </svg>
                    </span>
                    EVENTORY
                </div>

                <p className="auth-eyebrow">Tus recuerdos, juntos</p>
                <h1 className="auth-title">Únete a EVENTORY</h1>
                <p className="auth-description">
                    Crea tu cuenta y comparte los mejores momentos.
                </p>

                <div className="registro-campos">
                    <div className="registro-campo">
                        <label htmlFor="firstName">Nombres</label>
                        <input id="firstName" autoComplete="given-name" aria-invalid={Boolean(errors.firstName)} aria-describedby={errors.firstName ? 'firstName-error' : undefined} {...register('firstName')} />
                        {errors.firstName && <span id="firstName-error">{errors.firstName.message}</span>}
                    </div>

                    <div className="registro-campo">
                        <label htmlFor="lastName">Apellidos</label>
                        <input id="lastName" autoComplete="family-name" aria-invalid={Boolean(errors.lastName)} aria-describedby={errors.lastName ? 'lastName-error' : undefined} {...register('lastName')} />
                        {errors.lastName && <span id="lastName-error">{errors.lastName.message}</span>}
                    </div>

                    <div className="registro-campo">
                        <label htmlFor="alias">Alias</label>
                        <input id="alias" autoComplete="nickname" aria-invalid={Boolean(errors.alias)} aria-describedby={errors.alias ? 'alias-error' : undefined} {...register('alias')} />
                        {errors.alias && <span id="alias-error">{errors.alias.message}</span>}
                    </div>

                    <div className="registro-campo">
                        <label htmlFor="email">Correo electrónico</label>
                        <input id="email" type="email" autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} {...register('email')} />
                        {errors.email && <span id="email-error">{errors.email.message}</span>}
                    </div>

                    <div className="registro-campo">
                        <label htmlFor="password">Contraseña</label>
                        <input id="password" type="password" autoComplete="new-password" aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? 'password-error' : undefined} {...register('password')} />
                        {errors.password && <span id="password-error">{errors.password.message}</span>}
                    </div>

                    <div className="registro-campo">
                        <label htmlFor="confirmPassword">Confirmar contraseña</label>
                        <input id="confirmPassword" type="password" autoComplete="new-password" aria-invalid={Boolean(errors.confirmPassword)} aria-describedby={errors.confirmPassword ? 'confirmPassword-error' : undefined} {...register('confirmPassword')} />
                        {errors.confirmPassword && (
                            <span id="confirmPassword-error">{errors.confirmPassword.message}</span>
                        )}
                    </div>
                </div>

                {errorServidor && (
                    <p className="registro-error-servidor" role="alert">{errorServidor}</p>
                )}

                <button className="auth-action registro-submit" type="submit" disabled={isSubmitting}>
                    {isSubmitting && <span className="registro-spinner" aria-hidden="true" />}
                    {isSubmitting ? 'Registrando...' : 'Crear cuenta'}
                </button>

                <p className="registro-login">
                    ¿Ya tienes una cuenta?{' '}
                    <Link to="/login">Inicia sesión</Link>
                </p>
            </form>
        </main>
    )
}

export default Registro
