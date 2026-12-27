# SEO: el método y la rutina

Qué se replicó del sitio de Sandra Rodríguez (27-dic-2026) y qué hay que hacer para que funcione. El código pone las páginas; el resultado depende de la rutina de abajo.

## Qué hace ese sitio y qué quedó aquí

| Lo que hace | Aquí |
|---|---|
| Una página por búsqueda, con palabras clave en la dirección y título con ciudad | `/servicios/<nombre>`: cuatro páginas, título «… en Bogotá» |
| Página larga con plantilla fija y preguntas frecuentes | Qué resuelve, para quién es, proceso, qué incluye, cinco preguntas y primera conversación |
| Páginas por problema, dichas como las dice la gente, que llevan al servicio | `/problemas` y cinco páginas |
| Guías que responden una pregunta | `/guias` y cuatro guías |
| Página de precios y guías de «¿cuánto cuesta…?» | **No se hizo: está por decidir** |
| Ficha del negocio con dirección y horario | Ficha de persona con ciudad; no hay sede abierta al público |
| Redirecciones 301, canónicas y sitemap | `public/_redirects`, canónica por página y `sitemap.xml` generado al compilar |

Además, cada página nueva lleva datos estructurados: servicio, preguntas frecuentes, artículo y migas.

## Dónde se edita
- Servicios: `src/content/servicios.ts` · Problemas: `src/content/problemas.ts` · Guías: `src/content/guias.ts`
- Las mismas páginas en inglés: `servicios.en.ts`, `problemas.en.ts` y `guias.en.ts`, con direcciones en inglés bajo `/en/services`, `/en/problems` y `/en/guides`. Cada entrada se une con su versión en español por el `id`.
- Rótulos de las secciones y textos de los índices, en los dos idiomas: `src/content/textos.ts`.
- Títulos y descripciones de esas páginas: campos `metaTitle` y `metaDescription` de cada entrada.
- Títulos de las demás páginas: `src/i18n/es.ts` y `en.ts`, sección `seo`.

Una guía nueva es una entrada más en `guias.ts` y su traducción en `guias.en.ts`, con el mismo `id`: sale sola en `/guias` y `/en/guides`, en la portada, en el sitemap y en `llms.txt`. Si falta una de las dos, la compilación falla y lo dice.

## Al publicar (una sola vez)
1. Crear la propiedad de dominio en Google Search Console y **enviar `sitemap.xml`**.
2. Que el sitio responda en **una sola dirección**: los demás dominios y la variante con o sin `www` deben redirigir con 301. En el sitio de referencia, tener dos direcciones activas hizo que Google indexara duplicados.
3. Pedir la indexación de la portada, de `/servicios` y de las cuatro páginas de servicio.

## Cada cuatro a seis semanas
En Search Console, rendimiento de los últimos tres meses:
1. **Páginas con muchas impresiones y pocos clics:** reescribir el título y la descripción. Es lo que más movió el sitio de referencia: estaba en la primera página con 1 % de clics.
2. **Consultas en posición 8 a 20:** reforzar esa página con más contenido y con enlaces desde la portada, los servicios y las guías.
3. **Consultas que aparecen y no tienen página propia:** escribir la guía o la página de problema.
4. **Páginas no indexadas:** revisar el motivo. Si es un 404, agregar la redirección en `public/_redirects`.
5. **Sitemap:** revisar la fecha de la última lectura; si es vieja, volver a enviarlo.

## Reglas
- Nunca se cambia una dirección sin dejar su redirección 301.
- Una búsqueda, una página: no se hacen dos páginas para lo mismo.
- No se inventan cifras, plazos ni resultados para llenar una página.
- Todo texto nuevo lo aprueba Tomás antes de publicarse.
