import { useLocation } from 'react-router-dom';
import { en } from './en';
import { es, type Dict } from './es';
import { idDe, localeDe, mundoDe, normalizePath, ruta, seccionDe, type Locale, type RutaId } from './config';
import { parejaDe } from '../content/indice';

export const DICT: Record<Locale, Dict> = { es, en };

/** Idioma, textos y direcciones según la URL actual. */
export function useI18n() {
  const { pathname } = useLocation();
  const locale = localeDe(pathname);
  const otro: Locale = locale === 'es' ? 'en' : 'es';
  return {
    locale,
    t: DICT[locale],
    id: idDe(pathname),
    /** La sección de la barra: la propia página o, en servicios, problemas y guías, la que las contiene. */
    seccion: idDe(pathname) ?? seccionDe(pathname),
    mundo: mundoDe(pathname),
    /** El otro idioma y esta misma página en él (si la dirección no existe, el inicio). */
    otro,
    alterno: parejaDe(normalizePath(pathname)) ?? ruta(idDe(pathname) ?? 'inicio', otro),
    a: (id: RutaId) => ruta(id, locale),
  };
}
