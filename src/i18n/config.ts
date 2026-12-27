/** Idiomas y direcciones del sitio. Español en la raíz; inglés bajo /en. */
import { PAGINAS_CONTENIDO } from '../content/indice';

export type Locale = 'es' | 'en';
export const LOCALES: Locale[] = ['es', 'en'];

export const RUTAS = {
  inicio: { es: '/', en: '/en' },
  vida: { es: '/vida', en: '/en/life' },
  bitacora: { es: '/vida/bitacora', en: '/en/life/journal' },
  proceso: { es: '/vida/proceso', en: '/en/life/process' },
  uso: { es: '/vida/lo-que-uso', en: '/en/life/uses' },
  sobre: { es: '/sobre-mi', en: '/en/about' },
  experiencia: { es: '/experiencia', en: '/en/experience' },
  proyectos: { es: '/proyectos', en: '/en/projects' },
  educacion: { es: '/educacion', en: '/en/education' },
  publicaciones: { es: '/publicaciones', en: '/en/publications' },
  servicios: { es: '/servicios', en: '/en/services' },
  contacto: { es: '/contacto', en: '/en/contact' },
  privacidad: { es: '/privacidad', en: '/en/privacy' },
} as const;

export type RutaId = keyof typeof RUTAS;
export const RUTA_IDS = Object.keys(RUTAS) as RutaId[];

/** Sin barra final (salvo la raíz), para comparar rutas. */
export const normalizePath = (pathname: string): string =>
  pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;

export const localeDe = (pathname: string): Locale =>
  pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'es';

export const ruta = (id: RutaId, locale: Locale): string => RUTAS[id][locale];

export function idDe(pathname: string): RutaId | null {
  const path = normalizePath(pathname);
  return RUTA_IDS.find((id) => RUTAS[id].es === path || RUTAS[id].en === path) ?? null;
}

/**
 * EL MUNDO VIDA ESTÁ APAGADO (decisión de Tomás del 27-dic-2026: aún no tiene
 * contenido y la web sale solo con Tecnología).
 *
 * Con `false`: no aparece el interruptor Tech / Vida, sus páginas no se
 * generan ni salen en el sitemap, sus direcciones llevan al inicio y no se
 * nombra su Instagram. Todo el código de Vida sigue en el proyecto.
 *
 * Para encenderlo: cambiar a `true` y volver a compilar. Nada más.
 */
export const VIDA_ACTIVA: boolean = false;

/** El mundo de una página: la portada de Vida y sus tres secciones son amarillas; el resto del sitio es Tech. */
export type Mundo = 'tech' | 'vida';
export const RUTAS_VIDA: RutaId[] = ['vida', 'bitacora', 'proceso', 'uso'];
export const esDeVida = (id: RutaId | null): boolean => id !== null && RUTAS_VIDA.includes(id);
export const mundoDe = (pathname: string): Mundo => (VIDA_ACTIVA && esDeVida(idDe(pathname)) ? 'vida' : 'tech');

/** Todas las URL: las recorre el prerender y de aquí sale el sitemap. Con Vida apagada, sus páginas no entran. */
export const ALL_PATHS: string[] = [
  ...RUTA_IDS.filter((id) => VIDA_ACTIVA || !esDeVida(id)).flatMap((id) => [RUTAS[id].es, RUTAS[id].en]),
  // Servicios por separado, problemas y guías, en los dos idiomas.
  ...PAGINAS_CONTENIDO.map((p) => p.path),
];

/**
 * A qué sección de la barra pertenece una página de contenido (un servicio,
 * un problema o una guía, en cualquiera de los dos idiomas): sirve para
 * marcar el icono de la barra.
 */
export function seccionDe(pathname: string): RutaId | null {
  const path = normalizePath(pathname);
  const bajo = (base: string) => path === base || path.startsWith(`${base}/`);
  if (path.startsWith('/servicios/') || path.startsWith('/en/services/') || bajo('/problemas') || bajo('/en/problems')) return 'servicios';
  if (bajo('/guias') || bajo('/en/guides')) return 'inicio';
  return null;
}

/** Direcciones de Vida y a dónde llevan mientras está apagada: al inicio de su idioma. */
export const DESVIOS_VIDA: { de: string; a: string }[] = VIDA_ACTIVA
  ? []
  : RUTAS_VIDA.flatMap((id) => [
      { de: RUTAS[id].es, a: RUTAS.inicio.es },
      { de: RUTAS[id].en, a: RUTAS.inicio.en },
    ]);
