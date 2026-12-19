import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const RELOAD_INTERVAL_MS = 2000

setInterval(() => {
  window.location.reload()
}, RELOAD_INTERVAL_MS)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
