import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/styles/tailwind.css'
import './assets/styles/base.scss'
import './index.css'
import App from './App.tsx'
import { AuthProvider } from '@/components/authProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)
