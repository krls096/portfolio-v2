import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'motion/react'
import App from './App'
import { PreferencesProvider } from './hooks/usePreferences'
import { UiProvider } from './hooks/useUi'
import './styles/index.css'

// El HTML prerenderizado (español) se sustituye al montar; createRoot reemplaza el contenido
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Respeta "reducir movimiento" del sistema en todas las animaciones de Motion */}
    <MotionConfig reducedMotion="user">
      <PreferencesProvider>
        <UiProvider>
          <App />
        </UiProvider>
      </PreferencesProvider>
    </MotionConfig>
  </StrictMode>,
)
