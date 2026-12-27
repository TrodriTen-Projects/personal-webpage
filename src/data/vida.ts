/**
 * Lo que alimenta el mundo Vida. Hoy todo está vacío: cuando haya algo, se
 * agrega aquí y la página lo pinta sola. Nada de esto se inventa: lo escribe
 * Tomás. Una sección sin fichas muestra su aviso de «todavía no hay» y no se
 * ofrece a los buscadores (ver src/lib/seo.ts).
 *
 * Ejemplo de ficha:
 *   { titulo: { es: 'Rutina de la mañana', en: 'Morning routine' },
 *     nota: { es: 'Qué hago antes de las 8.', en: 'What I do before 8.' },
 *     fecha: '2027-01-15', enlace: 'https://…', foto: '/vida/rutina-manana.webp' }
 */
import type { Locale, RutaId } from '../i18n/config';

export type Texto = Record<Locale, string>;

export interface Ficha {
  titulo: Texto;
  nota?: Texto;
  /** AAAA-MM-DD */
  fecha?: string;
  /** Dirección completa (https://…) de la publicación, el video o la página. */
  enlace?: string;
  /** Foto real, guardada en public/vida/. Nunca una imagen generada. */
  foto?: string;
}

export type ParteId = 'escritos' | 'un-dia-en' | 'fotos' | 'rutinas' | 'retos' | 'equipo' | 'biblioteca';
export type GrupoId = 'bitacora' | 'proceso' | 'uso';

/** «Ahora»: en qué anda este mes. Va en la portada de Vida. */
export const AHORA: { actualizado: string; items: Texto[] } = { actualizado: '', items: [] };

export const FICHAS: Record<ParteId, Ficha[]> = {
  escritos: [],
  'un-dia-en': [],
  fotos: [],
  rutinas: [],
  retos: [],
  equipo: [],
  biblioteca: [],
};

/** Qué partes tiene cada sección de la barra de Vida. */
export const GRUPOS: Record<GrupoId, ParteId[]> = {
  bitacora: ['escritos', 'un-dia-en', 'fotos'],
  proceso: ['rutinas', 'retos'],
  uso: ['equipo', 'biblioteca'],
};

export const esGrupo = (id: RutaId | null): id is GrupoId => id === 'bitacora' || id === 'proceso' || id === 'uso';
export const grupoVacio = (id: GrupoId): boolean => GRUPOS[id].every((parte) => FICHAS[parte].length === 0);
