// Reading guide: this module contains the main part of the project.
// Imports reuse code from other modules; exported values can be used by those modules in turn.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename="/Coursework_app/">
      <App />
    </BrowserRouter>
  </StrictMode>,
)
