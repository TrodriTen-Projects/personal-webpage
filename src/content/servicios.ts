/**
 * Una página por servicio, en español. La versión en inglés, con los mismos
 * datos y la misma plantilla, está en servicios.en.ts. Es el método del sitio de
 * referencia: cada servicio tiene su dirección con palabras clave, su título
 * con ciudad y una plantilla fija: qué resuelve, para quién es, cómo trabajo,
 * qué incluye, preguntas frecuentes y primera conversación.
 *
 * REVISAR (lo aprueba Tomás): todo el texto. Los datos de experiencia salen de
 * su hoja de vida; el proceso y los alcances son propuesta. No hay precios,
 * plazos ni resultados prometidos: no se agregan sin que él lo decida.
 */
export type ServicioId = 'defensiva' | 'grc' | 'redes' | 'desarrollo';

export interface Pregunta {
  pregunta: string;
  respuesta: string;
}

export interface ServicioDetalle {
  id: ServicioId;
  slug: string;
  palabra: string;
  nombre: string;
  metaTitle: string;
  metaDescription: string;
  resumen: string;
  resuelve: string[];
  paraQuien: string[];
  pasos: { titulo: string; texto: string }[];
  incluye: { titulo: string; texto: string }[];
  /** Secciones de profundidad: lo que alguien quiere saber antes de escribir. */
  aFondo: { titulo: string; parrafos: string[]; lista?: string[] }[];
  preguntas: Pregunta[];
  primera: string[];
  whatsapp: string;
}

export const SERVICIOS: ServicioDetalle[] = [
  {
    id: 'grc',
    slug: 'auditoria-iso-27001-nist-soc-2',
    palabra: 'NORMA',
    nombre: 'Auditoría y cumplimiento: ISO 27001, NIST y SOC 2',
    metaTitle: 'Auditoría ISO 27001, NIST y SOC 2 en Bogotá | Tomás Rodríguez',
    metaDescription:
      'Preparo a tu empresa para una auditoría de seguridad de la información: análisis de brechas, políticas, evidencias y plan de cierre frente a ISO 27001, NIST y SOC 2. Desde Bogotá.',
    resumen: 'Preparo a tu empresa para una auditoría de seguridad de la información y ordeno lo que ya haces frente al marco que te piden.',
    resuelve: [
      'Cuando un cliente, un inversionista o un regulador te pide evidencia de cómo proteges la información, casi nunca falta tecnología: falta orden. Hay controles que existen pero nadie escribió, responsables sin definir y evidencias regadas en correos.',
      'Este servicio convierte eso en un sistema que se puede auditar. Trabajo con los marcos que más se piden: ISO/IEC 27001, el Marco de Ciberseguridad de NIST, NIST SP 800-171 y los criterios de SOC 2. He hecho evaluaciones de cumplimiento frente a GDPR, HIPAA, SOC 2, ISO 27001 y NIST.',
      'Algo que conviene tener claro desde el principio: yo no emito certificados. La certificación ISO 27001 la otorga un organismo acreditado y el informe SOC 2 lo firma una firma de auditoría independiente. Mi trabajo es que llegues a ese día con todo en su sitio.',
    ],
    paraQuien: [
      'Empresas a las que un cliente les exige ISO 27001 o un informe SOC 2 para cerrar un contrato.',
      'Equipos que van a su primera auditoría y no saben qué les van a pedir.',
      'Empresas que ya tienen controles, pero sin políticas ni evidencias escritas.',
      'Quien necesita traducir un marco como NIST o ISO a tareas concretas para su equipo de tecnología.',
    ],
    pasos: [
      { titulo: 'Conversación inicial', texto: 'Qué marco te piden, quién lo pide y para cuándo. De ahí sale el alcance: qué sistemas y qué procesos entran.' },
      { titulo: 'Análisis de brechas', texto: 'Comparo, control por control, lo que el marco exige con lo que tu empresa hace y puede demostrar.' },
      { titulo: 'Plan de cierre', texto: 'Lo que falta queda en una lista priorizada por riesgo y por esfuerzo, con un responsable en cada punto.' },
      { titulo: 'Políticas y evidencias', texto: 'Redacto o ajusto las políticas y los procedimientos que falten y dejo las evidencias organizadas por control.' },
      { titulo: 'Repaso antes de la auditoría', texto: 'Recorremos lo que el auditor va a preguntar, para que nadie del equipo llegue a improvisar.' },
    ],
    incluye: [
      { titulo: 'Análisis de brechas', texto: 'El estado real frente a ISO 27001, NIST CSF, NIST SP 800-171 o SOC 2, control por control.' },
      { titulo: 'Políticas y procedimientos', texto: 'Documentos escritos para tu operación, no plantillas que nadie va a seguir.' },
      { titulo: 'Gestión de riesgo de TI', texto: 'Identificar los riesgos, valorarlos y decidir qué se trata primero.' },
      { titulo: 'Evidencias y preparación', texto: 'Qué se guarda, dónde y quién responde por cada control el día de la auditoría.' },
      { titulo: 'TI alineada con el negocio', texto: 'Que los controles cuiden lo que de verdad importa en tu operación, y no al revés.' },
    ],
    aFondo: [
      {
        titulo: 'Qué revisa un auditor',
        parrafos: [
          'Un auditor no evalúa intenciones: evalúa evidencia. Para cada control quiere ver tres cosas: que está definido por escrito, que alguien responde por él y que hay registros de que se cumplió durante el periodo. Un control que funciona pero no deja rastro cuenta como un control que no existe.',
        ],
        lista: [
          'Alcance: qué sistemas, sedes y procesos entran, y por qué se dejó fuera lo demás.',
          'Riesgos: cómo los identificaste, cómo los valoraste y qué decidiste hacer con cada uno.',
          'Accesos: altas, bajas y revisiones periódicas de permisos, con fecha y responsable.',
          'Cambios e incidentes: qué pasó, quién lo aprobó y qué se aprendió.',
          'Proveedores: qué terceros tocan tu información y cómo los evalúas.',
        ],
      },
      {
        titulo: 'Los errores que más retrasan una auditoría',
        parrafos: [
          'Casi todos se pueden evitar si se conocen desde el primer día:',
        ],
        lista: [
          'Definir un alcance demasiado amplio para la primera vez.',
          'Copiar políticas de una plantilla que no describe cómo trabaja la empresa.',
          'Dejar las evidencias para el último mes. Muchas se generan con el tiempo y no se pueden fabricar después.',
          'Tratarlo como un proyecto del área de tecnología, cuando la norma le pide compromiso a la dirección.',
          'Confundir tener una herramienta con tener un control.',
        ],
      },
    ],
    preguntas: [
      { pregunta: '¿Qué diferencia hay entre ISO 27001 y SOC 2?', respuesta: 'ISO/IEC 27001 es una norma internacional sobre el sistema de gestión de seguridad de la información, y se certifica ante un organismo acreditado. SOC 2 es un informe que emite una firma de auditoría independiente sobre los controles de una empresa de servicios, según los criterios del AICPA. La primera se certifica; el segundo se reporta.' },
      { pregunta: '¿Qué es un análisis de brechas?', respuesta: 'Es comparar lo que el marco exige con lo que la empresa hace y puede demostrar hoy. El resultado es una lista de lo que falta, ordenada por prioridad, que sirve de plan de trabajo.' },
      { pregunta: '¿Tú certificas a mi empresa?', respuesta: 'No. El certificado ISO 27001 lo otorga un organismo de certificación acreditado y el informe SOC 2 lo firma una firma de auditoría. Yo preparo a la empresa para ese proceso.' },
      { pregunta: '¿Qué diferencia hay entre SOC 2 Tipo 1 y Tipo 2?', respuesta: 'El Tipo 1 evalúa si los controles están bien diseñados en una fecha concreta. El Tipo 2 evalúa si esos controles funcionaron durante un periodo.' },
      { pregunta: '¿NIST es obligatorio?', respuesta: 'El Marco de Ciberseguridad de NIST es voluntario: es una guía para organizar la seguridad. NIST SP 800-171 sí lo exigen algunos contratos con entidades del gobierno de Estados Unidos cuando se maneja cierta información sensible.' },
      { pregunta: '¿Cuánto tarda prepararse para una auditoría?', respuesta: 'Depende del alcance y de qué tanto esté ya documentado. No doy un plazo antes del análisis de brechas, porque de ahí sale la lista real de lo que falta. Ten presente que un informe SOC 2 Tipo 2 necesita, además, que los controles hayan operado durante un periodo.' },
    ],
    primera: [
      'Me escribes por WhatsApp y me cuentas qué te están pidiendo y quién. Ayuda tener a la mano el requisito del cliente o del contrato y una idea de qué sistemas manejan la información.',
      'De esa conversación sale si te puedo ayudar y por dónde conviene empezar.',
    ],
    whatsapp: '¡Hola, Tomás! Vi tu página web y me interesa el servicio de auditoría y cumplimiento (ISO 27001, NIST, SOC 2). ¿Podemos hablar?',
  },
  {
    id: 'defensiva',
    slug: 'seguridad-defensiva-empresas',
    palabra: 'DEFENSA',
    nombre: 'Seguridad defensiva para tu empresa',
    metaTitle: 'Seguridad defensiva para empresas en Bogotá | Tomás Rodríguez',
    metaDescription:
      'Reviso qué tan expuesta está tu empresa, cierro lo más urgente y dejo claro qué se vigila y cómo responder: análisis de vulnerabilidades, endurecimiento y gestión de riesgo. Desde Bogotá.',
    resumen: 'Reviso qué tan expuesta está tu empresa, cierro lo más urgente y dejo claro qué se vigila y qué hacer si algo pasa.',
    resuelve: [
      'Un incidente no necesita una técnica sofisticada. Basta una contraseña reutilizada, un equipo sin actualizar o un acceso que nadie cerró cuando alguien se fue de la empresa.',
      'La seguridad defensiva se ocupa de eso: saber qué tienes, qué está a la vista, qué tan grave sería perderlo y qué hay que cerrar primero. No se trata de comprar más herramientas, sino de usar bien las que ya tienes y de tener un plan para el día que algo falle.',
    ],
    paraQuien: [
      'Empresas que nunca han revisado su seguridad y no saben por dónde empezar.',
      'Equipos pequeños de tecnología que atienden el día a día y no alcanzan a mirar la seguridad.',
      'Empresas que crecieron rápido y acumularon accesos, equipos y servicios sin inventario.',
      'Quien quiere saber qué tan expuesto está antes de que se lo pregunte un cliente.',
    ],
    pasos: [
      { titulo: 'Conversación inicial', texto: 'Qué hace la empresa, qué información maneja y qué es lo que no se puede caer ni filtrar.' },
      { titulo: 'Inventario y exposición', texto: 'Qué equipos, cuentas y servicios existen, y cuáles se ven desde internet.' },
      { titulo: 'Análisis de vulnerabilidades', texto: 'Qué debilidades tiene cada cosa y cuáles importan de verdad según el riesgo para tu operación.' },
      { titulo: 'Endurecimiento', texto: 'Cerrar lo urgente: accesos, actualizaciones, configuración y copias de seguridad.' },
      { titulo: 'Monitoreo y respuesta', texto: 'Queda definido qué se vigila, quién recibe las alertas y qué pasos se siguen si ocurre un incidente.' },
    ],
    incluye: [
      { titulo: 'Análisis de vulnerabilidades', texto: 'Una lista priorizada de lo que hay que corregir, explicada en lenguaje de negocio.' },
      { titulo: 'Endurecimiento de sistemas', texto: 'Configuración segura de equipos, servidores, cuentas y servicios en la nube.' },
      { titulo: 'Gestión de accesos', texto: 'Quién entra a qué, con qué permisos y cómo se retira un acceso.' },
      { titulo: 'Gestión de riesgo de TI', texto: 'Qué riesgos se aceptan, cuáles se tratan y en qué orden.' },
      { titulo: 'Plan de respuesta', texto: 'Qué hacer, a quién avisar y qué no tocar cuando algo sale mal.' },
    ],
    aFondo: [
      {
        titulo: 'Qué reviso primero',
        parrafos: [
          'Empiezo por donde empieza un atacante: por lo que se ve desde fuera y por las cuentas. En casi todas las empresas el orden es este:',
        ],
        lista: [
          'Lo expuesto a internet: servicios publicados, accesos remotos, paneles de administración y dominios olvidados.',
          'Las cuentas: administradores, cuentas compartidas, personas que ya no están y dónde falta la verificación en dos pasos.',
          'Las actualizaciones: sistemas y aplicaciones sin soporte o con parches pendientes.',
          'Las copias de seguridad: si existen, si están aisladas y si alguien probó restaurarlas.',
          'El correo: protección contra suplantación y reglas de reenvío que nadie recuerda haber creado.',
        ],
      },
      {
        titulo: 'Cómo priorizo lo que hay que corregir',
        parrafos: [
          'Una lista de doscientos hallazgos no le sirve a nadie. Ordeno cada hallazgo con dos preguntas: qué tan fácil es aprovecharlo y cuánto daño haría. Lo que es fácil de explotar y toca información o dinero va primero, aunque su puntaje técnico no sea el más alto.',
          'El resultado se entrega en lenguaje de negocio: qué puede pasar, qué hay que hacer, quién lo hace y qué tan difícil es. Lo que no se va a corregir pronto queda escrito como un riesgo aceptado, con el nombre de quien lo acepta.',
        ],
      },
      {
        titulo: 'Qué debe tener un plan de respuesta',
        parrafos: [
          'El plan se escribe en frío, para no tener que decidir con el problema encima. Cabe en dos páginas:',
        ],
        lista: [
          'Quién decide y quién ejecuta, con teléfonos que funcionen un domingo.',
          'Cómo se aísla un equipo sin apagarlo ni borrar la evidencia.',
          'A quién hay que avisar: clientes, proveedores, la aseguradora y, si hay datos personales, la autoridad de protección de datos.',
          'Desde dónde se restaura y en qué orden.',
          'Qué se revisa después para que no se repita.',
        ],
      },
      {
        titulo: 'Qué se vigila después',
        parrafos: [
          'Corregir no basta si nadie se entera cuando algo cambia. Dejo definido un mínimo de vigilancia que un equipo pequeño puede sostener:',
        ],
        lista: [
          'Inicios de sesión de administradores y desde lugares inusuales.',
          'Creación de cuentas y cambios de permisos.',
          'Reglas nuevas de reenvío en el correo.',
          'Copias de seguridad que fallan.',
          'Equipos que dejan de reportarse o de actualizarse.',
        ],
      },
    ],
    preguntas: [
      { pregunta: '¿Qué diferencia hay entre un análisis de vulnerabilidades y una prueba de penetración?', respuesta: 'El análisis de vulnerabilidades busca y lista las debilidades conocidas de tus sistemas. La prueba de penetración va más allá: intenta aprovecharlas, como lo haría un atacante, para demostrar hasta dónde se puede llegar.' },
      { pregunta: '¿En qué se diferencian la seguridad defensiva y la ofensiva?', respuesta: 'La ofensiva ataca de forma controlada para encontrar fallas. La defensiva se encarga de prevenir, detectar y responder. Se complementan: lo que la ofensiva encuentra, la defensiva lo corrige y lo vigila.' },
      { pregunta: '¿Con un antivirus es suficiente?', respuesta: 'No. Un antivirus cubre una parte del problema. No resuelve contraseñas débiles, accesos sin control, equipos sin actualizar ni copias de seguridad que nadie ha probado.' },
      { pregunta: '¿Qué es endurecer un sistema?', respuesta: 'Es reducir lo que un atacante puede aprovechar: desactivar lo que no se usa, aplicar actualizaciones, exigir autenticación fuerte y dejar solo los permisos necesarios.' },
      { pregunta: '¿Qué necesito tener listo antes de empezar?', respuesta: 'Una persona de la empresa que conozca los sistemas y pueda dar acceso para revisarlos. El inventario, si no existe, se construye en el camino.' },
      { pregunta: '¿Cada cuánto conviene repetir la revisión?', respuesta: 'Cada vez que cambie algo importante: un sistema nuevo, una migración, una sede o un proveedor. Sin cambios grandes, una revisión periódica mantiene la lista al día, porque todas las semanas se publican vulnerabilidades nuevas.' },
    ],
    primera: [
      'Me escribes por WhatsApp y me cuentas a qué se dedica la empresa y qué te preocupa. No hace falta que tengas un diagnóstico: para eso es la conversación.',
      'Con eso definimos qué se revisa primero y qué información voy a necesitar.',
    ],
    whatsapp: '¡Hola, Tomás! Vi tu página web y me interesa el servicio de seguridad defensiva. ¿Podemos hablar?',
  },
  {
    id: 'redes',
    slug: 'arquitectura-redes-seguras',
    palabra: 'REDES',
    nombre: 'Arquitectura de redes seguras',
    metaTitle: 'Diseño de redes seguras para empresas en Bogotá | Tomás Rodríguez',
    metaDescription:
      'Diseño y ordeno la red de tu empresa para que sea segura y pueda crecer: segmentación, reglas entre segmentos, conexión con la nube y documentación clara. Desde Bogotá.',
    resumen: 'Diseño y ordeno la red de tu empresa para que sea segura desde el principio y pueda crecer sin rehacerla.',
    resuelve: [
      'Muchas redes de empresa nacieron para que todo funcionara, no para que fuera seguro: los computadores, los servidores, las cámaras, las impresoras y los invitados comparten el mismo espacio y se ven entre sí. Si un equipo se compromete, el resto queda al alcance.',
      'La arquitectura de red decide qué habla con qué. He diseñado redes locales segmentadas desde cero y trabajo con arquitecturas seguras en la nube, y el principio es el mismo en los dos casos: cada cosa en su segmento, con las reglas mínimas para que el trabajo siga funcionando.',
    ],
    paraQuien: [
      'Empresas que estrenan sede o van a renovar su red y quieren hacerlo bien desde el diseño.',
      'Empresas con una red plana, donde todo está conectado con todo.',
      'Equipos que van a conectar su oficina con servicios en la nube.',
      'Empresas cuya red nadie documentó y depende de la memoria de una sola persona.',
    ],
    pasos: [
      { titulo: 'Conversación inicial', texto: 'Cuántas personas, qué equipos, qué servicios y qué planes de crecimiento hay.' },
      { titulo: 'Levantamiento', texto: 'Cómo está la red hoy: equipos, conexiones, direcciones y lo que está expuesto.' },
      { titulo: 'Diseño', texto: 'Segmentos, direccionamiento, reglas entre segmentos y conexión con la nube o con otras sedes.' },
      { titulo: 'Plan de implementación', texto: 'En qué orden se hacen los cambios para que la operación no se detenga.' },
      { titulo: 'Documentación', texto: 'Diagramas y tablas que le permiten a cualquier persona de tecnología entender y mantener la red.' },
    ],
    incluye: [
      { titulo: 'Segmentación', texto: 'Redes separadas para usuarios, servidores, invitados y dispositivos como cámaras o impresoras.' },
      { titulo: 'Reglas entre segmentos', texto: 'Solo pasa el tráfico que el trabajo necesita; lo demás queda cerrado.' },
      { titulo: 'Arquitectura en la nube', texto: 'Redes y accesos seguros para lo que corre fuera de la oficina.' },
      { titulo: 'Acceso remoto', texto: 'Cómo entra el equipo desde fuera sin abrir la red a internet.' },
      { titulo: 'Documentación', texto: 'El diseño por escrito: diagramas, direccionamiento y reglas.' },
    ],
    aFondo: [
      {
        titulo: 'Cómo decido qué va en cada segmento',
        parrafos: [
          'La pregunta que ordena todo es quién necesita hablar con quién. Agrupo por función y por nivel de confianza, no por piso ni por área. Una red de oficina suele terminar con estos grupos:',
        ],
        lista: [
          'Usuarios: los equipos de trabajo, que salen a internet y usan los servicios internos.',
          'Servidores y datos: solo reciben conexiones de quien los necesita.',
          'Administración: desde donde se gestionan los equipos de red y los servidores, con acceso restringido.',
          'Dispositivos: cámaras, impresoras, telefonía y sensores, que casi nunca se actualizan.',
          'Invitados: solo internet, sin ver nada de la empresa.',
        ],
      },
      {
        titulo: 'Lo que cambia para tu equipo',
        parrafos: [
          'Bien hecha, la segmentación casi no se nota. Las personas siguen imprimiendo, abriendo sus aplicaciones y entrando al wifi. Lo que cambia es que un equipo comprometido ya no ve toda la red.',
          'Por eso el plan de implementación va por fases y en horarios acordados: se mueve un grupo, se comprueba que todo funcione y solo entonces sigue el siguiente. Antes de cerrar una regla observo el tráfico real. Siempre aparece algo que nadie tenía en el mapa: una impresora que envía correos, un sistema viejo que depende de otro.',
        ],
      },
      {
        titulo: 'Los errores más comunes',
        parrafos: [
          'Son los que vuelven inútil una segmentación que en el papel se veía bien:',
        ],
        lista: [
          'Crear las VLAN y dejar que todas se hablen entre sí. Es una red plana con más pasos.',
          'Dejar la administración de los equipos de red al alcance de la red de usuarios.',
          'Usar la misma clave del wifi para empleados e invitados.',
          'Publicar el escritorio remoto directamente a internet.',
          'No documentar. Una red que solo entiende quien la armó es un riesgo por sí misma.',
        ],
      },
      {
        titulo: 'Qué necesito para empezar',
        parrafos: [
          'Para el levantamiento no hace falta tener nada perfecto. Sirve lo que haya:',
        ],
        lista: [
          'El diagrama actual, aunque esté desactualizado.',
          'La lista de equipos de red, con marca y modelo.',
          'Qué sistemas son críticos y quién los usa.',
          'Cómo se conecta hoy el equipo desde fuera de la oficina.',
          'Qué proveedores entran a la red y para qué.',
          'Si no existe nada de eso, el levantamiento lo construye. Es el caso más común.',
        ],
      },
    ],
    preguntas: [
      { pregunta: '¿Qué es una VLAN?', respuesta: 'Es una red virtual dentro de la misma red física. Permite separar grupos de equipos, por ejemplo usuarios, servidores e invitados, sin tender cableado aparte para cada uno.' },
      { pregunta: '¿Qué es una red plana y por qué es un riesgo?', respuesta: 'Es una red donde todos los equipos están en el mismo segmento y se ven entre sí. El riesgo es que, si alguien compromete un equipo, puede moverse hacia los demás sin encontrar barreras.' },
      { pregunta: '¿Tengo que cambiar todos mis equipos?', respuesta: 'No necesariamente. Depende de si los equipos de red que tienes se pueden administrar y permiten segmentar. Eso se revisa en el levantamiento, antes de proponer cualquier compra.' },
      { pregunta: '¿Sirve si casi todo lo tengo en la nube?', respuesta: 'Sí. En la nube también hay redes, segmentos y reglas, y además hay que decidir cómo se conecta la oficina con esos servicios.' },
      { pregunta: '¿Qué queda documentado al final?', respuesta: 'El diseño completo: diagrama de la red, tabla de direccionamiento, segmentos y reglas entre ellos, para que la red no dependa de la memoria de nadie.' },
      { pregunta: '¿La segmentación vuelve más lenta la red?', respuesta: 'No de forma apreciable, si los equipos tienen la capacidad adecuada. El tráfico entre segmentos pasa por un equipo que aplica las reglas, y por eso en el diseño reviso que soporte el volumen de la empresa.' },
    ],
    primera: [
      'Me escribes por WhatsApp y me cuentas cómo es la oficina o la operación: cuántas personas, qué equipos y qué quieres lograr.',
      'Si ya existe un diagrama o un inventario, aunque esté incompleto, ayuda tenerlo a la mano.',
    ],
    whatsapp: '¡Hola, Tomás! Vi tu página web y me interesa el servicio de arquitectura de redes. ¿Podemos hablar?',
  },
  {
    id: 'desarrollo',
    slug: 'desarrollo-software-a-la-medida',
    palabra: 'CÓDIGO',
    nombre: 'Desarrollo de software a la medida',
    metaTitle: 'Desarrollo de software a la medida en Bogotá | Tomás Rodríguez',
    metaDescription:
      'Construyo aplicaciones web, servicios y automatizaciones a la medida con Python, FastAPI y React, con la seguridad pensada desde el diseño. Desde Bogotá.',
    resumen: 'Construyo aplicaciones, servicios y automatizaciones a la medida, con la seguridad pensada desde el diseño.',
    resuelve: [
      'Hay tareas que tu equipo repite a mano todas las semanas, sistemas que no se hablan entre sí y hojas de cálculo que ya no dan abasto. El software a la medida resuelve ese punto exacto, sin obligarte a cambiar cómo trabaja la empresa.',
      'Trabajo con Python y FastAPI para los servicios y con React para lo que ve el usuario. Vengo de la ciberseguridad, así que la autenticación, los permisos y el manejo de datos se diseñan desde el primer día y no se dejan para el final.',
    ],
    paraQuien: [
      'Empresas con un proceso manual que se repite y consume horas del equipo.',
      'Negocios que necesitan conectar dos sistemas que hoy no se hablan.',
      'Quien tiene una idea de aplicación web y necesita llevarla a algo que funcione.',
      'Equipos que quieren incorporar inteligencia artificial a un proceso concreto.',
    ],
    pasos: [
      { titulo: 'Conversación inicial', texto: 'Qué problema hay que resolver, quién lo va a usar y cómo se hace hoy.' },
      { titulo: 'Alcance', texto: 'Qué entra en la primera versión y qué queda para después, por escrito.' },
      { titulo: 'Diseño', texto: 'Datos, pantallas, permisos e integraciones, antes de escribir código.' },
      { titulo: 'Construcción por entregas', texto: 'Avances que se pueden probar, para corregir el rumbo a tiempo.' },
      { titulo: 'Entrega y documentación', texto: 'El sistema funcionando, con las instrucciones para operarlo y mantenerlo.' },
    ],
    incluye: [
      { titulo: 'Servicios y API', texto: 'La lógica del sistema y la forma en que otros sistemas se conectan con él, en Python y FastAPI.' },
      { titulo: 'Aplicaciones web', texto: 'Interfaces en React que funcionan en computador y en celular.' },
      { titulo: 'Automatizaciones', texto: 'Tareas repetitivas que pasan a correr solas, con registro de lo que hicieron.' },
      { titulo: 'Integraciones', texto: 'Conexión entre los sistemas que ya usa la empresa.' },
      { titulo: 'Seguridad desde el diseño', texto: 'Autenticación, permisos y manejo de datos resueltos desde el principio.' },
    ],
    aFondo: [
      {
        titulo: 'Cómo se define la primera entrega',
        parrafos: [
          'La primera entrega no es el sistema completo. Es la parte más pequeña que ya le quita trabajo a alguien. La defino contigo a partir de una tarea real: quién la hace hoy, con qué datos, cuánto tarda y dónde se equivoca.',
          'Esa parte se usa con datos reales, y con lo aprendido se decide lo siguiente. Trabajar así tiene una ventaja: los cambios de opinión llegan cuando todavía son baratos. Y siempre los hay, porque nadie sabe del todo lo que necesita hasta que lo usa.',
        ],
      },
      {
        titulo: 'Qué significa seguridad desde el diseño',
        parrafos: [
          'No es una revisión al final. Son decisiones que se toman antes de escribir la primera pantalla:',
        ],
        lista: [
          'Autenticación: cómo se demuestra quién es cada usuario, con verificación en dos pasos donde importa.',
          'Permisos: cada rol ve y hace lo mínimo que necesita.',
          'Datos: qué se guarda, qué se cifra y qué no debería guardarse.',
          'Entradas: todo lo que llega de fuera se valida antes de usarse.',
          'Secretos: las claves y los tokens van fuera del código.',
          'Registro: queda rastro de quién hizo qué, para poder investigar.',
        ],
      },
      {
        titulo: 'Qué recibes al final',
        parrafos: [
          'Un sistema que solo puede mantener quien lo escribió es una dependencia. Por eso la entrega incluye:',
        ],
        lista: [
          'El código, en el repositorio que acordemos.',
          'Documentación para usarlo y para mantenerlo.',
          'Instrucciones de despliegue y de copia de seguridad.',
          'La lista de lo que quedó pendiente y de lo que conviene hacer después.',
        ],
      },
      {
        titulo: 'Cuándo no conviene construir',
        parrafos: [
          'No todo problema necesita un desarrollo. Te lo digo en la primera conversación si veo alguno de estos casos:',
        ],
        lista: [
          'Ya existe una herramienta que lo resuelve bien y a tu equipo le sirve adaptarse a ella.',
          'El proceso todavía cambia cada semana. Primero hay que estabilizarlo.',
          'Nadie del negocio puede dedicar tiempo a definir y a probar.',
          'El problema es de datos desordenados, y un sistema nuevo solo los movería de sitio.',
          'En esos casos suele ser mejor ordenar el proceso, o empezar con una automatización pequeña sobre lo que ya usas.',
        ],
      },
      {
        titulo: 'Cómo se ve el avance',
        parrafos: [
          'Cada entrega termina con una demostración sobre el sistema funcionando, no sobre diapositivas, y con la lista de lo que sigue. Así sabes en todo momento qué está hecho, qué falta y qué cambió de prioridad.',
        ],
      },
    ],
    preguntas: [
      { pregunta: '¿Cuándo conviene software a la medida y cuándo una herramienta ya hecha?', respuesta: 'Si una herramienta que ya existe resuelve bien el problema, suele ser mejor usarla. El software a la medida conviene cuando el proceso es propio de la empresa, cuando hay que conectar varios sistemas o cuando la herramienta obliga a trabajar de una forma que no sirve.' },
      { pregunta: '¿Qué es una API?', respuesta: 'Es la forma en que un sistema le ofrece sus datos y funciones a otros sistemas. Gracias a ella dos programas pueden intercambiar información sin que una persona la copie a mano.' },
      { pregunta: '¿Qué es el backend?', respuesta: 'Es la parte del sistema que no se ve: donde viven los datos, las reglas del negocio y la seguridad. Lo que el usuario ve y toca es el frontend.' },
      { pregunta: '¿Cómo se cuida la seguridad en el desarrollo?', respuesta: 'Definiendo desde el diseño quién puede hacer qué, validando todo lo que entra, protegiendo los datos sensibles y dejando registro de las acciones importantes.' },
      { pregunta: '¿Se puede incluir inteligencia artificial?', respuesta: 'Sí, cuando hay un uso concreto: clasificar, resumir, buscar en documentos o responder preguntas sobre información propia. Primero se define para qué, y después con qué.' },
      { pregunta: '¿Quién mantiene el sistema después de la entrega?', respuesta: 'Eso se define en el alcance, antes de empezar. Entrego el código y la documentación para que tu equipo, u otra persona, pueda mantenerlo. Lo que no debe pasar es que quede sin responsable.' },
    ],
    primera: [
      'Me escribes por WhatsApp y me cuentas qué quieres resolver y cómo lo hacen hoy. Un ejemplo real del proceso ayuda más que una lista de funciones.',
      'De ahí sale una primera idea del alcance y de por dónde empezar.',
    ],
    whatsapp: '¡Hola, Tomás! Vi tu página web y me interesa el servicio de desarrollo de software. ¿Podemos hablar?',
  },
];
