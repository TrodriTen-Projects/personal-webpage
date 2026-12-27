/// <reference types="vite/client" />

// Identificadores de medición (docs/MEDICION.md). Todos opcionales: sin ellos no se carga nada.
interface ImportMetaEnv {
  readonly VITE_GA_ID?: string;
  readonly VITE_GTM_ID?: string;
  readonly VITE_GOOGLE_ADS_ID?: string;
  readonly VITE_GOOGLE_ADS_CONVERSION_LABEL?: string;
  readonly VITE_META_PIXEL_ID?: string;
  readonly VITE_CF_BEACON_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
