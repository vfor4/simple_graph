import { MotionConfig } from 'motion/react'
import React from 'react'
import { createRoot } from 'react-dom/client'
import './i18n'
import './lib/theme'
import './styles/global.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* Respect the OS "reduce motion" setting for every animation. */}
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </React.StrictMode>,
)
