import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import SlowApp from './slowApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SlowApp />
  </StrictMode>,
)
