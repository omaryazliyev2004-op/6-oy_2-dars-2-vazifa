import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Glavni from './components/home/home'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Glavni />
  </StrictMode>,
)
