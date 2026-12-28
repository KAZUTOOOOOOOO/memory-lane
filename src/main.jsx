import { createRoot } from 'react-dom/client'
import { rememberPage } from './lib/exportCopy'
import '@fontsource/parisienne/latin-400.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/caveat/latin-500.css'
import './styles/base.css'
import './styles/lane.css'
import './styles/ending.css'
import './styles/ui.css'
import App from './App'

rememberPage()
createRoot(document.getElementById('root')).render(<App />)
