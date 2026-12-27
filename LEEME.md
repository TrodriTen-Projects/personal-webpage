# trodri.ten · web nueva (dirección «El punto»)

Primera entrega del 27 de diciembre de 2026. Mismo armazón de la web de Axenor: Vite 8, React 19, TypeScript, Tailwind 4, rutas con carga diferida y prerender propio. Español en la raíz e inglés bajo `/en`.

## Para verla
```
npm install        (hay que repetirlo el 27-dic-2026: entraron las librerías de 3D)
npm run dev        (o doble clic en iniciar.cmd, que instala lo que falte)
npm run build      debe terminar con «prerender: 32 páginas; sitemap.xml con 31 URL» (con Vida apagada)
```

## Vida está apagada
Decisión de Tomás del 27-dic-2026: la web sale solo con Tecnología, porque Vida aún no tiene contenido. Se enciende en `src/i18n/config.ts`, cambiando `VIDA_ACTIVA` a `true` y volviendo a compilar. Mientras esté apagada no aparece el interruptor, sus páginas no se generan ni salen en el sitemap, `/vida` y `/en/life` (y lo que cuelga de ellas) llevan al inicio, y no se nombra su Instagram. Lo que sigue describe el sitio completo.

## Qué hay
- **Contenido para buscadores, en español y en inglés, con el método del sitio de Sandra Rodríguez:** una página por servicio (`/servicios/<nombre>` y `/en/services/<name>`), problemas frecuentes (`/problemas` y `/en/problems`) y guías (`/guias` y `/en/guides`). Se edita en `src/content/`: cada archivo en español tiene su par `.en.ts`, y el botón de idioma lleva a la misma página en el otro idioma. La rutina de medición está en `docs/SEO.md`. Sin precios: eso está por decidir.
- **Dos mundos con interruptor:** `/` es Tech (negro) y `/vida` es Vida (amarillo). El punto del interruptor abre el mundo nuevo.
- **Privacidad y medición:** política de tratamiento de datos (Ley 1581, GDPR y CCPA) en `/privacidad` y `/en/privacy`, aviso de cookies, Centro de privacidad en el pie y medición apagada hasta que el visitante la acepta. Analytics, Tag Manager, Ads y Meta se encienden con una variable cada uno; la de Analytics ya existe (`VITE_GA_ID`). Todo está en `docs/MEDICION.md`. La política es un borrador: conviene que la lea un abogado.
- **Hero con escena 3D de fondo y el texto delante:** en Tech, la jaula planetaria de la web anterior con una retícula de puntos adentro y el punto de la marca en su centro (pintada con geometría, sin imágenes); en Vida, el punto negro con sus órbitas. Código en `src/components/three/`.
- **Vida tiene su propia barra:** Inicio (con «Ahora»), Bitácora, Proceso y Lo que uso. Su contenido se escribe en `src/data/vida.ts`; hoy está vacío.
- **Barra de iconos** (arriba en escritorio, abajo en celular) y **línea de tiempo** en `/experiencia`.
- Páginas: sobre mí, experiencia, proyectos, educación y certificaciones, publicaciones, servicios y contacto, en los dos idiomas.
- Textos en `src/i18n/es.ts` y `en.ts`, con los datos de la hoja de vida. Lo marcado REVISAR al inicio de `es.ts` lo aprueba Tomás.
- Objetos 3D generados en Gemini Web: `public/objetos/*-ia.webp` (originales en `raw-assets/objetos`).
- SEO: título, descripción, canónica, `hreflang` e imagen por página; datos estructurados de persona y sitio; `sitemap.xml`, `robots.txt`, `llms.txt` y `llms-full.txt`. La dirección del sitio está en `src/lib/seo.ts`.
- Dirección de arte en `DESIGN.md`; datos en `CONTENIDO.md`.

## Qué falta
1. Traer de la web anterior el consentimiento de cookies, la analítica y las páginas legales.
2. Imagen para compartir propia de cada página (hoy hay dos: Tech y Vida).
3. Tubería de despliegue y paso al repositorio `personal-webpage` en una rama nueva.
4. Fotos reales para Vida y para «Sobre mí».
5. Blog: no se trajo porque no tiene entradas.

## Guías con cola

Una guía nueva cada dos semanas: `npm run guias:publicar` pasa la siguiente de `guias/cola/` a `guias/publicadas/`. Ver `guias/LEEME.md`.
