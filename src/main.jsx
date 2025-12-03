import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App/>
  </StrictMode>
)

//  если </StrictMode> убрать, то тогда console.log('Компонент обновлен') будет отображаться 1 раз, а с ним - 2 раза