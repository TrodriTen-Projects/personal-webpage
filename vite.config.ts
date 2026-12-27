import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Sirve solo en este equipo (localhost). El puerto no es el 5173 de Vite porque en
// Windows suele estar tomado o reservado (contenedores, Hyper-V): si el 5180
// tampoco abre, use `npm run dev -- --port 3000`.
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), tailwindcss()],
  server: {
    host: 'localhost',
    port: 5180,
    // Endurecimiento del dev server: solo responde a hosts esperados
    // (anti DNS-rebinding) y no sirve archivos fuera de la raíz.
    allowedHosts: ['localhost', '127.0.0.1'],
    fs: { strict: true },
  },
  preview: {
    host: 'localhost',
    port: 4180,
  },
  build: {
    // Sin polyfill de modulePreload => Vite no inyecta script inline; permite
    // una CSP estricta con `script-src 'self'` (sin 'unsafe-inline' ni nonces).
    modulePreload: { polyfill: false },
    // El build SSR (entrada de prerender, dist-ssr/) es temporal: no necesita public/.
    copyPublicDir: !isSsrBuild,
  },
}));
