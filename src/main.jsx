import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './formSamples/Regfrm.css'
import App from './App.jsx'
import { Regfrm } from './formSamples/Regfrm.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Regfrm/>
  </StrictMode>,
)
