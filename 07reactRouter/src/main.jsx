import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {RouteProvider, createBrowserRouter} from 'react-router-dom'
import './index.css'

const router =createBrowserRouter([
  {
    path: '/'
  }
]) 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouteProvider router={router} />
  </StrictMode>,
)
