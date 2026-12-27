import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import Root from './Root';

const container = document.getElementById('root')!;

// Tras un deploy, un chunk viejo puede fallar al cargar: recargar trae la versión nueva.
window.addEventListener('vite:preloadError', () => {
  const key = 'tr-chunk-reload';
  if (sessionStorage.getItem(key)) return;
  sessionStorage.setItem(key, '1');
  window.location.reload();
});

// En producción cada ruta llega prerenderizada (scripts/prerender.mjs) y se
// hidrata; en desarrollo el contenedor llega vacío y se renderiza directo.
const app = (
  <StrictMode>
    <BrowserRouter>
      <Root />
    </BrowserRouter>
  </StrictMode>
);

if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
