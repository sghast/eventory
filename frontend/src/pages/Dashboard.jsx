import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import useAuthStore from '../store/authStore'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()
  const usuario = useAuthStore((state) => state.usuario)
  const token = useAuthStore((state) => state.token)
  const iniciarSesion = useAuthStore((state) => state.iniciarSesion)
  const cerrarSesionLocal = useAuthStore((state) => state.cerrarSesion)

  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    const obtenerPerfil = async () => {
      try {
        const respuesta = await api.get('/auth/profile')
        const usuarioActual = useAuthStore.getState().usuario
        iniciarSesion({ ...usuarioActual, ...respuesta.data.usuario }, token)
      } catch {
        cerrarSesionLocal()
        navigate('/login', { replace: true })
      } finally {
        setCargando(false)
      }
    }

    obtenerPerfil()
  }, [token, iniciarSesion, cerrarSesionLocal, navigate])

  const manejarCierreSesion = async () => {
    try {
      await api.post('/auth/logout')
    } catch (error) {
      console.error('Error al cerrar sesión:', error)
    } finally {
      cerrarSesionLocal()
      navigate('/login', { replace: true })
    }
  }

  if (cargando) {
    return (
      <main className="auth-page dashboard-container">
        <p className="dashboard-cargando" role="status">Cargando...</p>
      </main>
    )
  }

  return (
    <main className="auth-page dashboard-container">
      <section className="auth-card dashboard-card">
        <h1>Bienvenido a EVENTORY</h1>
        <p>Has iniciado sesión correctamente.</p>

        {usuario && (
          <div className="dashboard-datos">
            <p><strong>Nombre:</strong> {usuario.firstName} {usuario.lastName}</p>
            {usuario.alias && <p><strong>Alias:</strong> {usuario.alias}</p>}
            <p><strong>Correo:</strong> {usuario.email}</p>
            <p><strong>Rol:</strong> {usuario.role}</p>
          </div>
        )}

        <button type="button" onClick={manejarCierreSesion}>
          Cerrar sesión
        </button>
      </section>
    </main>
  )
}

export default Dashboard
