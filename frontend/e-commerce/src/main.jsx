import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ECommerceState from './context/Context.jsx'
import { BrowserRouter } from "react-router-dom"

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ECommerceState>
      <App/>
    </ECommerceState>
  </BrowserRouter>
)
