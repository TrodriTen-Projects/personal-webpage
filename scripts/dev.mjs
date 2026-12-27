/**
 * Arranca el servidor de desarrollo en el primer puerto que el equipo deje abrir.
 * En Windows, Hyper-V y los contenedores reservan bloques de puertos y Vite se
 * detiene con EACCES en vez de probar otro: aquí se prueban varios antes de arrancar.
 * Uso: npm run dev            (añada -- --open para abrir el navegador)
 *      set PORT=3000 && npm run dev   (para forzar un puerto)
 */
import net from 'node:net';
import { createServer } from 'vite';

const HOST = '127.0.0.1';
const CANDIDATOS = [Number(process.env.PORT) || 0, 5180, 3000, 4321, 8080, 3333, 8888, 9000, 7000, 6006, 2020].filter(Boolean);

/** true si este equipo deja escuchar en el puerto (ni ocupado ni reservado). */
function libre(port) {
  return new Promise((resolve) => {
    const prueba = net.createServer();
    prueba.once('error', () => resolve(false));
    prueba.listen({ port, host: HOST }, () => prueba.close(() => resolve(true)));
  });
}

let port;
for (const candidato of CANDIDATOS) {
  if (await libre(candidato)) {
    port = candidato;
    break;
  }
  console.log(`Puerto ${candidato}: no disponible, pruebo el siguiente.`);
}
if (!port) {
  console.error(`Ningún puerto disponible entre ${CANDIDATOS.join(', ')}. Indique uno con la variable PORT.`);
  process.exit(1);
}

const server = await createServer({
  server: { host: HOST, port, strictPort: true, open: process.argv.includes('--open') },
});
await server.listen();
server.printUrls();
server.bindCLIShortcuts({ print: true });
