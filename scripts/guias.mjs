/**
 * Guías: revisa las que esperan en la cola y publica la siguiente.
 *
 *   node scripts/guias.mjs revisar            revisa la cola y lo publicado; no cambia nada
 *   node scripts/guias.mjs cola               lista lo que falta por publicar, en orden
 *   node scripts/guias.mjs publicar           pasa la primera de la cola a publicadas, con la fecha de hoy
 *   node scripts/guias.mjs publicar --fecha 2027-01-12
 *
 * No escribe ni corrige contenido: solo mueve un archivo y le pone la fecha.
 * Si una guía no pasa la revisión, no se publica. Sin dependencias.
 * Sale con 0 si todo va bien, 1 si hay errores y 3 si la cola está vacía.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const COLA = join(raiz, 'guias', 'cola');
const PUBLICADAS = join(raiz, 'guias', 'publicadas');
const IDIOMAS = ['es', 'en'];
const BASE = { es: '/guias', en: '/en/guides' };
const SERVICIOS = ['defensiva', 'grc', 'redes', 'desarrollo'];

const REGLAS = {
  palabras: [900, 1500],
  preguntas: [4, 6],
  secciones: 3,
  metaTitle: 70,
  descripcion: [110, 160],
  // Sin flechas, sin emojis y sin marcas de la empresa: este sitio es personal.
  prohibido: [/[→←➜➔]/, /\p{Extended_Pictographic}/u, /axenor/i],
};

const KEBAB = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const FECHA = /^\d{4}-\d{2}-\d{2}$/;

const leer = (dir) =>
  existsSync(dir)
    ? readdirSync(dir)
        .filter((f) => f.endsWith('.json'))
        .sort()
        .map((archivo) => {
          try {
            return { archivo, dato: JSON.parse(readFileSync(join(dir, archivo), 'utf8')) };
          } catch (e) {
            return { archivo, dato: null, error: `no es JSON válido (${e.message})` };
          }
        })
    : [];

/** Slugs e ids de las guías que viven en el código (las cuatro primeras). */
function delCodigo() {
  const lee = (archivo) => readFileSync(join(raiz, 'src', 'content', archivo), 'utf8');
  const saca = (texto, campo) => [...texto.matchAll(new RegExp(`^\\s*${campo}:\\s*'([^']+)'`, 'gm'))].map((m) => m[1]);
  return { ids: saca(lee('guias.ts'), 'id'), slugs: { es: saca(lee('guias.ts'), 'slug'), en: saca(lee('guias.en.ts'), 'slug') } };
}

const textos = (t) => [t.intro, t.cierre, ...t.secciones.flatMap((s) => [s.titulo, ...s.parrafos, ...(s.lista ?? [])]), ...t.preguntas.flatMap((p) => [p.pregunta, p.respuesta])];

function revisarIdioma(t, lng) {
  const e = [];
  const falta = ['slug', 'titulo', 'subtitulo', 'metaTitle', 'metaDescription', 'pilar', 'intro', 'cierre'].filter((k) => typeof t?.[k] !== 'string' || !t[k].trim());
  if (!t || falta.length) return [`${lng}: falta ${falta.join(', ') || 'el bloque del idioma'}`];
  if (!Array.isArray(t.secciones) || !Array.isArray(t.preguntas)) return [`${lng}: faltan «secciones» o «preguntas»`];
  if (!KEBAB.test(t.slug)) e.push(`${lng}: slug no válido: ${t.slug}`);
  if (t.metaTitle.length > REGLAS.metaTitle) e.push(`${lng}: metaTitle de ${t.metaTitle.length} caracteres (máximo ${REGLAS.metaTitle})`);
  const [dMin, dMax] = REGLAS.descripcion;
  if (t.metaDescription.length < dMin || t.metaDescription.length > dMax) e.push(`${lng}: metaDescription de ${t.metaDescription.length} caracteres (entre ${dMin} y ${dMax})`);
  if (t.secciones.length < REGLAS.secciones) e.push(`${lng}: solo ${t.secciones.length} secciones (mínimo ${REGLAS.secciones})`);
  const titulos = new Set();
  for (const s of t.secciones) {
    if (!s?.titulo || !Array.isArray(s.parrafos) || s.parrafos.length === 0 || (s.lista !== undefined && !Array.isArray(s.lista))) e.push(`${lng}: sección mal formada: ${JSON.stringify(s?.titulo ?? s)}`);
    else if (titulos.has(s.titulo)) e.push(`${lng}: título de sección repetido: ${s.titulo}`);
    titulos.add(s?.titulo);
  }
  const [pMin, pMax] = REGLAS.preguntas;
  if (t.preguntas.length < pMin || t.preguntas.length > pMax) e.push(`${lng}: ${t.preguntas.length} preguntas (entre ${pMin} y ${pMax})`);
  if (t.preguntas.some((p) => !p?.pregunta || !p?.respuesta)) e.push(`${lng}: pregunta sin texto o sin respuesta`);
  if (e.length) return e;

  const todo = textos(t);
  const palabras = todo.join(' ').split(/\s+/).filter(Boolean).length;
  const [wMin, wMax] = REGLAS.palabras;
  if (palabras < wMin || palabras > wMax) e.push(`${lng}: ${palabras} palabras (entre ${wMin} y ${wMax})`);
  // Un párrafo repetido rompería la página: React los distingue por su texto.
  for (const s of t.secciones) if (new Set(s.parrafos).size !== s.parrafos.length) e.push(`${lng}: párrafo repetido en «${s.titulo}»`);
  for (const x of [t.titulo, t.subtitulo, t.metaTitle, t.metaDescription, t.pilar, ...todo]) {
    if (REGLAS.prohibido.some((r) => r.test(x))) e.push(`${lng}: flecha, emoji o marca de la empresa en «${x.slice(0, 70)}…»`);
  }
  return e;
}

function revisar(g, { publicada }) {
  const e = [];
  if (!KEBAB.test(g?.id ?? '')) return ['falta «id» o no es válido'];
  if (g.servicio !== undefined && !SERVICIOS.includes(g.servicio)) e.push(`servicio desconocido: ${g.servicio} (válidos: ${SERVICIOS.join(', ')})`);
  for (const lng of IDIOMAS) e.push(...revisarIdioma(g[lng], lng));
  if (!e.length && g.es.secciones.length !== g.en.secciones.length) e.push('español e inglés no tienen el mismo número de secciones');
  if (!e.length && g.es.preguntas.length !== g.en.preguntas.length) e.push('español e inglés no tienen el mismo número de preguntas');
  if (publicada && !FECHA.test(g.fecha ?? '')) e.push('publicada sin «fecha» (AAAA-MM-DD)');
  return e;
}

function revisarTodo() {
  const cola = leer(COLA);
  const publicadas = leer(PUBLICADAS);
  const codigo = delCodigo();
  const problemas = [];
  const ids = new Map(codigo.ids.map((id) => [id, 'src/content/guias.ts']));
  const slugs = new Map(IDIOMAS.flatMap((l) => codigo.slugs[l].map((s) => [`${l}:${s}`, 'src/content']))); 
  for (const [grupo, lista] of [['publicadas', publicadas], ['cola', cola]]) {
    for (const { archivo, dato, error } of lista) {
      const donde = `${grupo}/${archivo}`;
      if (error) {
        problemas.push(`${donde}: ${error}`);
        continue;
      }
      for (const e of revisar(dato, { publicada: grupo === 'publicadas' })) problemas.push(`${donde}: ${e}`);
      if (ids.has(dato.id)) problemas.push(`${donde}: el id «${dato.id}» ya está en ${ids.get(dato.id)}`);
      else ids.set(dato.id, donde);
      for (const l of IDIOMAS) {
        const clave = `${l}:${dato[l]?.slug}`;
        if (slugs.has(clave)) problemas.push(`${donde}: el slug ${clave} ya está en ${slugs.get(clave)}`);
        else slugs.set(clave, donde);
      }
      if (grupo === 'publicadas' && archivo !== `${dato.id}.json`) problemas.push(`${donde}: el archivo debe llamarse ${dato.id}.json`);
      if (grupo === 'cola' && !/^\d{2,3}-/.test(archivo)) problemas.push(`${donde}: el archivo debe empezar por su turno (01-, 02-…)`);
    }
  }
  return { cola, publicadas, problemas, enCodigo: codigo.ids.length };
}

const hoy = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());
const [, , orden = 'revisar', ...args] = process.argv;
const opcion = (nombre) => (args.includes(nombre) ? args[args.indexOf(nombre) + 1] : undefined);

if (orden === 'cola') {
  const cola = leer(COLA);
  for (const { archivo, dato } of cola) console.log(`${archivo}  ${dato?.es?.titulo ?? '(no se pudo leer)'}`);
  console.log(`\n${cola.length} en la cola, ${leer(PUBLICADAS).length + delCodigo().ids.length} publicadas.`);
} else if (orden === 'revisar') {
  const { cola, publicadas, problemas, enCodigo } = revisarTodo();
  for (const p of problemas) console.error(`  ✗ ${p}`);
  console.log(`${publicadas.length + enCodigo} publicadas, ${cola.length} en la cola, ${problemas.length} problemas.`);
  process.exit(problemas.length ? 1 : 0);
} else if (orden === 'publicar') {
  const { cola, problemas } = revisarTodo();
  if (cola.length === 0) {
    console.log(JSON.stringify({ publicado: null, enCola: 0, aviso: 'La cola está vacía: no hay guía para publicar.' }));
    process.exit(3);
  }
  const { archivo, dato } = cola[0];
  const fecha = opcion('--fecha') ?? hoy();
  const errores = problemas.filter((p) => p.startsWith(`cola/${archivo}:`));
  if (!FECHA.test(fecha)) errores.push(`fecha no válida: ${fecha}`);
  if (errores.length) {
    for (const e of errores) console.error(`  ✗ ${e}`);
    process.exit(1);
  }
  mkdirSync(PUBLICADAS, { recursive: true });
  const { id, servicio, es, en } = dato;
  writeFileSync(join(PUBLICADAS, `${id}.json`), `${JSON.stringify({ id, fecha, ...(servicio ? { servicio } : {}), es, en }, null, 2)}\n`);
  unlinkSync(join(COLA, archivo));
  console.log(JSON.stringify({ publicado: id, titulo: es.titulo, rutas: { es: `${BASE.es}/${es.slug}`, en: `${BASE.en}/${en.slug}` }, fecha, enCola: cola.length - 1 }));
} else {
  console.error('Uso: node scripts/guias.mjs revisar | cola | publicar [--fecha AAAA-MM-DD]');
  process.exit(1);
}
