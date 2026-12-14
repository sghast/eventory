import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import logoFavicon from './assets/logo_eventory.png'

const favicon = document.querySelector('link[rel="icon"]')

if (favicon) {
  favicon.href = logoFavicon
  favicon.type = 'image/png'
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
