import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Registro from './pages/Registro'
import RevisarCorreo from './pages/RevisarCorreo'
import Activacion from './pages/Activacion'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import useAuthStore from './store/authStore'

function RutaProtegida({ children }) {
    const token = useAuthStore((state) => state.token)

    return token ? children : <Navigate to="/login" replace />
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/login" replace />} />

                <Route path="/registro" element={<Registro />} />
                <Route path="/revisar-correo" element={<RevisarCorreo />} />
                <Route path="/activar-cuenta" element={<Activacion />} />
                <Route path="/login" element={<Login />} />

                <Route
                    path="/dashboard"
                    element={
                        <RutaProtegida>
                            <Dashboard />
                        </RutaProtegida>
                    }
                />

                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </BrowserRouter>
    )
}

export default App
