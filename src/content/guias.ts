/**
 * Guías, en español (la versión en inglés está en guias.en.ts, con el mismo
 * `id`): una por pilar, para responder lo que la gente
 * busca. Mismo método del blog del sitio de referencia, sin las guías de
 * precio (eso queda pendiente de decisión).
 *
 * REVISAR (lo aprueba Tomás): salen con su nombre. Los datos de normas y
 * estándares son públicos; si alguno cambia, se corrige aquí.
 */
import type { Pregunta, ServicioId } from './servicios';

export interface SeccionGuia {
  titulo: string;
  parrafos: string[];
  lista?: string[];
}

/**
 * Lo mismo en los dos idiomas: une cada guía con su traducción. Las cuatro
 * primeras están en este archivo; las que se publican después llegan como
 * archivos de guias/publicadas/ (guias/LEEME.md) y traen su propio id.
 */
export type GuiaId = string;

export interface Guia {
  id: GuiaId;
  slug: string;
  titulo: string;
  subtitulo: string;
  metaTitle: string;
  metaDescription: string;
  /** AAAA-MM-DD */
  fecha: string;
  minutos: number;
  pilar: string;
  intro: string;
  secciones: SeccionGuia[];
  cierre: string;
  servicio?: ServicioId;
  /** Preguntas frecuentes al final (las guías de la cola las traen). */
  preguntas?: Pregunta[];
}

export const GUIAS: Guia[] = [
  {
    id: 'marcos',
    slug: 'iso-27001-soc-2-y-nist-diferencias',
    titulo: 'ISO 27001, SOC 2 y NIST: en qué se diferencian y cuál necesitas',
    subtitulo: 'Tres nombres que aparecen en contratos y cuestionarios, explicados sin jerga',
    metaTitle: 'ISO 27001 vs SOC 2 vs NIST: en qué se diferencian | Tomás Rodríguez',
    metaDescription: 'Qué es ISO 27001, qué es SOC 2 y qué es el marco de NIST, en qué se diferencian, cuál se certifica y cómo saber cuál necesita tu empresa.',
    fecha: '2026-12-27',
    minutos: 6,
    pilar: 'Ciberseguridad',
    intro: 'Si vendes tecnología o manejas datos de otras empresas, tarde o temprano alguien te va a preguntar por uno de estos tres nombres. No son lo mismo ni sirven para lo mismo, y elegir mal hace perder mucho trabajo.',
    secciones: [
      {
        titulo: 'ISO/IEC 27001: la norma que se certifica',
        parrafos: [
          'Es una norma internacional sobre cómo gestionar la seguridad de la información. No dice qué herramienta comprar: pide un sistema de gestión, es decir, que la empresa identifique sus riesgos, decida cómo tratarlos y lo revise de forma periódica.',
          'La versión vigente es la de 2022. Su anexo A trae 93 controles agrupados en cuatro temas: organizacionales, de personas, físicos y tecnológicos. La certificación la otorga un organismo acreditado, después de una auditoría, y se mantiene con auditorías de seguimiento.',
        ],
      },
      {
        titulo: 'SOC 2: el informe de una firma de auditoría',
        parrafos: [
          'SOC 2 no es una certificación. Es un informe que emite una firma de auditoría independiente sobre los controles de una empresa que presta servicios, con base en los criterios de servicios de confianza del AICPA, el instituto de contadores públicos de Estados Unidos.',
          'Los criterios son cinco: seguridad, disponibilidad, integridad del procesamiento, confidencialidad y privacidad. El de seguridad siempre entra; los demás se eligen según el servicio.',
        ],
        lista: [
          'Tipo 1: evalúa si los controles están bien diseñados en una fecha.',
          'Tipo 2: evalúa si los controles funcionaron durante un periodo.',
        ],
      },
      {
        titulo: 'NIST: marcos para organizar la seguridad',
        parrafos: [
          'NIST es el instituto de estándares y tecnología de Estados Unidos. Su Marco de Ciberseguridad es voluntario y no se certifica. La versión 2.0, de 2024, organiza la seguridad en seis funciones: gobernar, identificar, proteger, detectar, responder y recuperar.',
          'Otra publicación suya, la SP 800-171, sí es exigida en algunos contratos con entidades del gobierno de Estados Unidos cuando el proveedor maneja cierta información sensible.',
        ],
      },
      {
        titulo: 'Cuál necesitas',
        parrafos: ['La respuesta casi nunca es técnica: depende de quién te lo pide.'],
        lista: [
          'Si un cliente te exige una certificación reconocida en varios países, suele ser ISO 27001.',
          'Si vendes software como servicio a empresas de Estados Unidos, suelen pedir un informe SOC 2.',
          'Si quieres ordenar tu seguridad sin un requisito externo, el marco de NIST es un buen punto de partida.',
        ],
      },
      {
        titulo: 'Lo que tienen en común',
        parrafos: [
          'Los tres piden lo mismo en el fondo: saber qué información tienes, qué riesgos corre, qué controles aplicas y cómo lo demuestras. Por eso el trabajo hecho para uno sirve en buena parte para los otros.',
        ],
      },
    ],
    cierre: 'Antes de empezar cualquiera de los tres, lee con cuidado qué te están pidiendo y quién. Esa respuesta define el alcance, y el alcance define el trabajo.',
    servicio: 'grc',
  },
  {
    id: 'poscuantica',
    slug: 'que-es-la-criptografia-poscuantica',
    titulo: '¿Qué es la criptografía poscuántica y por qué importa desde ya?',
    subtitulo: 'El cifrado que usamos hoy tiene fecha de vencimiento, aunque nadie sepa cuál',
    metaTitle: '¿Qué es la criptografía poscuántica y por qué importa? | Tomás Rodríguez',
    metaDescription: 'Qué es la criptografía poscuántica, qué amenaza a RSA y a las curvas elípticas, qué estándares publicó NIST y cómo empezar a prepararse.',
    fecha: '2026-12-27',
    minutos: 6,
    pilar: 'Poscuántica',
    intro: 'Buena parte de la seguridad de internet descansa en problemas matemáticos que un computador normal no puede resolver en un tiempo razonable. Un computador cuántico lo bastante grande sí podría. La criptografía poscuántica es la respuesta a ese problema.',
    secciones: [
      {
        titulo: 'Qué se rompe y qué no',
        parrafos: [
          'Los algoritmos de clave pública más usados, como RSA y los de curvas elípticas, se apoyan en problemas que el algoritmo de Shor resolvería en un computador cuántico suficientemente potente. Con ellos se intercambian claves y se firman documentos y programas.',
          'El cifrado simétrico, como AES, y las funciones de hash resisten mucho mejor. El algoritmo de Grover reduce su margen de seguridad, y por eso se recomienda usar claves largas, como AES de 256 bits.',
        ],
      },
      {
        titulo: 'Cosechar ahora, descifrar después',
        parrafos: [
          'El riesgo no empieza el día que exista ese computador. Alguien puede guardar hoy información cifrada y esperar a tener cómo descifrarla. Si un dato debe seguir siendo secreto dentro de muchos años, ya está expuesto a ese riesgo.',
        ],
      },
      {
        titulo: 'Qué es exactamente la criptografía poscuántica',
        parrafos: [
          'Son algoritmos que corren en los computadores de hoy, pero se apoyan en problemas matemáticos que tampoco un computador cuántico sabría resolver de forma eficiente. No hace falta hardware cuántico para usarlos.',
          'En agosto de 2024, NIST publicó los tres primeros estándares:',
        ],
        lista: [
          'FIPS 203 (ML-KEM), para acordar claves.',
          'FIPS 204 (ML-DSA), para firmas digitales.',
          'FIPS 205 (SLH-DSA), para firmas digitales basadas en funciones de hash.',
        ],
      },
      {
        titulo: 'Cómo empezar a prepararse',
        parrafos: ['Nadie sabe cuándo llegará un computador cuántico capaz de romper el cifrado actual. Lo que sí se sabe es que migrar toma años. Estos pasos sirven desde hoy:'],
        lista: [
          'Haz un inventario de dónde usas criptografía: certificados, conexiones, firmas, copias de seguridad.',
          'Identifica qué información debe seguir siendo secreta por mucho tiempo.',
          'Pregunta a tus proveedores cuál es su plan de migración.',
          'Diseña los sistemas nuevos para poder cambiar de algoritmo sin rehacerlos.',
        ],
      },
    ],
    cierre: 'La migración poscuántica no es un problema del futuro lejano: es un proyecto largo que conviene empezar con el inventario. Lo demás se decide con esa lista en la mano.',
    servicio: 'defensiva',
  },
  {
    id: 'red',
    slug: 'red-plana-y-segmentacion-de-red',
    titulo: 'Red plana: por qué es un riesgo y cómo se segmenta una red',
    subtitulo: 'Lo que pasa cuando todo está conectado con todo',
    metaTitle: 'Red plana y segmentación de red: qué son | Tomás Rodríguez',
    metaDescription: 'Qué es una red plana, por qué facilita que un ataque se extienda y cómo se segmenta una red de empresa con VLAN y reglas entre segmentos.',
    fecha: '2026-12-27',
    minutos: 5,
    pilar: 'Ciberseguridad',
    intro: 'En muchas oficinas, el computador de contabilidad, el servidor, las cámaras, la impresora y el celular de un visitante comparten la misma red. Funciona, y por eso nadie lo toca. El problema aparece el día que uno de esos equipos se compromete.',
    secciones: [
      {
        titulo: 'Qué es una red plana',
        parrafos: [
          'Es una red sin divisiones internas: todos los equipos están en el mismo segmento y pueden comunicarse entre sí directamente. Es la forma más sencilla de montar una red y, por eso mismo, la más común.',
        ],
      },
      {
        titulo: 'Por qué es un riesgo',
        parrafos: [
          'Quien logra entrar a un equipo puede intentar pasar a los demás. A eso se le llama movimiento lateral. En una red plana no hay nada que lo frene: desde un computador infectado se alcanzan el servidor, las copias de seguridad y cualquier dispositivo.',
          'Los dispositivos como cámaras, impresoras o televisores suelen recibir menos actualizaciones que un computador, y en una red plana quedan al lado de la información más sensible.',
        ],
      },
      {
        titulo: 'Cómo se segmenta',
        parrafos: ['Segmentar es dividir la red en zonas y decidir qué puede hablar con qué. Se hace con dos piezas:'],
        lista: [
          'VLAN: redes virtuales que separan grupos de equipos sobre el mismo cableado.',
          'Reglas entre segmentos: un cortafuegos o las listas de control de acceso dejan pasar solo el tráfico necesario.',
        ],
      },
      {
        titulo: 'Un punto de partida razonable',
        parrafos: ['No hay una sola división correcta, pero esta es común en una empresa pequeña o mediana:'],
        lista: [
          'Usuarios: los computadores del equipo.',
          'Servidores: donde viven los datos y las aplicaciones.',
          'Invitados: solo salida a internet.',
          'Dispositivos: cámaras, impresoras y equipos similares.',
        ],
      },
      {
        titulo: 'Lo que casi siempre se olvida',
        parrafos: [
          'Documentar. Un diagrama, una tabla de direcciones y la lista de reglas valen tanto como la configuración. Sin ellos, la red vuelve a depender de la memoria de una persona.',
        ],
      },
    ],
    cierre: 'Segmentar no elimina los ataques: limita hasta dónde llegan. Esa diferencia es la que separa un incidente contenido de uno que detiene toda la operación.',
    servicio: 'redes',
  },
  {
    id: 'carrera',
    slug: 'como-empezar-en-ciberseguridad',
    titulo: 'Cómo empezar en ciberseguridad: una ruta para tu primer trabajo',
    subtitulo: 'Lo que yo haría hoy si empezara de cero',
    metaTitle: 'Cómo empezar en ciberseguridad desde cero | Tomás Rodríguez',
    metaDescription: 'Una ruta para empezar en ciberseguridad: fundamentos, ramas, práctica, certificaciones de entrada y cómo mostrar lo que sabes en tu primer trabajo.',
    fecha: '2026-12-27',
    minutos: 6,
    pilar: 'Carrera',
    intro: 'Por dónde se empieza es una pregunta que se repite. No hay una sola ruta, pero sí un orden que evita perder tiempo. Esta es la que yo seguiría hoy.',
    secciones: [
      {
        titulo: 'Primero, los fundamentos',
        parrafos: ['La seguridad se monta sobre cosas que hay que entender antes. No hace falta dominarlas, pero sí poder explicarlas:'],
        lista: [
          'Redes: cómo viaja un paquete, qué es una dirección, un puerto y un protocolo.',
          'Sistemas operativos: usuarios, permisos y procesos, en Linux y en Windows.',
          'Programación básica: leer y escribir scripts, por ejemplo en Python.',
        ],
      },
      {
        titulo: 'Después, elige una rama para arrancar',
        parrafos: ['Ciberseguridad no es un solo trabajo. Estas son las ramas más comunes:'],
        lista: [
          'Defensiva: monitorear, detectar y responder a incidentes.',
          'Ofensiva: buscar fallas atacando de forma controlada.',
          'Gobierno, riesgo y cumplimiento: normas, políticas y auditorías.',
          'Seguridad en la nube: proteger lo que corre en proveedores de nube.',
        ],
      },
      {
        titulo: 'Practica más de lo que lees',
        parrafos: [
          'Monta un laboratorio en tu computador con máquinas virtuales, resuelve retos de captura la bandera y escribe lo que aprendes. Un cuaderno de notas ordenado, con lo que intentaste y lo que falló, enseña más que un curso terminado a medias.',
        ],
      },
      {
        titulo: 'Las certificaciones de entrada',
        parrafos: [
          'Una certificación no reemplaza la práctica, pero ordena el estudio y ayuda a pasar el primer filtro. Las de nivel de entrada que yo tengo son Certified in Cybersecurity (CC), de ISC2, y AWS Certified Cloud Practitioner. Antes de pagar por una, revisa qué piden las ofertas a las que quieres aplicar.',
        ],
      },
      {
        titulo: 'Muestra lo que sabes',
        parrafos: [
          'Quien contrata a alguien sin experiencia busca evidencia de que aprende y termina lo que empieza. Un repositorio con tus laboratorios, un par de textos explicando lo que resolviste y un perfil ordenado cuentan como esa evidencia.',
        ],
      },
    ],
    cierre: 'Nada de esto garantiza un trabajo, y nadie serio te lo puede prometer. Lo que sí hace es que, cuando aparezca la oportunidad, tengas algo concreto que mostrar.',
  },
];
