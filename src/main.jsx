import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import IngredientProvider from './contexts/IngredientContext.jsx'
import FavorisProvider from './contexts/FavorisContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter> 
      <IngredientProvider>
        <FavorisProvider>  
          <App />
        </FavorisProvider>
      </IngredientProvider> 
    </BrowserRouter>
  </StrictMode>
)
