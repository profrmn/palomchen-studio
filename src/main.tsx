import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/shippori-mincho/latin-400.css'
import '@fontsource/shippori-mincho/latin-500.css'
import '@fontsource/shippori-mincho/latin-600.css'
import '@fontsource/shippori-mincho/latin-ext-400.css'
import '@fontsource/shippori-mincho/latin-ext-500.css'
import '@fontsource/shippori-mincho/latin-ext-600.css'
import '@fontsource/zen-maru-gothic/latin-400.css'
import '@fontsource/zen-maru-gothic/latin-500.css'
import '@fontsource/zen-maru-gothic/latin-700.css'
import '@fontsource/zen-maru-gothic/latin-ext-400.css'
import '@fontsource/zen-maru-gothic/latin-ext-500.css'
import '@fontsource/zen-maru-gothic/latin-ext-700.css'
import App from './App'
import { LanguageProvider } from './i18n'
import './index.css'
import { registerSW } from 'virtual:pwa-register'

registerSW({ immediate: true })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
)
