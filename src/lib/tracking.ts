// Medición: Google Analytics 4, Google Tag Manager, Google Ads y Meta Pixel.
// Mismo módulo que usa el sitio de Axenor. Los scripts se inyectan desde aquí
// (script 'self'); el sistema es INERTE si no hay identificadores configurados.
// applyConsent() carga cada herramienta SOLO con el permiso que le corresponde
// (ver components/privacidad/Privacidad.tsx).
//
// Para encender una herramienta basta con definir su variable al compilar
// (docs/MEDICION.md). Los identificadores son públicos por diseño: van en el
// código que recibe el navegador, como en toda analítica web.

/* eslint-disable @typescript-eslint/no-explicit-any */

type AnyFn = (...args: any[]) => void;

declare global {
  interface Window {
    dataLayer: any[];
    gtag?: AnyFn;
    fbq?: any;
    _fbq?: any;
  }
}

const env = import.meta.env;

export const TRACKING = {
  GA_ID: (env.VITE_GA_ID as string | undefined) ?? '',
  GTM_ID: (env.VITE_GTM_ID as string | undefined) ?? '',
  META_PIXEL_ID: (env.VITE_META_PIXEL_ID as string | undefined) ?? '',
  GOOGLE_ADS_ID: (env.VITE_GOOGLE_ADS_ID as string | undefined) ?? '',
  GOOGLE_ADS_LABEL: (env.VITE_GOOGLE_ADS_CONVERSION_LABEL as string | undefined) ?? '',
  /** Cloudflare Web Analytics: cuenta visitas sin cookies ni identificadores. */
  CF_BEACON_TOKEN: (env.VITE_CF_BEACON_TOKEN as string | undefined) ?? '',
} as const;

/** true si hay al menos un sistema configurado (define si se muestra el banner). */
export const hasTracking = Boolean(
  TRACKING.GA_ID || TRACKING.GTM_ID || TRACKING.META_PIXEL_ID || TRACKING.GOOGLE_ADS_ID,
);

/** true si está configurada la medición sin cookies. No necesita aviso fuera de Europa. */
export const hasCookieless = Boolean(TRACKING.CF_BEACON_TOKEN);

let cloudflareLoaded = false;

/**
 * Carga el contador de visitas de Cloudflare (una sola vez). No guarda ni lee
 * nada en el navegador: ni cookies ni almacenamiento local. Quién lo llama
 * decide cuándo: siempre fuera de Europa y, en Europa, solo con permiso.
 */
export function loadCloudflareBeacon(): void {
  if (cloudflareLoaded || !hasCookieless || typeof document === 'undefined') return;
  cloudflareLoaded = true;
  const s = document.createElement('script');
  s.defer = true;
  s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  s.setAttribute('data-cf-beacon', JSON.stringify({ token: TRACKING.CF_BEACON_TOKEN }));
  document.head.appendChild(s);
}

export interface TrackingScopes {
  analytics: boolean;
  ads: boolean;
}

// Qué permitió el visitante AHORA (puede retirarlo desde el Centro de privacidad).
const granted: TrackingScopes = { analytics: false, ads: false };
let googleConsentReady = false;
let gtagScriptLoaded = false;
let gaConfigured = false;
let adsConfigured = false;
let gtmLoaded = false;
let metaLoaded = false;
// Última ruta con page_view enviado, por permiso: si cambia OTRO permiso (o
// React repite el efecto) la misma página no se registra dos veces.
const lastPageView: Record<keyof TrackingScopes, string | null> = { analytics: null, ads: null };

function injectScript(src: string): void {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

/**
 * Crea dataLayer y gtag y declara el Consent Mode v2 por defecto: todo
 * denegado. Se ejecuta antes de cualquier 'config' y de gtm.js, así GA4, Ads
 * y GTM arrancan ya con las señales; applyConsent() empuja después el 'update'.
 */
function ensureGoogleConsent(): void {
  if (googleConsentReady) return;
  googleConsentReady = true;
  window.dataLayer = window.dataLayer || [];
  // gtag.js (y GTM) solo procesan objetos `arguments`; si se empuja un array
  // (rest params) descartan el comando y GA4 nunca envía hits. Por eso no es
  // una arrow function.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments);
  };
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
}

/** Carga gtag.js (GA4 y/o Google Ads) una sola vez. */
function loadGtagScript(): void {
  if (gtagScriptLoaded) return;
  gtagScriptLoaded = true;
  window.gtag?.('js', new Date());
  injectScript(
    `https://www.googletagmanager.com/gtag/js?id=${TRACKING.GA_ID || TRACKING.GOOGLE_ADS_ID}`,
  );
}

/**
 * Aplica el consentimiento del visitante (idempotente). Analítica: GA4 y GTM.
 * Publicidad: Google Ads y Meta Pixel. Llamar en cada cambio de consentimiento:
 * carga lo nuevo que se permitió y, si se retiró un permiso, lo apaga.
 */
export function applyConsent(scopes: TrackingScopes): void {
  if (!hasTracking) return;
  granted.analytics = scopes.analytics;
  granted.ads = scopes.ads;
  // Un permiso retirado olvida su última página: si se vuelve a conceder, la
  // página actual se registra otra vez.
  if (!scopes.analytics) lastPageView.analytics = null;
  if (!scopes.ads) lastPageView.ads = null;

  // Consent Mode v2: la primera vez, default (todo denegado) y a continuación
  // lo concedido. Si Google nunca se cargó y no hay nada que cargar, no se crea nada.
  const wantsGoogle =
    (scopes.analytics && Boolean(TRACKING.GA_ID || TRACKING.GTM_ID)) ||
    (scopes.ads && Boolean(TRACKING.GOOGLE_ADS_ID));
  if (wantsGoogle || googleConsentReady) {
    ensureGoogleConsent();
    window.gtag?.('consent', 'update', {
      analytics_storage: scopes.analytics ? 'granted' : 'denied',
      ad_storage: scopes.ads ? 'granted' : 'denied',
      ad_user_data: scopes.ads ? 'granted' : 'denied',
      ad_personalization: scopes.ads ? 'granted' : 'denied',
    });
  }
  if (metaLoaded && window.fbq) window.fbq('consent', scopes.ads ? 'grant' : 'revoke');

  if (scopes.analytics) {
    if (TRACKING.GA_ID && !gaConfigured) {
      loadGtagScript();
      gaConfigured = true;
      // SPA: desactivamos el page_view automático y lo enviamos por ruta (trackPageView).
      window.gtag?.('config', TRACKING.GA_ID, { send_page_view: false });
    }
    if (TRACKING.GTM_ID && !gtmLoaded) {
      gtmLoaded = true;
      // El default y el update de consentimiento ya están en dataLayer, antes de gtm.js.
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      injectScript(`https://www.googletagmanager.com/gtm.js?id=${TRACKING.GTM_ID}`);
    }
  }

  if (scopes.ads) {
    if (TRACKING.GOOGLE_ADS_ID && !adsConfigured) {
      loadGtagScript();
      adsConfigured = true;
      window.gtag?.('config', TRACKING.GOOGLE_ADS_ID);
    }
    // Meta Pixel (bootstrap oficial de fbevents). El PageView lo envía trackPageView.
    if (TRACKING.META_PIXEL_ID && !metaLoaded) {
      metaLoaded = true;
      const n: any = function (...args: any[]) {
        if (n.callMethod) n.callMethod(...args);
        else n.queue.push(args);
      };
      if (!window._fbq) window._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = '2.0';
      n.queue = [];
      window.fbq = n;
      injectScript('https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', TRACKING.META_PIXEL_ID);
    }
  }
}

// gtag 'event' llega a los destinos configurados (GA4/Ads); Consent Mode filtra el resto.
const canGoogle = () => (granted.analytics && gaConfigured) || (granted.ads && adsConfigured);

/**
 * Destinos de gtag con permiso concedido. Un gtag('event') sin send_to llega a
 * TODOS los destinos configurados en la sesión: si el visitante retira la
 * analítica pero mantiene la publicidad, GA4 seguiría recibiendo eventos.
 */
function googleDestinations(): string[] {
  const to: string[] = [];
  if (granted.analytics && gaConfigured) to.push(TRACKING.GA_ID);
  if (granted.ads && adsConfigured) to.push(TRACKING.GOOGLE_ADS_ID);
  return to;
}
const canMeta = () => metaLoaded && granted.ads && Boolean(window.fbq);

/**
 * page_view de la ruta del SPA, una vez por ruta y por permiso: si se concede
 * un permiso nuevo, solo ese tracker recibe la página actual.
 */
export function trackPageView(path: string): void {
  if (granted.analytics && lastPageView.analytics !== path) {
    lastPageView.analytics = path;
    if (gaConfigured && window.gtag) {
      window.gtag('event', 'page_view', {
        send_to: TRACKING.GA_ID,
        page_path: path,
        page_location: window.location.href,
        page_title: document.title,
      });
    }
    if (gtmLoaded) window.dataLayer?.push({ event: 'page_view', page_path: path });
  }
  if (granted.ads && lastPageView.ads !== path) {
    lastPageView.ads = path;
    if (canMeta()) window.fbq('track', 'PageView');
  }
}

// Meta solo recibe eventos estándar (PageView, Lead y estos): nada de scroll
// ni de tiempo en pantalla.
const META_STANDARD_EVENTS = new Map<string, string>([['contact_click', 'Contact']]);

/** Evento personalizado (CTAs, clics, etc.). */
export function trackEvent(name: string, params: Record<string, unknown> = {}): void {
  if (canGoogle()) window.gtag?.('event', name, { ...params, send_to: googleDestinations() });
  if (granted.analytics && gtmLoaded) window.dataLayer?.push({ event: name, ...params });
  const metaEvent = META_STANDARD_EVENTS.get(name);
  if (metaEvent && canMeta()) window.fbq('track', metaEvent);
}

/** Conversión de contacto (lead). */
export function trackLead(): void {
  if (canGoogle()) window.gtag?.('event', 'generate_lead', { send_to: googleDestinations() });
  if (granted.ads && adsConfigured && TRACKING.GOOGLE_ADS_LABEL) {
    window.gtag?.('event', 'conversion', {
      send_to: `${TRACKING.GOOGLE_ADS_ID}/${TRACKING.GOOGLE_ADS_LABEL}`,
    });
  }
  if (granted.analytics && gtmLoaded) window.dataLayer?.push({ event: 'generate_lead' });
  if (canMeta()) window.fbq('track', 'Lead');
}

/** Navegación: Tiempo en pantalla */
export function trackTimeOnScreen(path: string, seconds: number): void {
  trackEvent('time_on_screen', { page_path: path, duration_seconds: seconds });
}

/** Navegación: Scroll Depth */
export function trackScrollDepth(path: string, depth: 25 | 50 | 75 | 100): void {
  trackEvent('scroll_depth', { page_path: path, depth_percentage: depth });
}

/**
 * Clic en WhatsApp, correo o teléfono. En Meta es el evento estándar Contact.
 * El de WhatsApp es además la conversión del sitio (no hay formulario): se
 * registra como generate_lead y, si hay etiqueta configurada, como conversión
 * de Google Ads.
 */
export function trackContactClick(method: 'email' | 'phone' | 'whatsapp'): void {
  trackEvent('contact_click', { method });
  if (method === 'whatsapp') {
    trackEvent('contact_whatsapp', { page_path: window.location.pathname });
    trackLead();
  }
}

// Cookies de GA4/gtag (_ga, _ga_<id>, _gid, _gat*), Google Ads (_gcl_*) y Meta (_fbp, _fbc).
const TRACKING_COOKIE = /^(?:_ga(?:_.+)?|_gid|_gat.*|_gcl_.+|_fbp|_fbc)$/;

/**
 * Borra las cookies de analítica y publicidad de este navegador. Los trackers
 * las crean en el dominio padre (p. ej. .trodriten.com), así que se
 * expiran para el host actual y para cada dominio por encima de él.
 * Solo en el navegador (handlers), nunca en el render.
 */
export function clearTrackingCookies(): void {
  const names = new Set(
    document.cookie
      .split(';')
      .map((part) => part.split('=')[0].trim())
      .filter((name) => TRACKING_COOKIE.test(name)),
  );
  if (names.size === 0) return;

  const host = window.location.hostname;
  // null = cookie del host sin atributo Domain. En IPs y localhost no hay padre.
  const domains: (string | null)[] = [null];
  if (!/^[\d.]+$/.test(host) && !host.includes(':')) {
    const labels = host.split('.');
    for (let i = 0; i < labels.length - 1; i++) domains.push(labels.slice(i).join('.'));
  }

  for (const name of names) {
    for (const domain of domains) {
      document.cookie =
        `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; max-age=0; path=/` +
        (domain ? `; domain=${domain}` : '');
    }
  }
}
