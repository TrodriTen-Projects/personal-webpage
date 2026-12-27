# Guías: cómo funciona la cola

Las guías son el blog del sitio. Se publica **una cada dos semanas**, en español e inglés. Las que ya están escritas esperan en `cola/` y no salen en el sitio. Publicar es pasar una a `publicadas/` con su fecha.

```
guias/
├── cola/         01-….json, 02-….json…  esperan turno, en ese orden
└── publicadas/   <id>.json              las que ya están en el sitio
```

Las cuatro primeras guías viven en el código (`src/content/guias.ts` y `guias.en.ts`). Las demás son archivos de aquí.

## Publicar la siguiente

```bash
npm run guias:publicar    # pasa la primera de la cola a publicadas, con la fecha de hoy
npm run build             # comprueba que el sitio compila con la guía nueva
```

Después se sube el cambio. Cuando el sitio esté en GitHub, cada quincena lo hace una tarea programada: publica la siguiente en una rama y abre una solicitud de cambios. **La guía sale cuando aceptas esa solicitud.**

```bash
npm run guias:cola        # qué falta por publicar, en orden
npm run guias:revisar     # revisa la cola y lo publicado; no cambia nada
```

El programa no escribe ni corrige contenido. Si una guía no pasa la revisión, no se publica y dice por qué.

## Cambiar el orden o retirar una

- Para adelantar una guía, cambia el número con que empieza su archivo en `cola/`.
- Para que no se publique, sácala de `cola/`.
- Una ya publicada se corrige en su archivo de `publicadas/`.

## Formato

Un archivo JSON por guía, con `id`, `servicio` (opcional: `defensiva`, `grc`, `redes` o `desarrollo`) y un bloque por idioma (`es` y `en`):

| Campo | Qué es |
|---|---|
| `slug` | La dirección: `/guias/<slug>` y `/en/guides/<slug>` |
| `titulo`, `subtitulo` | Título de la página y la frase que lo acompaña |
| `metaTitle` | Título para el buscador, hasta 70 caracteres, con «| Tomás Rodríguez» al final |
| `metaDescription` | Entre 110 y 160 caracteres |
| `pilar` | Tema: Ciberseguridad, Poscuántica, Redes, Desarrollo o Carrera |
| `intro` | Párrafo de entrada |
| `secciones` | Al menos tres, con `titulo`, `parrafos` y, si hace falta, `lista` |
| `cierre` | Párrafo final: qué hacer con lo leído |
| `preguntas` | Entre 4 y 6, con `pregunta` y `respuesta` |

La fecha la pone el programa al publicar. Los minutos de lectura se calculan solos.

## Reglas de escritura

- Primera persona y trato de tú. Sin flechas y sin emojis.
- Entre 900 y 1.500 palabras por idioma.
- No se inventan resultados, cifras ni plazos. Los datos de normas y estándares son públicos y se verifican antes de escribirlos.
- Nada de clientes, empleadores, auditorías ni hallazgos reales.
- Es un sitio personal: no se habla en nombre de ninguna empresa ni se nombran sus marcas.
