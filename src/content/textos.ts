/**
 * Los rótulos de las páginas de servicio, problema y guía, y los textos de sus
 * dos índices, en cada idioma. El contenido largo está en servicios*.ts,
 * problemas*.ts y guias*.ts.
 */
import type { Locale } from '../i18n/config';

/** [etiqueta corta, título de la sección] */
type Par = [string, string];

export interface Hub {
  palabra: string;
  etiqueta: string;
  titulo: string;
  texto: string;
  metaTitle: string;
  metaDescription: string;
  /** Texto del enlace que lleva al índice. */
  ver: string;
}

export interface TextosContenido {
  inicio: string;
  servicios: string;
  migas: string;
  whatsapp: string;
  sigue: string;
  verServicio: string;
  etiquetaProblema: string;
  etiquetaGuia: string;
  etiquetaServicio: string;
  servicio: { resuelve: Par; paraQuien: Par; pasos: Par; incluye: Par; aFondo: string; preguntas: Par; primera: string; relacionados: string };
  problema: { senales: Par; queHacer: Par; ayuda: Par; preguntas: Par; llamado: string; llamadoTexto: string; mensaje: (nombre: string) => string; otros: string; ver: string };
  guia: { palabra: string; lectura: string; leer: string; ayuda: string; mensaje: (titulo: string) => string; mas: string; todas: string; fechas: string };
  hubProblemas: Hub;
  hubGuias: Hub;
}

export const TEXTOS: Record<Locale, TextosContenido> = {
  es: {
    inicio: 'Inicio',
    servicios: 'Servicios',
    migas: 'Ruta de la página',
    whatsapp: 'Escríbeme por WhatsApp',
    sigue: 'Sigue leyendo',
    verServicio: 'Ver el servicio',
    etiquetaProblema: 'Problema frecuente',
    etiquetaGuia: 'Guía',
    etiquetaServicio: 'Servicio',
    servicio: {
      resuelve: ['Qué resuelve', 'El problema de fondo'],
      paraQuien: ['Para quién es', 'Te sirve si te pasa esto'],
      pasos: ['Cómo trabajo', 'El proceso, paso a paso'],
      incluye: ['Qué incluye', 'En qué se concreta'],
      aFondo: 'A fondo',
      preguntas: ['Preguntas frecuentes', 'Lo que más se pregunta'],
      primera: 'La primera conversación',
      relacionados: 'Casos y guías relacionados',
    },
    problema: {
      senales: ['Señales', 'Cómo se nota'],
      queHacer: ['Qué hacer', 'Por dónde empezar'],
      ayuda: ['Cómo te ayudo', 'El servicio que lo resuelve'],
      preguntas: ['Preguntas frecuentes', 'Dudas comunes'],
      llamado: 'Cuéntame tu caso',
      llamadoTexto: 'Me escribes por WhatsApp, me cuentas qué está pasando y vemos si te puedo ayudar y por dónde empezar.',
      mensaje: (nombre) => `¡Hola, Tomás! Vi tu página web. Mi caso: «${nombre}». ¿Podemos hablar?`,
      otros: 'Otros casos',
      ver: 'Ver qué hacer',
    },
    guia: {
      palabra: 'GUÍA',
      lectura: 'min de lectura',
      leer: 'Leer la guía',
      ayuda: '¿Necesitas ayuda con esto?',
      mensaje: (titulo) => `¡Hola, Tomás! Leí tu guía «${titulo}» y quiero hablar sobre mi caso.`,
      mas: 'Más para leer',
      todas: 'Todas las guías',
      fechas: 'es-CO',
    },
    hubProblemas: {
      palabra: 'CASOS',
      etiqueta: 'Problemas frecuentes',
      titulo: 'Encuentra tu caso',
      texto: 'Situaciones que se repiten en las empresas, dichas como se dicen en la oficina, y qué se puede hacer con cada una.',
      metaTitle: 'Problemas frecuentes de seguridad en empresas | Tomás Rodríguez',
      metaDescription: 'Te van a auditar, un cliente te pide ISO 27001, no sabes qué tan expuesta está tu empresa o tu equipo repite tareas a mano: encuentra tu caso y qué hacer.',
      ver: 'Ver los casos',
    },
    hubGuias: {
      palabra: 'GUÍAS',
      etiqueta: 'Guías',
      titulo: 'Guías para entender antes de decidir',
      texto: 'Explicaciones largas, sin jerga, de los temas de los que hablo: ciberseguridad, criptografía poscuántica, redes y carrera en tecnología.',
      metaTitle: 'Guías de ciberseguridad, redes y carrera en tecnología | Tomás Rodríguez',
      metaDescription: 'Guías claras sobre ISO 27001, SOC 2 y NIST, criptografía poscuántica, segmentación de red y cómo empezar en ciberseguridad, escritas por Tomás Rodríguez.',
      ver: 'Ver las guías',
    },
  },
  en: {
    inicio: 'Home',
    servicios: 'Services',
    migas: 'Page path',
    whatsapp: 'Message me on WhatsApp',
    sigue: 'Keep reading',
    verServicio: 'See the service',
    etiquetaProblema: 'Common problem',
    etiquetaGuia: 'Guide',
    etiquetaServicio: 'Service',
    servicio: {
      resuelve: ['What it solves', 'The underlying problem'],
      paraQuien: ['Who it is for', 'It fits if this sounds familiar'],
      pasos: ['How I work', 'The process, step by step'],
      incluye: ['What is included', 'What you get in practice'],
      aFondo: 'In depth',
      preguntas: ['Frequently asked questions', 'What people ask most'],
      primera: 'The first conversation',
      relacionados: 'Related cases and guides',
    },
    problema: {
      senales: ['Signs', 'How it shows'],
      queHacer: ['What to do', 'Where to start'],
      ayuda: ['How I help', 'The service that solves it'],
      preguntas: ['Frequently asked questions', 'Common questions'],
      llamado: 'Tell me about your case',
      llamadoTexto: 'Message me on WhatsApp, tell me what is going on, and we will see whether I can help and where to start.',
      mensaje: (nombre) => `Hi Tomás! I saw your website. My case: “${nombre}”. Can we talk?`,
      otros: 'Other cases',
      ver: 'See what to do',
    },
    guia: {
      palabra: 'GUIDE',
      lectura: 'min read',
      leer: 'Read the guide',
      ayuda: 'Need help with this?',
      mensaje: (titulo) => `Hi Tomás! I read your guide “${titulo}” and I’d like to talk about my case.`,
      mas: 'More to read',
      todas: 'All guides',
      fechas: 'en-US',
    },
    hubProblemas: {
      palabra: 'CASES',
      etiqueta: 'Common problems',
      titulo: 'Find your case',
      texto: 'Situations that keep coming up in companies, said the way they are said at the office, and what can be done about each one.',
      metaTitle: 'Common security problems in companies | Tomás Rodríguez',
      metaDescription: 'You are getting audited, a client asks for ISO 27001, you do not know how exposed your company is, or your team repeats tasks by hand: find your case and what to do.',
      ver: 'See the cases',
    },
    hubGuias: {
      palabra: 'GUIDES',
      etiqueta: 'Guides',
      titulo: 'Guides to understand before you decide',
      texto: 'Long explanations, without jargon, of the topics I talk about: cybersecurity, post-quantum cryptography, networks and careers in tech.',
      metaTitle: 'Cybersecurity, networking and tech career guides | Tomás Rodríguez',
      metaDescription: 'Clear guides on ISO 27001, SOC 2 and NIST, post-quantum cryptography, network segmentation and how to start in cybersecurity, written by Tomás Rodríguez.',
      ver: 'See the guides',
    },
  },
};
