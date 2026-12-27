# DESIGN.md · trodri.ten (web personal de Tomás Rodríguez)

> Versión 0.1 · 27-dic-2026. Dirección aprobada por Tomás: **«El punto»**. Este documento manda sobre el código.
> Marca: `D:\Trabajo\TRODRITEN - TrodriTen\Marca personal\Manual de marca - trodri.ten y tomás.rodríguez.pdf`, `D:\Trabajo\TRODRITEN - TrodriTen\Marca personal\paleta.json` y `D:\Trabajo\TRODRITEN - TrodriTen\Marca personal\Logos\`.
> Contenido real: `CONTENIDO.md`. Tareas: `ENCARGO.md`.

## 1. Esencia
- **Qué es:** la web de Tomás Rodríguez. Lo presenta como creador de contenido de tecnología (trodri.ten) y como ingeniero de ciberseguridad con servicios propios, y abre la puerta a su otra cuenta, Vida.
- **La idea:** el punto de sus dos usuarios es el logo y es el interruptor. Al moverlo, la página cambia de mundo: **Tech** (negro) o **Vida** (amarillo).
- **Referencia de mecánica:** el video que pasó Tomás (una web donde se elige un sabor y cambia toda la página). Se toma la mecánica, no el diseño.
- **Se conserva de la web actual:** la animación 3D del hero (la jaula planetaria rodeada de estrellas; decisión de Tomás del 27-dic-2026), la barra de iconos, la línea de tiempo, los servicios por WhatsApp, español e inglés, y el consentimiento de cookies con su analítica.
- **Se retira:** la pantalla «DECRYPTING», Inter, el dorado con brillo, el efecto de interferencia al cambiar de página y la escena 3D como fondo fijo de todo el sitio (ahora vive solo en el hero). Si Tomás quiere algo de vuelta, lo decide él.

## 2. Voz y copy
- Español con trato de tú, e inglés. Frases cortas, sin superlativos y sin promesas de resultado.
- El nombre lleva tildes: Tomás Alberto Rodríguez Peña.
- No hay frase de marca todavía: no se inventa. Los textos de portada de `CONTENIDO.md` son propuestas hasta que Tomás los apruebe.
- Sin rayas ni guiones como adorno junto a los textos.

## 3. Color
| Token | Valor | Uso |
|---|---|---|
| `--negro` | `#0B0B0C` | Fondo de Tech; texto en Vida |
| `--amarillo` | `#FFD700` | El punto y el acento en Tech; fondo de Vida |
| `--hueso` | `#F1ECDF` | Texto en Tech; tarjetas en Vida |
| `--ocre` | `#7A5C00` | Solo texto de acento sobre hueso |
| `--negro-suave` | `#161617` | Tarjetas sobre negro y palabra gigante en Tech |
| `--amarillo-hondo` | `#F0C500` | Palabra gigante en Vida |

- El mundo se fija con `data-mundo="tech"` o `data-mundo="vida"` en `<html>`; los componentes leen variables de mundo (`--fondo`, `--texto`, `--acento`, `--tarjeta`), no colores sueltos.
- El amarillo nunca es texto sobre hueso. Sin degradados, sin brillos y sin un quinto color.

## 4. Tipografía
- **Archivo** variable (ejes de peso y de ancho), servida desde el propio sitio. **JetBrains Mono** para etiquetas, fechas y código.
- Pesos: Archivo 400 (texto), 800 (títulos y botones) y 900 con ancho 112 a 125 (palabra gigante). Mono 600.
- Palabra gigante: `clamp(7rem, 26vw, 24rem)`. Título de portada: `clamp(2.2rem, 4.6vw, 4rem)`. Texto: 1.0625rem con interlínea 1.55 y como máximo 68 caracteres por línea.
- Sin itálicas. El punto que cierra un título de portada es el componente `Punto`, nunca el carácter «.».

## 5. Espaciado y superficies
- Escala: 4, 8, 12, 16, 24, 32, 48, 72 y 112 px. El relleno vertical cambia entre secciones (72 y 112).
- Dos radios: 14 px en tarjetas y 999 px en píldoras y en el interruptor.
- Sin sombras. La profundidad la dan el color, el tamaño y el movimiento. Bordes de 1,5 px del color del texto con opacidad.

## 6. Imagen y medios
**Tech: objetos 3D generados** en Gemini Web, nunca por API. Un objeto por idea, sobre negro liso, para ponerlos encima del fondo sin recortar.

| Pilar | Objetos |
|---|---|
| Ciberseguridad | Candado, llave, tarjeta de acceso |
| Inteligencia artificial | Procesador, esfera con nodos unidos |
| Desarrollo | Tecla de teclado, par de llaves `{ }` sólidas |
| Poscuántica | Retícula de esferas en cubo |
| Carrera | Credencial con cinta, birrete |

Biblia de estilo (se pega tal cual, cambiando el objeto):
> Single 3D object: `<objeto>`. Matte, slightly soft material. Colors limited to near-black #0B0B0C, yellow #FFD700 and bone #F1ECDF. Soft studio light from the top left. The object floats with a slight tilt, centered, on a perfectly flat #0B0B0C background. No text, no logos, no people, no glow, no gradients. Square 1:1.

- El original se guarda en `raw-assets\objetos\<nombre> [IA].png` y la versión web en `public\objetos\<nombre>-ia.webp` (1.024 px).
- Una imagen generada nunca se presenta como foto, cliente o proyecto real.

**Vida: fotos reales.** Aún no existen: Tomás las va a tomar. Hasta entonces, la página de Vida es tipográfica (palabra gigante, punto negro y tarjetas de hueso). **Nunca** se usan imágenes generadas ni de stock en Vida.

## 7. Motion
- Ambición: **expresivo**.
- **Las dos escenas del hero (three.js, se cargan aparte y solo en el navegador).** Son pareja:
  - **Tech, la jaula planetaria** (`src/components/three/Escena.jsx`): la de la web anterior, con sus estrellas, la red de partículas, las corrientes de datos, los tres anillos y el anillo de escaneo. Adentro ya no va el octaedro de vidrio ni la esfera: va **una retícula de 3 × 3 × 3 puntos** en hueso, unidos por líneas, con el punto de la marca en amarillo en el centro (`Reticula.jsx`). Está pintada con geometría, como el resto de la escena, no con la imagen generada. Gira despacio y, cuando el anillo de escaneo pasa por una capa, sus puntos se encienden en amarillo. Es un guiño a la criptografía poscuántica, que se apoya en retículas. Decisiones de Tomás del 27-dic-2026: primero sin candado ni objetos, solo la esfera; después, la retícula en lugar de la esfera. Sin WebGL o con movimiento reducido se ve la misma retícula en plano (`ReticulaFija.tsx`). Brillo bajo; sin interferencia. Los objetos 3D quedan para las tarjetas de pilares y de servicios.
  - **Vida, las órbitas** (`src/components/three/Orbitas.jsx`): el punto negro queda libre, de día, y a su alrededor giran cuatro órbitas, una por pilar, con cuerpos en hueso y negro, y un aro de 60 marcas (el día). Sin estrellas, sin brillo y sin imágenes. La órbita del tema activo se engrosa y sus cuerpos crecen.
  - Las dos siguen apenas al cursor. Sin WebGL o con «reducir movimiento» no se cargan: queda la versión fija (en Tech, el punto; en Vida, las órbitas dibujadas). Mientras el 3D carga no se muestra ninguna imagen de reemplazo: la escena entra con un fundido.
- **Momento firma, el interruptor:** el punto viaja de un lado al otro y el mundo nuevo se abre desde el punto con un barrido circular (`clip-path: circle()`), en 500 ms. Cambian fondo, palabra gigante, objetos y contenido.
- Objetos: flotan en bucles lentos de 6 a 9 s, desfasados, y siguen el cursor con poca amplitud.
- Palabra gigante: se desplaza despacio en horizontal con el scroll.
- Línea de tiempo: la línea se dibuja con el scroll y cada punto se enciende al entrar.
- Tarjetas: entran escalonadas; al pasar el cursor suben 4 px y su punto crece.
- `prefers-reduced-motion`: sin flotación, sin barrido y sin entradas; el cambio de mundo es inmediato.

## 8. Gramática de página
- **`poster-stack`**, multipágina: cada página abre con un cartel de palabra gigante.
- **Mapa (español; el inglés va bajo `/en`):** `/` (Tech) · `/vida` · `/vida/bitacora` · `/vida/proceso` · `/vida/lo-que-uso` · `/sobre-mi` · `/experiencia` · `/educacion` · `/publicaciones` · `/proyectos` · `/servicios` · `/blog` · `/contacto` · legales · 404. Las rutas actuales (`/about`, `/experience`, `/education`, `/publications`, `/clients`, `/contact`) redirigen con 301.
- **Vida está apagada por ahora** (decisión de Tomás del 27-dic-2026; `VIDA_ACTIVA` en `src/i18n/config.ts`). El sitio sale solo con Tecnología: sin interruptor y sin las páginas de Vida. Lo que este documento dice de Vida vale para cuando se encienda.
- **Contenido para buscadores (español e inglés):** `/servicios/<nombre>` (cuatro), `/problemas` y sus cinco páginas, `/guias` y sus cuatro guías; en inglés, `/en/services/<name>`, `/en/problems` y `/en/guides`, con direcciones propias en inglés y `hreflang` entre las dos versiones. Plantilla fija por servicio: qué resuelve, para quién es, proceso, qué incluye, preguntas frecuentes y primera conversación. Las preguntas se abren al tocarlas y su punto se llena. En esas páginas el botón de idioma lleva a la sección equivalente en inglés.
- **El interruptor pasa de `/` a `/vida`:** son direcciones reales, se pueden compartir y las dos se prerenderizan.
- **Hero de las dos portadas (decisión de Tomás del 27-dic-2026): no va partido en dos.** La escena ocupa todo el fondo y el texto, con sus botones (y, en Vida, los temas), va delante y centrado, como en las webs de Axenor y de Bonilla González. La escena queda en la mitad de arriba; un velo del color del mundo sube desde abajo para que el texto se lea (`src/components/ui/HeroMundo.tsx`).
- **Portada Tech:** barra (logo, iconos, idioma e interruptor) → hero con la jaula planetaria de fondo y la palabra TECH detrás → cuatro pilares, cada uno con su objeto → dónde seguirlo (Instagram, YouTube y LinkedIn) → servicios (cuatro tarjetas con WhatsApp) → resumen de la línea de tiempo → contacto.
- **Portada Vida:** hero con las órbitas de fondo y la palabra VIDA detrás → «Ahora» (en qué anda) → las tres secciones → sus cuatro pilares → enlace a su Instagram.
- **Barra de Vida (decisión de Tomás del 27-dic-2026: agrupar):** Vida tiene su propia barra, de cuatro entradas con nombre. Las ocho ideas quedan así: **Inicio** (con «Ahora») · **Bitácora** (Escritos, Un día en…, Fotos) · **Proceso** (Rutinas, Retos) · **Lo que uso** (Equipo y apps, Biblioteca). En escritorio cada entrada despliega sus partes (uno a la vez; se cierra al elegir); en el celular se eligen dentro de la página. Una sección sin contenido muestra su aviso y no se ofrece a los buscadores.
- **Barra de iconos y línea de tiempo:** se conservan en forma y función; se redibujan con la marca nueva. En la línea de tiempo, cada hito es un punto.
- **Exenciones escritas al checklist anti-slop:** AS-02 (cuatro pesos: Archivo 400, 800 y 900, y Mono 600), AS-06 (filas de tarjetas en pilares y servicios, cada una con un objeto distinto) y AS-07 (en Vida el amarillo es el fondo; allí el acento es el negro).

## 9. Refuse List del proyecto
Itálicas · flechas (decisión de Tomás: los enlaces van subrayados y las tarjetas llevan el punto) · degradados y brillos de neón · azul, violeta u otro color · Inter · el punto tipográfico como logo · imágenes generadas o de stock en Vida · contadores animados · estética de «hacker» de película · marcas, fabricantes o productos de la infraestructura de Axenor; fabricantes y topología de otros empleadores y clientes · una frase de marca inventada

## 10. Accesibilidad
- Contraste AA con las parejas del manual. Foco visible con anillo de 2 px del color del texto.
- El interruptor es un enlace con `role="switch"`, `aria-checked` y texto visible. La barra de iconos lleva `aria-label` en cada icono y `aria-current` en la página activa.
- Objetos, palabra gigante y las dos escenas 3D son decorativos: `alt=""` y `aria-hidden`. Los temas del hero son botones con `aria-pressed`.
- `lang` por idioma y `hreflang` entre versiones.
