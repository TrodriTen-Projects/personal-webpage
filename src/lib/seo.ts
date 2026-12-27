/** Metadatos por ruta: los usan RouteSeo (cliente) y scripts/prerender.mjs (build). */
import { DICT } from '../i18n';
import { idDe, localeDe, mundoDe, normalizePath, ruta, type Locale } from '../i18n/config';
import { paginaContenido } from '../content/indice';
import { esGrupo, grupoVacio } from '../data/vida';

/** Dirección principal del sitio (decisión de Tomás: los demás dominios redirigen aquí). */
export const SITE = 'https://web.trodriten.com';

export interface SeoInput {
  title: string;
  description: string;
  /** Ruta canónica, empezando por '/'. */
  path: string;
  lang: Locale;
  /** La misma página en cada idioma, para hreflang. */
  alternates: { lang: Locale; path: string }[];
  noindex?: boolean;
  image: { path: string; alt: string };
}

/** Largo del título que un buscador suele mostrar completo. */
const MAX_TITULO = 60;
/** Las firmas con que terminan los títulos, de la más larga a la más corta. */
const FIRMAS = [' | Tomás Rodríguez · trodri.ten', ' | Tomás Rodríguez', ' · trodri.ten', ' | trodri.ten'];

/** Si el título no cabe, cambia la firma por una más corta; si tampoco cabe, la quita. */
export function tituloQueCabe(title: string): string {
  if (title.length <= MAX_TITULO) return title;
  const firma = FIRMAS.find((f) => title.endsWith(f));
  if (!firma) return title;
  const base = title.slice(0, -firma.length);
  // La firma corta conserva el separador de la original.
  const cortas = firma.startsWith(' |') ? [' | Tomás Rodríguez', ' | trodri.ten'] : [' · trodri.ten'];
  for (const corta of cortas) {
    if (corta.length < firma.length && (base + corta).length <= MAX_TITULO) return base + corta;
  }
  return base;
}

export function routeSeo(pathname: string): SeoInput {
  const seo = seoDeRuta(pathname);
  return { ...seo, title: tituloQueCabe(seo.title) };
}

function seoDeRuta(pathname: string): SeoInput {
  const path = normalizePath(pathname);
  const lang = localeDe(path);
  const id = idDe(path);
  const t = DICT[lang];
  // Servicios por separado, problemas y guías: cada página trae su idioma y su pareja en el otro.
  const contenido = id ? undefined : paginaContenido(path);
  if (contenido) {
    return { title: contenido.title, description: contenido.description, path, lang: contenido.lang, alternates: contenido.alternates, image: { path: '/og/tech.jpg', alt: 'trodri.ten' } };
  }
  if (!id) {
    return { ...t.seo.noEncontrada, path: '/404', lang, alternates: [], noindex: true, image: { path: '/og/tech.jpg', alt: 'trodri.ten' } };
  }
  return {
    ...t.seo[id],
    path,
    lang,
    alternates: [
      { lang: 'es', path: ruta(id, 'es') },
      { lang: 'en', path: ruta(id, 'en') },
    ],
    // Una sección de Vida que todavía no tiene nada no se ofrece a los buscadores.
    ...(esGrupo(id) && grupoVacio(id) ? { noindex: true } : {}),
    image: mundoDe(path) === 'vida' ? { path: '/og/vida.jpg', alt: 'tomás.rodríguez' } : { path: '/og/tech.jpg', alt: 'trodri.ten' },
  };
}
