
import { useLocation, Link } from 'react-router-dom'
import './RevisarCorreo.css'

function RevisarCorreo() {
    const location = useLocation()
    const email = location.state?.email

    return (
        <main className="auth-page correo-container">
            <section className="auth-card correo-card" aria-labelledby="correo-titulo">
                <div className="correo-icono" aria-hidden="true">
                    <svg viewBox="0 0 48 48" width="32" height="32" fill="none">
                        <rect x="7" y="11" width="34" height="26" rx="6" stroke="currentColor" strokeWidth="2.5" />
                        <path d="m9 15 15 11 15-11" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="m9 34 10-9m20 9-10-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                </div>

                <p className="auth-eyebrow">Un último paso</p>
                <h1 className="auth-title" id="correo-titulo">¡Revisa tu correo!</h1>

                <p className="correo-intro">
                    Hemos enviado un enlace de activación a:
                </p>

                <strong className="correo-email">{email || 'tu correo electrónico'}</strong>

                <p className="correo-instrucciones">
                    Abre el mensaje y haz clic en el enlace para activar
                    tu cuenta de EVENTORY.
                </p>

                <div className="correo-nota">
                    <span aria-hidden="true">i</span>
                    Si no lo encuentras, revisa también tu carpeta de spam.
                </div>

                <Link to="/login" className="auth-action correo-enlace">
                    Ir al inicio de sesión
                </Link>
            </section>
        </main>
    )
}

export default RevisarCorreo