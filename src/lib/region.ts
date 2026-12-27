/**
 * ¿El visitante está en Europa? Se decide por la zona horaria del navegador,
 * sin consultar su dirección IP ni ningún servicio externo.
 *
 * Importa porque la regla cambia: en el Espacio Económico Europeo, el Reino
 * Unido y Suiza las cookies de medición exigen un sí expreso antes de
 * cargarse (RGPD y directiva de privacidad electrónica). En el resto, el sitio
 * informa con el aviso y entiende que se aceptan si la persona sigue navegando
 * (conducta inequívoca, Decreto 1377 de 2013, art. 7), con la opción de
 * rechazarlas siempre a la mano.
 *
 * Es una aproximación a propósito estricta: toda zona «Europe/…» cuenta como
 * Europa, aunque el país no esté en la Unión, y si la zona no se puede leer
 * también. Así el error cae del lado de pedir permiso de más.
 */
const FUERA_DE_EUROPE_SLASH = new Set([
  // Islas y territorios donde rige la norma europea, con zona horaria fuera de «Europe/».
  'Atlantic/Canary',
  'Atlantic/Madeira',
  'Atlantic/Azores',
  'Atlantic/Reykjavik',
  'Atlantic/Faroe',
  'Arctic/Longyearbyen',
  'Africa/Ceuta',
  'Asia/Nicosia',
  'Asia/Famagusta',
  'America/Guadeloupe',
  'America/Martinique',
  'America/Cayenne',
  'America/Marigot',
  'America/St_Barthelemy',
  'Indian/Reunion',
  'Indian/Mayotte',
]);

export function enEuropa(): boolean {
  try {
    const zona = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (!zona) return true;
    return zona.startsWith('Europe/') || FUERA_DE_EUROPE_SLASH.has(zona);
  } catch {
    return true;
  }
}
