import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'  // helps in routing It wraps your app and provides routing context, allowing you to navigate between different "pages" or views without full page reloads

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
        <App />
    </BrowserRouter>
    
  </StrictMode>
)
