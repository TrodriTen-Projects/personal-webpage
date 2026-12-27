/**
 * Índice de las páginas de contenido (un servicio por página, los problemas
 * y las guías) en los dos idiomas. De aquí salen sus direcciones, sus títulos,
 * la pareja de cada página en el otro idioma y lo que va al sitemap.
 *
 * Cada página en español tiene su traducción, unida por el mismo `id`. Si a
 * una le falta la pareja, la compilación falla: no sale un idioma a medias.
 */
import type { Locale } from '../i18n/config';
import { GUIAS, type Guia } from './guias';
import { GUIAS_EN } from './guias.en';
import { PROBLEMAS, type Problema } from './problemas';
import { PROBLEMAS_EN } from './problemas.en';
import { SERVICIOS, type ServicioDetalle, type ServicioId } from './servicios';
import { SERVICIOS_EN } from './servicios.en';
import { TEXTOS } from './textos';

const IDIOMAS: Locale[] = ['es', 'en'];
const otroIdioma = (l: Locale): Locale => (l === 'es' ? 'en' : 'es');

/** Dónde vive cada tipo de página en cada idioma. */
export const BASES: Record<Locale, { servicios: string; problemas: string; guias: string }> = {
  es: { servicios: '/servicios', problemas: '/problemas', guias: '/guias' },
  en: { servicios: '/en/services', problemas: '/en/problems', guias: '/en/guides' },
};

/**
 * Guías publicadas desde la cola: un archivo por guía en guias/publicadas/,
 * con los dos idiomas. Las pasa ahí `npm run guias:publicar` (guias/LEEME.md).
 */
type TextoGuia = Omit<Guia, 'id' | 'fecha' | 'minutos' | 'servicio'>;
interface GuiaPublicada {
  id: string;
  fecha: string;
  servicio?: ServicioId;
  es: TextoGuia;
  en: TextoGuia;
}

const PUBLICADAS = Object.values(import.meta.glob<GuiaPublicada>('../../guias/publicadas/*.json', { eager: true, import: 'default' }));

const palabrasDe = (t: TextoGuia): number =>
  [t.intro, t.cierre, ...t.secciones.flatMap((s) => [s.titulo, ...s.parrafos, ...(s.lista ?? [])]), ...(t.preguntas ?? []).flatMap((p) => [p.pregunta, p.respuesta])]
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;

/** Todas las guías de un idioma, de la más reciente a la más antigua. */
const guiasDe = (l: Locale, propias: Guia[]): Guia[] =>
  [
    ...PUBLICADAS.map((g): Guia => ({ ...g[l], id: g.id, fecha: g.fecha, servicio: g.servicio, minutos: Math.max(1, Math.round(palabrasDe(g[l]) / 200)) })),
    ...propias,
  ].sort((a, b) => b.fecha.localeCompare(a.fecha));

const DATOS: Record<Locale, { servicios: ServicioDetalle[]; problemas: Problema[]; guias: Guia[] }> = {
  es: { servicios: SERVICIOS, problemas: PROBLEMAS, guias: guiasDe('es', GUIAS) },
  en: { servicios: SERVICIOS_EN, problemas: PROBLEMAS_EN, guias: guiasDe('en', GUIAS_EN) },
};

export const losServicios = (l: Locale) => DATOS[l].servicios;
export const losProblemas = (l: Locale) => DATOS[l].problemas;
export const lasGuias = (l: Locale) => DATOS[l].guias;

export const servicioPorSlug = (slug: string | undefined, l: Locale) => DATOS[l].servicios.find((s) => s.slug === slug);
export const servicioPorId = (id: string, l: Locale) => DATOS[l].servicios.find((s) => s.id === id);
export const problemaPorSlug = (slug: string | undefined, l: Locale) => DATOS[l].problemas.find((p) => p.slug === slug);
export const guiaPorSlug = (slug: string | undefined, l: Locale) => DATOS[l].guias.find((g) => g.slug === slug);
export const problemasDeServicio = (id: ServicioId, l: Locale) => DATOS[l].problemas.filter((p) => p.servicios.some((s) => s.id === id));
export const guiasDeServicio = (id: ServicioId, l: Locale) => DATOS[l].guias.filter((g) => g.servicio === id);

export const rutaServicio = (id: string, l: Locale): string | null => {
  const servicio = servicioPorId(id, l);
  return servicio ? `${BASES[l].servicios}/${servicio.slug}` : null;
};
export const rutaProblema = (slug: string, l: Locale) => `${BASES[l].problemas}/${slug}`;
export const rutaGuia = (slug: string, l: Locale) => `${BASES[l].guias}/${slug}`;

export interface PaginaContenido {
  path: string;
  lang: Locale;
  title: string;
  description: string;
  /** La misma página en cada idioma, para hreflang y para el botón de idioma. */
  alternates: { lang: Locale; path: string }[];
}

interface Ficha {
  path: string;
  title: string;
  description: string;
}

/** Une la versión de cada idioma por su `id` y arma las dos páginas, cada una con su pareja. */
function parejas(tipo: string, fichas: Record<Locale, Map<string, Ficha>>): PaginaContenido[] {
  const ids = [...fichas.es.keys()];
  for (const l of IDIOMAS) {
    const faltan = ids.filter((id) => !fichas[l].has(id)).concat([...fichas[l].keys()].filter((id) => !ids.includes(id)));
    if (faltan.length > 0 || fichas[l].size !== ids.length) throw new Error(`contenido: ${tipo} sin pareja en «${l}»: ${faltan.join(', ') || 'hay ids repetidos'}`);
  }
  return ids.flatMap((id) => {
    const alternates = IDIOMAS.map((lang) => ({ lang, path: fichas[lang].get(id)!.path }));
    return IDIOMAS.map((lang) => ({ ...fichas[lang].get(id)!, lang, alternates }));
  });
}

const porIdioma = (ficha: (l: Locale) => [string, Ficha][]): Record<Locale, Map<string, Ficha>> => ({ es: new Map(ficha('es')), en: new Map(ficha('en')) });

export const PAGINAS_CONTENIDO: PaginaContenido[] = [
  ...parejas('servicios', porIdioma((l) => DATOS[l].servicios.map((s) => [s.id, { path: `${BASES[l].servicios}/${s.slug}`, title: s.metaTitle, description: s.metaDescription }]))),
  ...parejas('índice de problemas', porIdioma((l) => [['hub', { path: BASES[l].problemas, title: TEXTOS[l].hubProblemas.metaTitle, description: TEXTOS[l].hubProblemas.metaDescription }]])),
  ...parejas('problemas', porIdioma((l) => DATOS[l].problemas.map((p) => [p.id, { path: rutaProblema(p.slug, l), title: p.metaTitle, description: p.metaDescription }]))),
  ...parejas('índice de guías', porIdioma((l) => [['hub', { path: BASES[l].guias, title: TEXTOS[l].hubGuias.metaTitle, description: TEXTOS[l].hubGuias.metaDescription }]])),
  ...parejas('guías', porIdioma((l) => DATOS[l].guias.map((g) => [g.id, { path: rutaGuia(g.slug, l), title: g.metaTitle, description: g.metaDescription }]))),
];

export const paginaContenido = (path: string) => PAGINAS_CONTENIDO.find((p) => p.path === path);

/** La misma página de contenido en el otro idioma, o null si `path` no es una de ellas. */
export function parejaDe(path: string): string | null {
  const pagina = paginaContenido(path);
  if (!pagina) return null;
  return pagina.alternates.find((a) => a.lang === otroIdioma(pagina.lang))?.path ?? null;
}
