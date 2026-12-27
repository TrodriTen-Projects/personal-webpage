# Medición, cookies y privacidad

Este sitio puede medir visitas y campañas con Google Analytics 4, Google Tag Manager, Google Ads y Meta Pixel. **Nada se carga por defecto:** cada herramienta se enciende con una variable y, además, solo corre si el visitante dio su permiso en el aviso de cookies.

## Encender una herramienta

El sitio se compila en GitHub Actions (`.github/workflows/deploy.yml`) y sube a Cloudflare ya compilado. Por eso las variables van en **GitHub**, no en Cloudflare: en el repositorio, Settings › Secrets and variables › Actions › pestaña Variables › New repository variable. Pon el nombre de la tabla y su valor, y vuelve a ejecutar el flujo de despliegue (Actions › el flujo › Run workflow, o el siguiente push a `master`). Son valores públicos: quedan en el código que recibe el navegador. Si prefieres guardarlas como Secrets, el flujo también las lee de ahí.

| Variable | Qué enciende | Ejemplo de valor |
|---|---|---|
| `VITE_GA_ID` | Google Analytics 4 | `G-9SYCE65R9K` (la propiedad «web.trodriten.com», creada el 27-dic-2026) |
| `VITE_GTM_ID` | Google Tag Manager | `GTM-XXXXXXX` |
| `VITE_GOOGLE_ADS_ID` | Google Ads | `AW-XXXXXXXXXX` |
| `VITE_GOOGLE_ADS_CONVERSION_LABEL` | La conversión de Ads (clic a WhatsApp) | la etiqueta de la conversión |
| `VITE_META_PIXEL_ID` | Meta Pixel | el número del píxel |
| `VITE_CF_BEACON_TOKEN` | Cloudflare Web Analytics: cuenta visitas **sin cookies** | el token del sitio en Cloudflare › Web Analytics |

Para probar en este equipo, las mismas variables van en un archivo `.env.local` en la raíz (no se sube al repositorio).

Sin ninguna variable de Google ni de Meta, el aviso de cookies no aparece fuera de Europa: no hay cookies que aceptar. El Centro de privacidad sigue disponible en el pie.

## Qué se mide

| Evento | Cuándo | A dónde llega |
|---|---|---|
| `page_view` | En cada página | Analytics, Tag Manager y Meta (`PageView`) |
| `contact_click` (`method`: whatsapp, email o phone) | Clic en un enlace de contacto | Analytics, Tag Manager y Meta (`Contact`) |
| `contact_whatsapp` y `generate_lead` | Clic en WhatsApp: es la conversión del sitio | Analytics, Tag Manager, Meta (`Lead`) y la conversión de Ads |

En Analytics, la medición mejorada tiene apagado el conteo de vistas «por cambios de historial»: el sitio envía cada página él mismo y se contarían dos veces.

## Cómo se pide el permiso

- **Aviso de cookies:** aceptar todo, rechazar todo o elegir (medición y publicidad por separado).
- **Fuera de Europa:** el aviso informa y, si la persona sigue navegando (se desplaza o hace clic después de un segundo y medio con el aviso a la vista), se entiende que acepta las cookies de **medición**. Es la «conducta inequívoca» del Decreto 1377 de 2013, art. 7. La publicidad nunca se activa así: exige el botón.
- **En Europa** (Espacio Económico Europeo, Reino Unido y Suiza): nada se carga sin un sí expreso, como pide el RGPD. Tampoco el contador sin cookies.
- **Cómo sabe el sitio dónde está el visitante:** por la zona horaria del navegador (`src/lib/region.ts`), sin consultar la IP. Toda zona «Europe/…» cuenta como Europa.
- **Rechazar** apaga todo y borra las cookies que se hubieran instalado. Cuesta el mismo clic que aceptar.
- **Contador sin cookies** (Cloudflare Web Analytics): no guarda ni lee nada en el navegador y no identifica a nadie, por eso fuera de Europa está siempre activo. Da visitas, páginas, origen y velocidad aunque la persona rechace las cookies.
- **Consent Mode v2 de Google:** arranca con todo denegado y se actualiza con la decisión.
- **Global Privacy Control:** si el navegador envía la señal, la publicidad queda apagada sin preguntar.
- **Centro de privacidad** (en el pie y en la política): cambiar la decisión, «no vender ni compartir» y borrar los datos del navegador.
- La decisión se guarda solo en el navegador, en `trodriten_privacidad`.

## Dónde está cada cosa

- Carga de herramientas y eventos: `src/lib/tracking.ts` (el mismo módulo del sitio de Axenor).
- Decisión del visitante: `src/lib/privacidad.ts`.
- Aviso, Centro de privacidad y registro de clics: `src/components/privacidad/Privacidad.tsx`.
- Textos del aviso, del Centro y de la política, en español e inglés: `src/content/legal.ts`.
- Dominios permitidos: la `Content-Security-Policy` de `public/_headers`. No incluye `'unsafe-inline'`: en Tag Manager funcionan las etiquetas de plantilla (Analytics, Ads), no las de HTML personalizado.

## Antes de publicar

- La política de datos es un borrador: conviene que la lea un abogado.
- Al encender Ads o Meta, revisar que la tabla de cookies de `legal.ts` siga describiendo lo que se usa.
