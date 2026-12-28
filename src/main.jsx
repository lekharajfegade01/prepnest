import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'
import { registerApp } from './pwa/update.js'

createRoot(document.getElementById('root')).render(<App />)

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', registerApp)
}
