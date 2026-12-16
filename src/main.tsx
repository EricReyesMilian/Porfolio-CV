import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

/* Favicon: una de las tres formas ICPC, distinta en cada recarga. */
const faviconShapes = [
  `<circle cx="32" cy="32" r="20" fill="none" stroke="#c9a227" stroke-width="9"/>`,
  `<rect x="11" y="11" width="42" height="42" rx="7" fill="none" stroke="#3451b8" stroke-width="9"/>`,
  `<polygon points="32,8 58,56 6,56" fill="#c8285e"/>`,
]
const faviconKey = 'eric-reyes-favicon-shape'

function setRandomFavicon() {
  let previous = -1
  try {
    const stored = localStorage.getItem(faviconKey)
    if (stored !== null) previous = Number(stored)
  } catch {
    // Almacenamiento no disponible: se elige cualquiera.
  }

  const options = faviconShapes.map((_, index) => index).filter((index) => index !== previous)
  const next = options[Math.floor(Math.random() * options.length)]
  try {
    localStorage.setItem(faviconKey, String(next))
  } catch {
    // No afecta al favicon.
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#ffffff"/>${faviconShapes[next]}</svg>`
  document.querySelector<HTMLLinkElement>('link[rel="icon"]')?.setAttribute(
    'href',
    `data:image/svg+xml,${encodeURIComponent(svg)}`,
  )
}

setRandomFavicon()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
