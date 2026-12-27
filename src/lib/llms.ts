/** llms.txt y llms-full.txt: el sitio en texto plano para motores de IA, desde los mismos datos. */
import { es } from '../i18n/es';
import { RUTAS, VIDA_ACTIVA } from '../i18n/config';
import { lasGuias, losProblemas, losServicios, rutaGuia, rutaProblema, rutaServicio } from '../content/indice';
import { PROBLEMAS } from '../content/problemas';
import { SERVICIOS } from '../content/servicios';
import { CONTACTO } from './contacto';
import { SITE } from './seo';

const cabecera = [
  `# ${es.marca.nombre} (trodri.ten)`,
  '',
  `> ${es.marca.cargo} en ${es.marca.ciudad}. Crea contenido de ciberseguridad, inteligencia artificial, desarrollo y criptografía poscuántica, y presta servicios propios de seguridad y desarrollo.`,
  '',
  `Sitio oficial: ${SITE}/ · English: ${SITE}/en`,
];
/** Las mismas páginas en inglés: solo los enlaces, para no repetir todo el texto. */
const enIngles = [
  '## In English',
  ...losServicios('en').map((s) => `- [${s.nombre}](${SITE}${rutaServicio(s.id, 'en')}): ${s.resumen}`),
  ...losProblemas('en').map((p) => `- [${p.titulo}](${SITE}${rutaProblema(p.slug, 'en')})`),
  ...lasGuias('en').map((g) => `- [${g.titulo}](${SITE}${rutaGuia(g.slug, 'en')}): ${g.subtitulo}`),
];
const contacto = ['## Contacto', `- WhatsApp: ${CONTACTO.telefono}`, `- Correo: ${CONTACTO.correo}`, `- LinkedIn: ${CONTACTO.linkedin}`, `- GitHub: ${CONTACTO.github}`, `- YouTube: ${CONTACTO.youtube}`, `- Instagram${VIDA_ACTIVA ? ' (tecnología)' : ''}: ${CONTACTO.instagramTech}`, ...(VIDA_ACTIVA ? [`- Instagram (vida): ${CONTACTO.instagramVida}`] : [])];

export function llmsTxt(): string {
  return [
    ...cabecera,
    `Versión completa: ${SITE}/llms-full.txt`,
    '',
    '## Temas',
    ...es.pilares.map((p) => `- ${p.nombre}: ${p.texto}`),
    '',
    '## Servicios',
    ...SERVICIOS.map((s) => `- [${s.nombre}](${SITE}/servicios/${s.slug}): ${s.resumen}`),
    '',
    '## Problemas frecuentes',
    ...PROBLEMAS.map((p) => `- [${p.titulo}](${SITE}${rutaProblema(p.slug, 'es')})`),
    '',
    '## Guías',
    ...lasGuias('es').map((g) => `- [${g.titulo}](${SITE}${rutaGuia(g.slug, 'es')}): ${g.subtitulo}`),
    '',
    ...enIngles,
    '',
    '## Páginas',
    ...(['sobre', 'experiencia', 'proyectos', 'educacion', 'publicaciones', 'servicios', 'contacto', ...(VIDA_ACTIVA ? (['vida'] as const) : [])] as const).map((id) => `- [${es.nav[id]}](${SITE}${RUTAS[id].es})`),
    '',
    ...contacto,
    '',
  ].join('\n');
}

export function llmsFullTxt(): string {
  return [
    ...cabecera,
    '',
    '## Sobre mí',
    es.sobre.resumen,
    ...es.sobre.habilidades.map((h) => `- ${h.titulo}: ${h.items.join(', ')}.`),
    '',
    '## Experiencia',
    ...es.experiencia.items.flatMap((e) => ['', `### ${e.cargo} · ${e.empresa}`, `${e.lugar} · ${e.periodo}`, e.texto]),
    '',
    '## Educación',
    ...es.educacion.items.map((e) => `- ${e.programa}, ${e.institucion} (${e.periodo}; ${e.nota.toLowerCase()}). ${e.enlace}`),
    '',
    '## Certificaciones',
    ...es.educacion.certs.map((c) => `- ${c.nombre}: ${c.enlace}`),
    '',
    '## Publicaciones',
    ...es.publicaciones.items.map((p) => `- ${p.titulo}. ${p.donde}, ${p.fecha}. ${p.enlace}`),
    '',
    '## Proyectos',
    ...es.proyectos.items.map((p) => `- ${p.nombre}: ${p.texto} ${p.enlace}`),
    '',
    '## Servicios',
    ...SERVICIOS.flatMap((s) => ['', `### ${s.nombre}`, `${SITE}/servicios/${s.slug}`, s.resumen, ...s.resuelve, 'Incluye: ' + s.incluye.map((i) => i.titulo).join(', ') + '.', ...s.preguntas.map((q) => `- ${q.pregunta} ${q.respuesta}`)]),
    '',
    '## Problemas frecuentes',
    ...PROBLEMAS.flatMap((p) => ['', `### ${p.titulo}`, `${SITE}${rutaProblema(p.slug, 'es')}`, p.intro, ...p.queHacer]),
    '',
    '## Guías',
    ...lasGuias('es').flatMap((g) => ['', `### ${g.titulo}`, `${SITE}${rutaGuia(g.slug, 'es')}`, g.intro, ...g.secciones.flatMap((s) => [`${s.titulo}: ${s.parrafos.join(' ')}${s.lista ? ' ' + s.lista.join(' ') : ''}`]), g.cierre, ...(g.preguntas ?? []).map((q) => `- ${q.pregunta} ${q.respuesta}`)]),
    '',
    '## Temas de contenido',
    ...es.pilares.map((p) => `- ${p.nombre}: ${p.texto}`),
    '',
    ...(VIDA_ACTIVA ? ['## Vida', `${es.vida.texto} ${es.vida.pilares.map((p) => p.nombre).join(', ')}.`, ''] : []),
    ...enIngles,
    '',
    ...contacto,
    '',
  ].join('\n');
}
