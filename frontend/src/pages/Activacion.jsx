import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import api from '../services/api'
import './Activacion.css'

function Activacion() {
    const [searchParams] = useSearchParams()
    const token = searchParams.get('token')
    const [estado, setEstado] = useState('cargando')
    const [mensaje, setMensaje] = useState('Verificando tu enlace...')
    const ejecucion = useRef(null)

    useEffect(() => {
        if (!token || ejecucion.current === token) return
        ejecucion.current = token

        const activar = async () => {
            try {
                const respuesta = await api.get('/auth/activate', {
                    params: { token }
                })

                setEstado('exito')
                setMensaje(respuesta.data.mensaje)

            } catch (error) {
                setEstado('error')
                setMensaje(
                    error.response?.data?.mensaje ||
                    'No se pudo activar la cuenta.'
                )
            }
        }

        activar()
    }, [token])

    const estadoActual = token ? estado : 'error'
    const mensajeActual = token
        ? mensaje
        : 'No se encontró el token de activación.'

    return (
        <main className="auth-page activacion-container">
            <section className="auth-card activacion-card" aria-labelledby="activacion-titulo">
                <div className={`activacion-icono activacion-icono-${estadoActual}`} aria-hidden="true">
                    {estadoActual === 'cargando' ? (
                        <span className="activacion-spinner" />
                    ) : estadoActual === 'exito' ? (
                        <svg viewBox="0 0 24 24" width="30" height="30" fill="none">
                            <path d="m5 12.5 4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    ) : (
                        <svg viewBox="0 0 24 24" width="30" height="30" fill="none">
                            <path d="M12 8v5m0 3h.01M10.3 4.8 2.9 18a2 2 0 0 0 1.7 3h14.8a2 2 0 0 0 1.7-3L13.7 4.8a2 2 0 0 0-3.4 0Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    )}
                </div>

                <p className="auth-eyebrow">EVENTORY</p>
                <h1 className="auth-title" id="activacion-titulo">Activación de cuenta</h1>

                <p
                    className={`activacion-mensaje activacion-${estadoActual}`}
                    role={estadoActual === 'error' ? 'alert' : 'status'}
                    aria-live={estadoActual === 'error' ? 'assertive' : 'polite'}
                >
                    {mensajeActual}
                </p>

                {estadoActual !== 'cargando' && (
                    <Link className="auth-action activacion-enlace" to="/login">
                        {estadoActual === 'exito' ? 'Iniciar sesión' : 'Ir al inicio de sesión'}
                    </Link>
                )}
            </section>
        </main>
    )
}

export default Activacion