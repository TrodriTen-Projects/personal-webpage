/**
 * Política de tratamiento de datos, aviso de cookies y Centro de privacidad,
 * en español y en inglés. Base: la política del sitio de Axenor, ajustada a
 * lo que este sitio hace de verdad (no tiene formularios ni cuentas).
 *
 * REVISAR (lo aprueba Tomás; conviene que lo lea un abogado): es un borrador
 * escrito para cumplir la Ley 1581 de 2012 y el Decreto 1377 de 2013
 * (Colombia), el GDPR (Unión Europea) y la CCPA/CPRA (California).
 * Los datos del responsable los dio Tomás el 27-dic-2026.
 */
import type { Locale } from '../i18n/config';

export const RESPONSABLE = {
  nombre: 'Tomás Alberto Rodríguez Peña',
  domicilio: 'Calle 33A # 13-85, Bogotá D.C., Colombia',
  correo: 'legal@trodriten.com',
  telefono: '+57 317 619 3232',
  /** AAAA-MM-DD */
  vigencia: '2026-12-27',
} as const;

/** Clave del almacenamiento local donde queda la decisión (lib/privacidad.ts). */
export const CLAVE_LOCAL = 'trodriten_privacidad';

export interface FilaCookie {
  nombre: string;
  proveedor: string;
  finalidad: string;
  cuando: string;
}

export interface SeccionLegal {
  titulo: string;
  parrafos?: string[];
  lista?: string[];
  /** Muestra la tabla de cookies debajo de los párrafos. */
  cookies?: boolean;
  /** Muestra el botón que abre el Centro de privacidad. */
  centro?: boolean;
  cierre?: string[];
}

export interface TextosLegales {
  aviso: { etiqueta: string; texto: string; textoFuera: string; politica: string; preferencias: string; rechazar: string; aceptar: string; titulo: string; volver: string; guardar: string };
  centro: {
    titulo: string; cerrar: string; abrir: string;
    medicion: string; medicionTexto: string;
    publicidad: string; publicidadTexto: string;
    noVender: string; noVenderTexto: string;
    gpc: string;
    borrarTitulo: string; borrarTexto: string; borrar: string; confirmar: string; cancelar: string; borrado: string;
    escritoTitulo: string; escritoTexto: string;
    sinMedicion: string;
  };
  politica: {
    palabra: string; etiqueta: string; titulo: string; resumen: string; vigente: string; fechas: string;
    tabla: { titulo: string; columnas: [string, string, string, string]; filas: FilaCookie[] };
    secciones: SeccionLegal[];
  };
}

const R = RESPONSABLE;

export const LEGAL: Record<Locale, TextosLegales> = {
  es: {
    aviso: {
      etiqueta: 'Aviso de cookies',
      texto: 'Este sitio usa cookies de medición y de publicidad solo si las aceptas. Sirven para saber qué páginas se visitan y si un anuncio trajo visitas.',
      textoFuera: 'Este sitio usa cookies de medición para saber qué páginas se visitan. Si sigues navegando, entiendo que las aceptas. Las de publicidad solo se activan si las aceptas aquí.',
      politica: 'Política de datos',
      preferencias: 'Preferencias',
      rechazar: 'Rechazar todo',
      aceptar: 'Aceptar todo',
      titulo: 'Preferencias de privacidad',
      volver: 'Volver',
      guardar: 'Guardar preferencias',
    },
    centro: {
      titulo: 'Centro de privacidad',
      cerrar: 'Cerrar',
      abrir: 'Centro de privacidad',
      medicion: 'Medición',
      medicionTexto: 'Estadísticas de uso del sitio con cookies (Google Analytics y Google Tag Manager). El conteo de visitas sin cookies no te identifica y, fuera de Europa, no depende de este permiso.',
      publicidad: 'Publicidad',
      publicidadTexto: 'Medición de campañas y anuncios (Google Ads y Meta).',
      noVender: 'No vender ni compartir mi información personal',
      noVenderTexto: 'Apaga la publicidad basada en cookies. Es lo mismo que desactivar «Publicidad».',
      gpc: 'Tu navegador envía la señal Global Privacy Control: la respeto y la publicidad queda desactivada.',
      borrarTitulo: 'Borrar los datos de este navegador',
      borrarTexto: 'Borra tu decisión y las cookies de medición y de publicidad que este sitio guardó en este navegador. No afecta a otros navegadores ni dispositivos.',
      borrar: 'Borrar los datos de este navegador',
      confirmar: 'Sí, borrar',
      cancelar: 'Cancelar',
      borrado: 'Listo: se borraron la decisión y las cookies guardadas en este navegador.',
      escritoTitulo: 'Lo que me escribiste',
      escritoTexto: 'Lo que me envías por WhatsApp o por correo no se guarda en tu navegador. Para consultarlo, corregirlo o eliminarlo, escríbeme a',
      sinMedicion: 'Hoy este sitio no tiene activa ninguna herramienta de medición ni de publicidad. Si se activa alguna, aquí decides.',
    },
    politica: {
      palabra: 'DATOS',
      etiqueta: 'Privacidad',
      titulo: 'Política de tratamiento de datos personales',
      resumen: 'Qué datos trato, para qué, con quién los comparto y cómo ejerces tus derechos. Incluye la política de cookies.',
      vigente: 'Vigente desde el',
      fechas: 'es-CO',
      tabla: {
        titulo: 'Cookies y almacenamiento local del sitio',
        columnas: ['Nombre', 'Proveedor', 'Finalidad', 'Cuándo se usa'],
        filas: [
          { nombre: '_ga', proveedor: 'Google Analytics', finalidad: 'Distinguir a los visitantes para elaborar estadísticas de uso.', cuando: 'Con tu permiso de medición. Fuera de Europa, también si sigues navegando después del aviso.' },
          { nombre: '_ga_<id>', proveedor: 'Google Analytics', finalidad: 'Mantener el estado de la sesión para esas estadísticas.', cuando: 'Con tu permiso de medición. Fuera de Europa, también si sigues navegando después del aviso.' },
          { nombre: 'Sin cookie', proveedor: 'Cloudflare Web Analytics', finalidad: 'Contar visitas y medir la velocidad del sitio de forma agregada. No guarda ni lee nada en tu navegador y no te identifica.', cuando: 'Fuera de Europa, siempre. En Europa, solo con tu permiso de medición.' },
          { nombre: '_gcl_au', proveedor: 'Google Ads', finalidad: 'Medir las conversiones de los anuncios.', cuando: 'Solo con tu permiso de publicidad.' },
          { nombre: '_fbp', proveedor: 'Meta (Meta Pixel)', finalidad: 'Medir y atribuir las visitas que llegan desde anuncios en Meta.', cuando: 'Solo con tu permiso de publicidad.' },
          { nombre: CLAVE_LOCAL, proveedor: 'Este sitio', finalidad: 'Recordar tu decisión sobre las cookies. No es una cookie: se guarda en el almacenamiento local de tu navegador y no se envía a ningún servidor.', cuando: 'Cuando eliges una opción en el aviso de cookies o en el Centro de privacidad.' },
        ],
      },
      secciones: [
        {
          titulo: '1. Quién responde por tus datos',
          parrafos: [
            `El responsable del tratamiento es ${R.nombre}, persona natural, con domicilio en la ${R.domicilio}. Correo para todo lo relacionado con tus datos: ${R.correo}. Teléfono: ${R.telefono}.`,
            'Esta política aplica a web.trodriten.com y a los canales de contacto que aparecen en el sitio. Está escrita para cumplir la Ley 1581 de 2012 y el Decreto 1377 de 2013 de Colombia, el Reglamento General de Protección de Datos de la Unión Europea (GDPR) y la Ley de Privacidad del Consumidor de California (CCPA, modificada por la CPRA), según el lugar donde vivas.',
          ],
        },
        {
          titulo: '2. Qué datos trato y para qué',
          lista: [
            'Lo que me escribes. Si me contactas por WhatsApp, correo o redes sociales, recibo tu nombre, tu número o tu correo y lo que me cuentes. Lo uso para responderte, preparar una propuesta y, si trabajamos juntos, prestar el servicio. El sitio no tiene formularios ni cuentas de usuario: esa conversación ocurre en la aplicación que tú elijas.',
            'Datos técnicos de la visita. La dirección IP, el tipo de navegador y la página solicitada. Los procesa el proveedor que aloja el sitio para entregarlo y protegerlo de ataques.',
            'Medición y publicidad. La publicidad, solo si la permites en el aviso de cookies. La medición, con tu permiso o, fuera de Europa, si sigues navegando después de ver el aviso. Sirven para saber qué páginas se visitan y si un anuncio trajo visitas.',
          ],
          cierre: ['No pido ni trato datos sensibles, y no tomo decisiones automatizadas sobre ti.'],
        },
        {
          titulo: '3. Con qué fundamento',
          lista: [
            'Tu autorización previa, expresa e informada, como exige la Ley 1581: la das al escribirme y al aceptar la medición o la publicidad en el aviso de cookies. Para las cookies de medición también vale seguir navegando después de ver ese aviso, que es una conducta inequívoca según el artículo 7 del Decreto 1377 de 2013. Esa forma de autorizar no aplica en Europa ni a la publicidad.',
            'Si estás en la Unión Europea, las bases del GDPR son tu consentimiento (medición y publicidad), las gestiones previas a un contrato o su ejecución (cuando me pides una propuesta o un servicio) y mi interés legítimo en mantener el sitio seguro y en funcionamiento.',
          ],
        },
        {
          titulo: '4. Cookies y almacenamiento local',
          parrafos: [
            'Las cookies de publicidad no se instalan hasta que las aceptas. Las de medición dependen de dónde estés. En el Espacio Económico Europeo, el Reino Unido y Suiza tampoco se instalan sin tu sí expreso. En el resto del mundo, el aviso te informa y, si sigues navegando, entiendo que las aceptas: puedes rechazarlas en el mismo aviso o después, en el Centro de privacidad, y en ese caso se borran. El sitio sabe dónde estás por la zona horaria de tu navegador, sin consultar tu dirección IP.',
            'Además, el sitio puede contar visitas con una herramienta que no usa cookies ni guarda nada en tu navegador (Cloudflare Web Analytics). Como no te identifica, fuera de Europa está siempre activa.',
            'Según lo que esté configurado, pueden estar activos Google Analytics, Google Tag Manager, Google Ads y Meta Pixel. Estas son las cookies que suelen usar y el dato que guarda el propio sitio:',
          ],
          cookies: true,
          centro: true,
          cierre: [
            'Puedes cambiar o retirar tu decisión cuando quieras en el Centro de privacidad, que también está en el pie de cada página. El cambio se aplica de inmediato en ese navegador. Si tu navegador envía la señal Global Privacy Control, la publicidad queda desactivada sin que tengas que hacer nada.',
          ],
        },
        {
          titulo: '5. Con quién se comparten y a dónde viajan',
          lista: [
            'Alojamiento y entrega del sitio: Cloudflare.',
            'Medición, con tu permiso: Google (Analytics y Tag Manager).',
            'Publicidad, con tu permiso: Google Ads y Meta.',
            'Mensajería y correo: el servicio que uses para escribirme, por ejemplo WhatsApp, y mi proveedor de correo.',
          ],
          cierre: [
            'Estos proveedores pueden procesar los datos fuera de Colombia, entre otros lugares en Estados Unidos. No vendo tus datos ni los entrego a terceros para sus propios fines. Para quien reside en el Espacio Económico Europeo, las transferencias fuera de él se apoyan en las garantías que ofrecen esos proveedores, como las cláusulas contractuales tipo aprobadas por la Comisión Europea.',
          ],
        },
        {
          titulo: '6. Cuánto tiempo los conservo',
          lista: [
            'Conversaciones y propuestas: mientras dure la relación y, después, el tiempo que exijan las obligaciones legales, contables o tributarias que apliquen.',
            'Medición y publicidad: el plazo configurado en cada herramienta, que no supera los 14 meses.',
            'Tu decisión sobre las cookies: queda en tu navegador hasta que la borres.',
          ],
        },
        {
          titulo: '7. Tus derechos',
          lista: [
            'En Colombia: conocer, actualizar y rectificar tus datos; pedir prueba de la autorización; saber qué uso se les ha dado; revocar la autorización o pedir que se supriman; acceder a ellos sin costo, y presentar quejas ante la Superintendencia de Industria y Comercio.',
            'En la Unión Europea: acceso, rectificación, supresión, limitación, portabilidad y oposición; retirar tu consentimiento en cualquier momento, y reclamar ante la autoridad de protección de datos de tu país.',
            'En California: saber qué datos se recogen y pedir copia, corregirlos, eliminarlos y oponerte a que se vendan o se compartan con fines publicitarios, sin recibir un trato distinto por hacerlo.',
          ],
          cierre: [
            'No vendo datos personales. La publicidad basada en cookies, que solo se activa con tu permiso, puede considerarse «compartir» según la ley de California: la desactivas en el Centro de privacidad o con la señal Global Privacy Control.',
          ],
        },
        {
          titulo: '8. Cómo ejercerlos',
          parrafos: [
            `Escríbeme a ${R.correo} con tu nombre, lo que solicitas y un dato de contacto para responderte. Puedo pedirte que confirmes tu identidad antes de entregar o borrar información. Los plazos de respuesta son:`,
          ],
          lista: [
            'Consultas (Colombia): máximo 10 días hábiles, prorrogables 5 más.',
            'Reclamos (Colombia): máximo 15 días hábiles, prorrogables 8 más. Si el reclamo llega incompleto, te lo digo dentro de los 5 días hábiles siguientes para que lo completes.',
            'Solicitudes bajo el GDPR: un mes.',
            'Solicitudes bajo la CCPA: 45 días.',
          ],
          cierre: [
            'En Colombia, primero debes presentar la consulta o el reclamo ante mí. Si no quedas conforme, puedes acudir a la Superintendencia de Industria y Comercio (www.sic.gov.co).',
          ],
        },
        {
          titulo: '9. Menores de edad',
          parrafos: ['El sitio está dirigido a personas adultas y a empresas. No recojo a sabiendas datos de menores de edad. Si crees que un menor me envió datos, escríbeme y los elimino.'],
        },
        {
          titulo: '10. Seguridad',
          parrafos: ['El sitio se entrega por conexión cifrada (HTTPS), con cabeceras de seguridad estrictas y sin base de datos propia. Aplico medidas razonables para proteger lo que me envías, aunque ningún sistema es infalible.'],
        },
        {
          titulo: '11. Vigencia y cambios',
          parrafos: ['Las bases de datos se mantienen mientras exista la finalidad para la que se recogieron los datos. Si esta política cambia de forma importante, lo anunciaré en esta página con la nueva fecha.'],
        },
      ],
    },
  },
  en: {
    aviso: {
      etiqueta: 'Cookie notice',
      texto: 'This site uses analytics and advertising cookies only if you accept them. They show which pages get visited and whether an ad brought visits.',
      textoFuera: 'This site uses analytics cookies to see which pages get visited. If you keep browsing, I take it that you accept them. Advertising cookies are only turned on if you accept them here.',
      politica: 'Privacy policy',
      preferencias: 'Preferences',
      rechazar: 'Reject all',
      aceptar: 'Accept all',
      titulo: 'Privacy preferences',
      volver: 'Back',
      guardar: 'Save preferences',
    },
    centro: {
      titulo: 'Privacy center',
      cerrar: 'Close',
      abrir: 'Privacy center',
      medicion: 'Analytics',
      medicionTexto: 'Site usage statistics with cookies (Google Analytics and Google Tag Manager). The cookie-free visit count does not identify you and, outside Europe, does not depend on this permission.',
      publicidad: 'Advertising',
      publicidadTexto: 'Campaign and ad measurement (Google Ads and Meta).',
      noVender: 'Do not sell or share my personal information',
      noVenderTexto: 'Turns off cookie-based advertising. It is the same as switching “Advertising” off.',
      gpc: 'Your browser sends the Global Privacy Control signal: I honor it and advertising stays off.',
      borrarTitulo: 'Clear this browser’s data',
      borrarTexto: 'Clears your choice and the analytics and advertising cookies this site stored in this browser. It does not affect other browsers or devices.',
      borrar: 'Clear this browser’s data',
      confirmar: 'Yes, clear',
      cancelar: 'Cancel',
      borrado: 'Done: the choice and the cookies stored in this browser were cleared.',
      escritoTitulo: 'What you sent me',
      escritoTexto: 'What you send me over WhatsApp or email is not stored in your browser. To access, correct or delete it, write to',
      sinMedicion: 'This site currently has no analytics or advertising tool turned on. If one is turned on, this is where you decide.',
    },
    politica: {
      palabra: 'DATA',
      etiqueta: 'Privacy',
      titulo: 'Personal data processing policy',
      resumen: 'What data I process, what for, who I share it with and how you exercise your rights. It includes the cookie policy.',
      vigente: 'In force since',
      fechas: 'en-US',
      tabla: {
        titulo: 'Cookies and local storage on this site',
        columnas: ['Name', 'Provider', 'Purpose', 'When it is used'],
        filas: [
          { nombre: '_ga', proveedor: 'Google Analytics', finalidad: 'Tell visitors apart to compile usage statistics.', cuando: 'With your analytics permission. Outside Europe, also if you keep browsing after the notice.' },
          { nombre: '_ga_<id>', proveedor: 'Google Analytics', finalidad: 'Keep the session state for those statistics.', cuando: 'With your analytics permission. Outside Europe, also if you keep browsing after the notice.' },
          { nombre: 'No cookie', proveedor: 'Cloudflare Web Analytics', finalidad: 'Count visits and measure site speed in aggregate. It stores and reads nothing in your browser and does not identify you.', cuando: 'Outside Europe, always. In Europe, only with your analytics permission.' },
          { nombre: '_gcl_au', proveedor: 'Google Ads', finalidad: 'Measure ad conversions.', cuando: 'Only with your advertising permission.' },
          { nombre: '_fbp', proveedor: 'Meta (Meta Pixel)', finalidad: 'Measure and attribute visits that come from ads on Meta.', cuando: 'Only with your advertising permission.' },
          { nombre: CLAVE_LOCAL, proveedor: 'This site', finalidad: 'Remember your cookie choice. It is not a cookie: it is kept in your browser’s local storage and is never sent to any server.', cuando: 'When you choose an option in the cookie notice or in the Privacy center.' },
        ],
      },
      secciones: [
        {
          titulo: '1. Who is responsible for your data',
          parrafos: [
            `The data controller is ${R.nombre}, an individual, domiciled at ${R.domicilio}. Email for anything related to your data: ${R.correo}. Phone: ${R.telefono}.`,
            'This policy applies to web.trodriten.com and to the contact channels shown on the site. It is written to comply with Colombia’s Law 1581 of 2012 and Decree 1377 of 2013, the European Union’s General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA, as amended by the CPRA), depending on where you live.',
          ],
        },
        {
          titulo: '2. What data I process and what for',
          lista: [
            'What you write to me. If you contact me over WhatsApp, email or social media, I receive your name, your number or email and whatever you tell me. I use it to reply, prepare a proposal and, if we work together, provide the service. The site has no forms or user accounts: that conversation happens in the app you choose.',
            'Technical data about the visit. The IP address, the browser type and the page requested. The provider hosting the site processes them to deliver it and protect it from attacks.',
            'Analytics and advertising. Advertising, only if you allow it in the cookie notice. Analytics, with your permission or, outside Europe, if you keep browsing after seeing the notice. They show which pages get visited and whether an ad brought visits.',
          ],
          cierre: ['I do not ask for or process sensitive data, and I make no automated decisions about you.'],
        },
        {
          titulo: '3. On what grounds',
          lista: [
            'Your prior, express and informed authorization, as Law 1581 requires: you give it when you write to me and when you accept analytics or advertising in the cookie notice. For analytics cookies, continuing to browse after seeing that notice also counts: it is unequivocal conduct under article 7 of Decree 1377 of 2013. That way of authorizing does not apply in Europe or to advertising.',
            'If you are in the European Union, the GDPR legal bases are your consent (analytics and advertising), steps prior to a contract or its performance (when you ask me for a proposal or a service) and my legitimate interest in keeping the site secure and running.',
          ],
        },
        {
          titulo: '4. Cookies and local storage',
          parrafos: [
            'Advertising cookies are not set until you accept them. Analytics cookies depend on where you are. In the European Economic Area, the United Kingdom and Switzerland they are not set without your express yes either. In the rest of the world, the notice informs you and, if you keep browsing, I take it that you accept them: you can reject them in the same notice or later in the Privacy center, and in that case they are deleted. The site tells where you are from your browser’s time zone, without looking up your IP address.',
            'In addition, the site may count visits with a tool that uses no cookies and stores nothing in your browser (Cloudflare Web Analytics). Because it does not identify you, it is always on outside Europe.',
            'Depending on what is configured, Google Analytics, Google Tag Manager, Google Ads and Meta Pixel may be active. These are the cookies they usually set, plus the one item the site itself stores:',
          ],
          cookies: true,
          centro: true,
          cierre: [
            'You can change or withdraw your choice at any time in the Privacy center, which is also in the footer of every page. The change applies immediately in that browser. If your browser sends the Global Privacy Control signal, advertising stays off without you doing anything.',
          ],
        },
        {
          titulo: '5. Who it is shared with and where it travels',
          lista: [
            'Hosting and delivery of the site: Cloudflare.',
            'Analytics, with your permission: Google (Analytics and Tag Manager).',
            'Advertising, with your permission: Google Ads and Meta.',
            'Messaging and email: the service you use to write to me, for example WhatsApp, and my email provider.',
          ],
          cierre: [
            'These providers may process data outside Colombia, including in the United States. I do not sell your data or hand it to third parties for their own purposes. For residents of the European Economic Area, transfers outside it rely on the safeguards those providers offer, such as the standard contractual clauses approved by the European Commission.',
          ],
        },
        {
          titulo: '6. How long I keep it',
          lista: [
            'Conversations and proposals: for as long as the relationship lasts and, afterwards, for as long as applicable legal, accounting or tax obligations require.',
            'Analytics and advertising: the period configured in each tool, which does not exceed 14 months.',
            'Your cookie choice: it stays in your browser until you clear it.',
          ],
        },
        {
          titulo: '7. Your rights',
          lista: [
            'In Colombia: to know, update and rectify your data; to request proof of the authorization; to know how it has been used; to revoke the authorization or request deletion; to access it free of charge, and to file complaints with the Superintendence of Industry and Commerce.',
            'In the European Union: access, rectification, erasure, restriction, portability and objection; to withdraw your consent at any time, and to lodge a complaint with your country’s data protection authority.',
            'In California: to know what data is collected and request a copy, to correct it, to delete it and to opt out of its sale or sharing for advertising, without being treated differently for doing so.',
          ],
          cierre: [
            'I do not sell personal data. Cookie-based advertising, which only turns on with your permission, may count as “sharing” under California law: you turn it off in the Privacy center or with the Global Privacy Control signal.',
          ],
        },
        {
          titulo: '8. How to exercise them',
          parrafos: [
            `Write to ${R.correo} with your name, what you are requesting and a way to reach you. I may ask you to confirm your identity before handing over or deleting information. Response times are:`,
          ],
          lista: [
            'Inquiries (Colombia): at most 10 business days, extendable by 5 more.',
            'Claims (Colombia): at most 15 business days, extendable by 8 more. If the claim arrives incomplete, I will tell you within the following 5 business days so you can complete it.',
            'Requests under the GDPR: one month.',
            'Requests under the CCPA: 45 days.',
          ],
          cierre: [
            'In Colombia, you must first file the inquiry or claim with me. If you are not satisfied, you can go to the Superintendence of Industry and Commerce (www.sic.gov.co).',
          ],
        },
        {
          titulo: '9. Minors',
          parrafos: ['The site is aimed at adults and companies. I do not knowingly collect data from minors. If you believe a minor sent me data, write to me and I will delete it.'],
        },
        {
          titulo: '10. Security',
          parrafos: ['The site is served over an encrypted connection (HTTPS), with strict security headers and no database of its own. I apply reasonable measures to protect what you send me, although no system is infallible.'],
        },
        {
          titulo: '11. Validity and changes',
          parrafos: ['The databases are kept for as long as the purpose the data was collected for exists. If this policy changes in an important way, I will announce it on this page with the new date.'],
        },
      ],
    },
  },
};
