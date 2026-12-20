import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './home.css'
import './wrapped.css'
import './event.css'
import App from './App.tsx'
import { parsePath } from './routes'

const container = document.getElementById('root')!
const route = parsePath(window.location.pathname)
const notFound = document.documentElement.dataset.notFound === 'true'
const tree = (
  <StrictMode>
    <App route={route} notFound={notFound} />
  </StrictMode>
)

// Every known route ships prerendered markup: hydrate it instead of throwing it
// away, and only mount fresh when the container is unexpectedly empty.
if (container.hasChildNodes()) {
  hydrateRoot(container, tree)
} else {
  createRoot(container).render(tree)
}
