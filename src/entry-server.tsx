import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { MotionConfig } from 'motion/react'
import App from './App'
import { PreferencesProvider } from './hooks/usePreferences'
import { UiProvider } from './hooks/useUi'

export function render() {
  return renderToString(
    <StrictMode>
      <MotionConfig reducedMotion="user">
        <PreferencesProvider>
          <UiProvider>
            <App />
          </UiProvider>
        </PreferencesProvider>
      </MotionConfig>
    </StrictMode>,
  )
}
