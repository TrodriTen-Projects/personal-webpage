/**
 * Lo que el visitante permitió (analítica y publicidad) y el estado del
 * Centro de privacidad. Misma lógica que el sitio de Axenor, sin dependencias:
 *
 *  - Sin decisión, todo está apagado y sale el aviso de cookies.
 *  - En Europa nada se enciende sin un sí expreso. En el resto, si la persona
 *    sigue navegando después de ver el aviso, se entiende que acepta las
 *    cookies de medición (nunca las de publicidad): lib/region.ts.
 *  - Si el navegador envía Global Privacy Control (GPC), la publicidad queda
 *    apagada sin exigir un clic: es la señal «no vender ni compartir» de CCPA.
 *  - La decisión se guarda solo en este navegador (almacenamiento local).
 */
import { useSyncExternalStore } from 'react';
import { enEuropa } from './region';
import { applyConsent, clearTrackingCookies } from './tracking';

export interface Consentimiento {
  analytics: boolean;
  ads: boolean;
  /** true si la medición se aceptó al seguir navegando, sin pulsar un botón. */
  implicito?: boolean;
}

export interface EstadoPrivacidad {
  /** null: todavía no decidió (se muestra el aviso). */
  consent: Consentimiento | null;
  /** El navegador envía Global Privacy Control. */
  gpc: boolean;
  /** El visitante está en Europa: todo exige un sí expreso (lib/region.ts). */
  europa: boolean;
  /** El aviso sigue a la vista en esta página aunque ya haya decisión implícita, para poder rechazar. */
  avisoALaVista: boolean;
  /** El Centro de privacidad está abierto. */
  abierto: boolean;
  /** false en el prerender y durante la hidratación: nada se muestra hasta leer el navegador. */
  listo: boolean;
}

const CLAVE = 'trodriten_privacidad';
const NEGADO: Consentimiento = { analytics: false, ads: false };
const EN_SERVIDOR: EstadoPrivacidad = { consent: null, gpc: false, europa: true, avisoALaVista: false, abierto: false, listo: false };

let estado: EstadoPrivacidad = EN_SERVIDOR;
let iniciado = false;
const oyentes = new Set<() => void>();

function detectarGpc(): boolean {
  try {
    // globalPrivacyControl aún no está en los tipos DOM de TypeScript.
    return (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
  } catch {
    return false;
  }
}

function leerGuardado(): Consentimiento | null {
  try {
    const crudo: unknown = JSON.parse(localStorage.getItem(CLAVE) ?? 'null');
    if (!crudo || typeof crudo !== 'object') return null;
    const guardado = crudo as Record<string, unknown>;
    return { analytics: guardado.analytics === true, ads: guardado.ads === true, ...(guardado.implicito === true ? { implicito: true } : {}) };
  } catch {
    return null;
  }
}

/** Con GPC no hay publicidad, diga lo que diga lo guardado. */
const normalizar = (c: Consentimiento, gpc: boolean): Consentimiento => ({ analytics: c.analytics, ads: c.ads && !gpc, ...(c.implicito ? { implicito: true } : {}) });

function iniciar(): void {
  if (iniciado || typeof window === 'undefined') return;
  iniciado = true;
  const gpc = detectarGpc();
  const guardado = leerGuardado();
  // Con GPC y sin decisión guardada se respeta la señal (todo apagado) sin mostrar el aviso.
  estado = { consent: guardado ? normalizar(guardado, gpc) : gpc ? NEGADO : null, gpc, europa: enEuropa(), avisoALaVista: false, abierto: false, listo: true };
}

function guardar(consent: Consentimiento): void {
  try {
    localStorage.setItem(CLAVE, JSON.stringify(consent));
  } catch {
    // Sin almacenamiento disponible: la decisión rige solo en esta visita.
  }
}

function cambiar(parcial: Partial<EstadoPrivacidad>): void {
  estado = { ...estado, ...parcial };
  oyentes.forEach((avisar) => avisar());
}

export const privacidad = {
  /** Decisión expresa del visitante (un botón del aviso o del Centro de privacidad). */
  decidir(consent: Consentimiento): void {
    iniciar();
    const anterior = estado.consent;
    const siguiente = normalizar({ analytics: consent.analytics, ads: consent.ads }, estado.gpc);
    guardar(siguiente);
    // Al retirar un permiso que estaba dado se borran sus cookies, no solo se apagan.
    if ((anterior?.analytics && !siguiente.analytics) || (anterior?.ads && !siguiente.ads)) {
      applyConsent(siguiente);
      clearTrackingCookies();
    }
    cambiar({ consent: siguiente, avisoALaVista: false });
  },
  /**
   * La persona siguió navegando después de ver el aviso. Fuera de Europa y sin
   * la señal GPC, eso autoriza las cookies de medición, nunca las de
   * publicidad. El aviso se queda a la vista en esa página para poder rechazar.
   */
  continuar(): void {
    iniciar();
    if (estado.consent !== null || estado.europa || estado.gpc) return;
    const siguiente: Consentimiento = { analytics: true, ads: false, implicito: true };
    guardar(siguiente);
    cambiar({ consent: siguiente, avisoALaVista: true });
  },
  /** Al cambiar de página, el aviso que seguía a la vista se retira. */
  avisoVisto(): void {
    if (estado.avisoALaVista) cambiar({ avisoALaVista: false });
  },
  abrir(): void {
    iniciar();
    cambiar({ abierto: true });
  },
  cerrar(): void {
    cambiar({ abierto: false });
  },
  /** Apaga la medición, borra sus cookies y la decisión guardada: el aviso vuelve a salir. */
  borrar(): void {
    iniciar();
    applyConsent(NEGADO);
    clearTrackingCookies();
    try {
      localStorage.removeItem(CLAVE);
    } catch {
      // Sin almacenamiento disponible: no había nada guardado.
    }
    cambiar({ consent: estado.gpc ? NEGADO : null, avisoALaVista: false });
  },
};

function suscribir(avisar: () => void): () => void {
  oyentes.add(avisar);
  return () => oyentes.delete(avisar);
}

function leerEstado(): EstadoPrivacidad {
  iniciar();
  return estado;
}

export function usePrivacidad(): EstadoPrivacidad {
  return useSyncExternalStore(suscribir, leerEstado, () => EN_SERVIDOR);
}
