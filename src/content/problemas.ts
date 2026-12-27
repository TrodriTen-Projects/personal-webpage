/**
 * Páginas por problema, en español (la versión en inglés está en
 * problemas.en.ts, con el mismo `id`): dichas como las dice la gente, y
 * cada una lleva al servicio que lo resuelve. Mismo método del sitio de
 * referencia («¿Diente roto?» lleva al tratamiento).
 *
 * REVISAR (lo aprueba Tomás): todo el texto.
 */
import type { Pregunta, ServicioId } from './servicios';

/** Lo mismo en los dos idiomas: une cada problema con su traducción. */
export type ProblemaId = 'auditoria' | 'cliente' | 'exposicion' | 'red' | 'tareas' | 'incidente' | 'cuestionario' | 'remoto' | 'heredado' | 'copias';

export interface Problema {
  id: ProblemaId;
  slug: string;
  nombre: string;
  titulo: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  senales: string[];
  queHacer: string[];
  servicios: { id: ServicioId; texto: string }[];
  preguntas: Pregunta[];
}

export const PROBLEMAS: Problema[] = [
  {
    id: 'auditoria',
    slug: 'me-van-a-auditar',
    nombre: 'Me van a auditar',
    titulo: '¿Te van a auditar y no sabes por dónde empezar?',
    metaTitle: '¿Te van a auditar en seguridad de la información? | Tomás Rodríguez',
    metaDescription: 'Qué revisa una auditoría de seguridad de la información, qué te van a pedir y cómo prepararte con tiempo. Con Tomás Rodríguez, en Bogotá.',
    intro: 'Una auditoría de seguridad de la información no es un examen sorpresa. El auditor compara lo que un marco exige con lo que tu empresa hace y, sobre todo, con lo que puede demostrar.',
    senales: [
      'Ya hay fecha de auditoría y nadie sabe qué documentos van a pedir.',
      'Los controles existen, pero no están escritos en ninguna parte.',
      'Las evidencias están repartidas entre correos, carpetas y la memoria de alguien.',
      'No está claro quién responde por cada tema cuando el auditor pregunte.',
    ],
    queHacer: [
      'Lo primero es saber contra qué te van a medir: ISO 27001, SOC 2, un marco de NIST o un cuestionario propio del cliente. Cada uno pide cosas distintas.',
      'Después viene el análisis de brechas: revisar control por control qué se cumple, qué se cumple pero no se puede demostrar y qué falta. Con esa lista se decide qué se cierra antes de la fecha y qué se presenta como plan.',
      'Un auditor recibe mejor un hallazgo reconocido y con plan de cierre que una respuesta improvisada.',
    ],
    servicios: [{ id: 'grc', texto: 'Análisis de brechas, políticas, evidencias y repaso antes de la auditoría.' }],
    preguntas: [
      { pregunta: '¿Qué pasa si la auditoría encuentra fallas?', respuesta: 'Quedan registradas como hallazgos, normalmente con un plazo para corregirlas. Lo que cuenta es su gravedad y que exista un plan creíble para cerrarlas.' },
      { pregunta: '¿Sirve prepararse si falta poco tiempo?', respuesta: 'Sí. Con poco tiempo el trabajo se concentra en lo más grave y en ordenar las evidencias de lo que ya se cumple.' },
    ],
  },
  {
    id: 'cliente',
    slug: 'cliente-pide-iso-27001-o-soc-2',
    nombre: 'Un cliente me pide ISO 27001 o SOC 2',
    titulo: '¿Un cliente te pide ISO 27001 o SOC 2 para firmar?',
    metaTitle: '¿Un cliente te exige ISO 27001 o SOC 2? Qué hacer | Tomás Rodríguez',
    metaDescription: 'Qué significa que un cliente exija ISO 27001 o un informe SOC 2, en qué se diferencian y cuál es el camino para cumplirlo. Con Tomás Rodríguez, en Bogotá.',
    intro: 'Muchas empresas piden a sus proveedores una prueba de que cuidan la información. Suele llegar como una cláusula del contrato o como un cuestionario de seguridad, y casi siempre nombra ISO 27001 o SOC 2.',
    senales: [
      'El área de compras o de seguridad del cliente envió un cuestionario largo.',
      'El contrato trae una cláusula que exige una certificación o un informe.',
      'Perdiste o estás por perder una oportunidad por no tener cómo demostrar tu seguridad.',
    ],
    queHacer: [
      'Antes de correr por una certificación, vale la pena leer qué pide exactamente el cliente. A veces acepta un plan con fechas, o un cuestionario bien respondido, mientras llega el certificado.',
      'ISO 27001 y SOC 2 no son lo mismo: la primera es una norma que se certifica; el segundo es un informe de una firma de auditoría. Cuál conviene depende de quién te lo pide y en qué mercado vendes.',
      'En los dos casos el camino empieza igual: definir el alcance, medir las brechas y cerrar lo que falta.',
    ],
    servicios: [{ id: 'grc', texto: 'Te digo qué te están pidiendo de verdad y preparo a la empresa para cumplirlo.' }],
    preguntas: [
      { pregunta: '¿Puedo responder el cuestionario sin estar certificado?', respuesta: 'Sí. Un cuestionario se responde con lo que la empresa hace hoy. Lo importante es responder con la verdad y tener cómo sustentar cada respuesta.' },
      { pregunta: '¿Quién entrega el certificado o el informe?', respuesta: 'El certificado ISO 27001 lo entrega un organismo de certificación acreditado. El informe SOC 2 lo emite una firma de auditoría independiente.' },
    ],
  },
  {
    id: 'exposicion',
    slug: 'no-se-que-tan-expuesta-esta-mi-empresa',
    nombre: 'No sé qué tan expuesta está mi empresa',
    titulo: '¿No sabes qué tan expuesta está tu empresa?',
    metaTitle: '¿Qué tan expuesta está tu empresa a un ataque? | Tomás Rodríguez',
    metaDescription: 'Señales de que tu empresa está expuesta y por dónde empezar a revisarla: inventario, accesos, actualizaciones y copias. Con Tomás Rodríguez, en Bogotá.',
    intro: 'No saber es la situación más común, y también la más fácil de arreglar. La exposición de una empresa no se adivina: se mide con un inventario y una revisión ordenada.',
    senales: [
      'Nadie tiene una lista completa de equipos, cuentas y servicios.',
      'Hay accesos de personas que ya no trabajan en la empresa.',
      'Las contraseñas se comparten o se repiten entre servicios.',
      'Las copias de seguridad existen, pero nunca se ha probado restaurarlas.',
    ],
    queHacer: [
      'Empieza por el inventario: qué equipos, qué cuentas y qué servicios hay, y cuáles se pueden alcanzar desde internet. No se puede proteger lo que no se sabe que existe.',
      'Con el inventario se hace el análisis de vulnerabilidades y se ordena por riesgo: qué pasaría si eso falla y qué tan fácil es que falle.',
      'Lo urgente suele ser poco y sencillo de cerrar: accesos, actualizaciones, autenticación de dos pasos y copias probadas.',
    ],
    servicios: [{ id: 'defensiva', texto: 'Inventario, análisis de vulnerabilidades, endurecimiento y plan de respuesta.' }],
    preguntas: [
      { pregunta: '¿A una empresa pequeña también la atacan?', respuesta: 'Sí. Muchos ataques son automáticos y no eligen a la víctima por su tamaño, sino por lo que encuentran abierto.' },
      { pregunta: '¿Por dónde empiezo si no tengo equipo de tecnología?', respuesta: 'Por lo básico: una lista de cuentas y accesos, autenticación de dos pasos en el correo y copias de seguridad probadas.' },
    ],
  },
  {
    id: 'red',
    slug: 'toda-la-empresa-en-la-misma-red',
    nombre: 'Toda la empresa está en la misma red',
    titulo: '¿Toda tu empresa está conectada a la misma red?',
    metaTitle: 'Red plana: el riesgo de tener todo en la misma red | Tomás Rodríguez',
    metaDescription: 'Por qué es un riesgo que computadores, servidores, cámaras e invitados compartan la misma red y cómo se separa. Con Tomás Rodríguez, en Bogotá.',
    intro: 'Si los computadores, el servidor, las cámaras, las impresoras y el wifi de invitados están en la misma red, cualquier equipo puede ver a todos los demás. Eso se conoce como red plana.',
    senales: [
      'Los invitados se conectan al mismo wifi que usa el equipo.',
      'Desde cualquier computador se alcanza el servidor o las cámaras.',
      'Nadie tiene un diagrama de la red.',
      'La red se cae o se pone lenta y no se sabe por qué.',
    ],
    queHacer: [
      'La solución es segmentar: separar la red en zonas, por ejemplo usuarios, servidores, invitados y dispositivos, y dejar pasar entre ellas solo lo que el trabajo necesita.',
      'No siempre hay que comprar equipos nuevos. Primero se revisa lo que ya tienes y qué permite hacer.',
      'El diseño debe quedar escrito, para que la red no dependa de la persona que la montó.',
    ],
    servicios: [{ id: 'redes', texto: 'Levantamiento, diseño de segmentos, reglas y documentación.' }],
    preguntas: [
      { pregunta: '¿Segmentar la red la hace más lenta?', respuesta: 'No tiene por qué. Bien diseñada, la segmentación reduce el tráfico innecesario entre equipos.' },
      { pregunta: '¿Los invitados deben tener una red aparte?', respuesta: 'Sí. Una red de invitados separada les da internet sin acceso a los equipos de la empresa.' },
    ],
  },
  {
    id: 'tareas',
    slug: 'tareas-manuales-que-se-repiten',
    nombre: 'Mi equipo repite la misma tarea a mano',
    titulo: '¿Tu equipo repite a mano la misma tarea todas las semanas?',
    metaTitle: '¿Tareas manuales que se repiten? Cómo automatizarlas | Tomás Rodríguez',
    metaDescription: 'Cómo saber si una tarea repetitiva se puede automatizar y qué se necesita para hacerlo bien. Con Tomás Rodríguez, en Bogotá.',
    intro: 'Copiar datos de un sistema a otro, armar el mismo informe o revisar a mano lo que una máquina podría revisar. Cuando una tarea se repite igual cada semana, casi siempre se puede automatizar.',
    senales: [
      'Alguien pasa horas copiando y pegando entre sistemas u hojas de cálculo.',
      'El mismo informe se arma a mano cada semana o cada mes.',
      'Los errores aparecen cuando la persona que sabe hacerlo no está.',
      'Dos sistemas guardan la misma información y nunca coinciden.',
    ],
    queHacer: [
      'Escribe el proceso paso a paso, tal como se hace hoy. Si se puede escribir, se puede automatizar; si cada vez se decide distinto, primero hay que ordenar el proceso.',
      'Después se mira de dónde salen los datos y a dónde van. Muchas automatizaciones son solo conectar dos sistemas que ya existen.',
      'Una buena automatización deja registro de lo que hizo y avisa cuando algo falla.',
    ],
    servicios: [{ id: 'desarrollo', texto: 'Automatizaciones, integraciones y aplicaciones a la medida.' }],
    preguntas: [
      { pregunta: '¿Automatizar significa reemplazar a las personas?', respuesta: 'No. Significa quitarles la parte mecánica para que se dediquen a lo que requiere criterio.' },
      { pregunta: '¿Y si el proceso cambia después?', respuesta: 'Por eso se documenta. Una automatización bien hecha se puede ajustar cuando el proceso cambie.' },
    ],
  },
  {
    id: 'incidente',
    slug: 'tuvimos-un-incidente-de-seguridad',
    nombre: 'Tuvimos un incidente',
    titulo: '¿Tuvieron un incidente de seguridad y no saben qué hacer?',
    metaTitle: '¿Tuviste un incidente de seguridad? Qué hacer primero | Tomás Rodríguez',
    metaDescription: 'Qué hacer en las primeras horas después de un incidente de seguridad: contener, conservar la evidencia, avisar a quien corresponde y evitar que se repita.',
    intro: 'En un incidente, las primeras horas pesan más que las siguientes semanas. Lo que se apaga, se borra o se reinstala con afán es justo lo que después hace falta para entender qué pasó.',
    senales: [
      'Hay cuentas con actividad que nadie reconoce.',
      'Aparecieron archivos cifrados o una nota pidiendo un pago.',
      'Un cliente o un proveedor avisa que recibió correos extraños a nombre de la empresa.',
      'Nadie tiene claro quién decide ni a quién hay que avisar.',
    ],
    queHacer: [
      'Primero se contiene: aislar de la red los equipos afectados sin apagarlos, cambiar las credenciales comprometidas desde un equipo limpio y cortar los accesos que no se reconozcan.',
      'Después se conserva la evidencia: registros, correos, capturas y la hora de cada hallazgo. Con eso se reconstruye por dónde entraron y hasta dónde llegaron.',
      'Y se avisa a quien corresponde. Si hay datos personales o de clientes involucrados puede haber obligaciones de reporte, así que conviene revisarlo pronto con quien lleve lo legal.',
    ],
    servicios: [{ id: 'defensiva', texto: 'Contención, revisión de lo que quedó expuesto y un plan de respuesta para la próxima vez.' }],
    preguntas: [
      { pregunta: '¿Conviene pagar un rescate?', respuesta: 'No hay garantía de recuperar la información ni de que no la publiquen, y pagar puede traer otros problemas. Antes de decidir conviene saber qué copias hay y qué se puede restaurar.' },
      { pregunta: '¿Tengo que apagar los equipos afectados?', respuesta: 'En general es mejor desconectarlos de la red y dejarlos encendidos. Al apagarlos se pierde información que sirve para investigar.' },
    ],
  },
  {
    id: 'cuestionario',
    slug: 'cuestionario-de-seguridad-de-un-cliente',
    nombre: 'Me llegó un cuestionario de seguridad',
    titulo: '¿Un cliente te envió un cuestionario de seguridad?',
    metaTitle: '¿Te llegó un cuestionario de seguridad de un cliente? | Tomás Rodríguez',
    metaDescription: 'Cómo responder el cuestionario de seguridad de un cliente sin prometer lo que no existe: qué preguntan, qué evidencia piden y cómo ordenar las respuestas.',
    intro: 'Cada vez más empresas piden a sus proveedores llenar un cuestionario de seguridad antes de firmar. Son decenas o cientos de preguntas, y lo que respondas queda como una declaración de la empresa.',
    senales: [
      'El cuestionario pregunta por políticas que no están escritas.',
      'Varias personas responden cosas distintas a la misma pregunta.',
      'Hay preguntas que nadie entiende del todo.',
      'El contrato depende de entregarlo en pocos días.',
    ],
    queHacer: [
      'Lo primero es leerlo completo y agrupar las preguntas por tema: accesos, copias, incidentes, proveedores, desarrollo. Casi todos los cuestionarios preguntan lo mismo con otras palabras.',
      'Después se responde con la verdad y con evidencia. Donde algo no existe, vale más decir que está en plan, con una fecha, que afirmar algo que una revisión posterior va a desmentir.',
      'Y se guarda todo. Las respuestas y sus soportes sirven para el siguiente cliente, y son la base de un sistema de gestión si después te piden una certificación.',
    ],
    servicios: [{ id: 'grc', texto: 'Ordenar las respuestas, redactar lo que falta y dejar las evidencias listas para el siguiente cuestionario.' }],
    preguntas: [
      { pregunta: '¿Qué pasa si respondo que no a muchas preguntas?', respuesta: 'Depende del cliente. Muchos aceptan un plan de cierre con fechas. Lo que no suelen aceptar es descubrir después que una respuesta no era cierta.' },
      { pregunta: '¿Un certificado me ahorra el cuestionario?', respuesta: 'A veces. Un certificado ISO 27001 o un informe SOC 2 responden buena parte de las preguntas, pero muchos clientes igual piden su propio formulario.' },
    ],
  },
  {
    id: 'remoto',
    slug: 'acceso-remoto-inseguro',
    nombre: 'El acceso remoto no es seguro',
    titulo: '¿Tu equipo entra a la empresa desde fuera y no sabes si es seguro?',
    metaTitle: '¿El acceso remoto a tu empresa es seguro? | Tomás Rodríguez',
    metaDescription: 'Riesgos del escritorio remoto y de las VPN mal configuradas, y cómo dar acceso desde fuera de la oficina sin dejar la red abierta a internet.',
    intro: 'El trabajo remoto se resolvió con prisa en muchas empresas: un escritorio remoto publicado, una VPN con una sola clave o un programa de control remoto instalado en cada equipo. Funciona, y también es una de las puertas que más se usan para entrar sin permiso.',
    senales: [
      'El escritorio remoto de un servidor se abre directamente desde internet.',
      'Todos entran con el mismo usuario o la misma clave de VPN.',
      'Los accesos de personas que ya no trabajan en la empresa siguen activos.',
      'Quien se conecta desde fuera ve toda la red, no solo lo que necesita.',
    ],
    queHacer: [
      'Lo urgente es dejar de publicar servicios internos directamente a internet y exigir verificación en dos pasos en todo acceso desde fuera.',
      'Después se ordena quién entra a qué: cada persona con su usuario, con permisos solo sobre lo que usa, y con un procedimiento para retirar el acceso el día que se va.',
      'Y se revisa la red por dentro. Si quien entra por la VPN alcanza todo, un equipo personal infectado pone en riesgo a la empresa completa. Segmentar limita ese daño.',
    ],
    servicios: [{ id: 'redes', texto: 'Diseño del acceso remoto y de la segmentación, para que cada persona llegue solo a lo que necesita.' }],
    preguntas: [
      { pregunta: '¿Una VPN es suficiente?', respuesta: 'Es un buen comienzo si cada persona tiene su usuario y hay verificación en dos pasos. No lo es si todos comparten una clave o si, una vez dentro, se ve toda la red.' },
      { pregunta: '¿Qué pasa con los equipos personales?', respuesta: 'Son un riesgo que hay que decidir cómo manejar: qué pueden hacer, a qué llegan y qué requisitos mínimos deben cumplir.' },
    ],
  },
  {
    id: 'heredado',
    slug: 'sistema-que-nadie-se-atreve-a-tocar',
    nombre: 'Un sistema que nadie se atreve a tocar',
    titulo: '¿Tienes un sistema que nadie se atreve a tocar?',
    metaTitle: '¿Un sistema que nadie se atreve a tocar? Qué hacer | Tomás Rodríguez',
    metaDescription: 'Qué hacer con un sistema antiguo del que depende la operación y que nadie entiende: documentarlo, cubrirlo con pruebas y modernizarlo por partes.',
    intro: 'Casi toda empresa tiene uno: un sistema que funciona, del que depende la operación y que nadie quiere modificar porque quien lo hizo ya no está. Cada cambio pequeño es una apuesta.',
    senales: [
      'Solo una persona, o ninguna, sabe cómo está hecho.',
      'No hay documentación ni pruebas automáticas.',
      'Corre sobre una versión que ya no recibe actualizaciones de seguridad.',
      'Cualquier cambio tarda semanas por miedo a romper otra cosa.',
    ],
    queHacer: [
      'Lo primero no es reescribirlo. Es entenderlo: qué hace, con qué se conecta, dónde están los datos y cómo se despliega. Eso se documenta mientras se lee el código.',
      'Después se le pone una red de seguridad: copias que se puedan restaurar y pruebas sobre lo que el negocio no puede perder. Con eso, cambiar deja de ser una apuesta.',
      'Y se moderniza por partes. Se reemplaza un módulo, se comprueba en uso y se sigue con el siguiente, sin detener la operación ni apostar todo a una reescritura.',
    ],
    servicios: [{ id: 'desarrollo', texto: 'Revisión del sistema, documentación, pruebas y modernización por partes.' }, { id: 'defensiva', texto: 'Revisión de lo que ese sistema deja expuesto mientras se actualiza.' }],
    preguntas: [
      { pregunta: '¿No es mejor hacerlo de nuevo?', respuesta: 'A veces. Pero reescribir sin entender el sistema actual repite sus problemas y pierde reglas de negocio que nadie recordaba. Primero se entiende y después se decide.' },
      { pregunta: '¿Es un riesgo de seguridad?', respuesta: 'Sí, cuando corre sobre versiones sin soporte. Mientras se moderniza se puede aislar en la red y limitar quién llega a él.' },
    ],
  },
  {
    id: 'copias',
    slug: 'copias-de-seguridad-sin-probar',
    nombre: 'Las copias nunca se han probado',
    titulo: '¿Tienes copias de seguridad, pero nunca las has restaurado?',
    metaTitle: '¿Tus copias de seguridad funcionan? Cómo saberlo | Tomás Rodríguez',
    metaDescription: 'Por qué una copia de seguridad que nunca se ha restaurado no cuenta, qué debe cubrir un respaldo y cómo probarlo antes de necesitarlo.',
    intro: 'Tener copias da tranquilidad hasta el día en que hay que usarlas. Ahí se descubre que la copia estaba incompleta, que llevaba meses fallando o que restaurarla toma días que la empresa no tiene.',
    senales: [
      'Nadie recuerda la última vez que se restauró una copia completa.',
      'Las copias están en el mismo servidor o en la misma red que los datos originales.',
      'No hay una lista de qué se respalda y qué no.',
      'El programa de copias envía alertas que nadie lee.',
    ],
    queHacer: [
      'Lo primero es saber qué se respalda: sistemas, bases de datos, archivos compartidos, correo y configuraciones. Lo que no está en esa lista no existe el día del problema.',
      'Después se saca una copia fuera del alcance de un atacante: aislada de la red o en un servicio que no permita borrarla ni modificarla. Un ataque de secuestro de datos busca las copias primero.',
      'Y se prueba. Restaurar un sistema completo en un entorno aparte, medir cuánto tarda y anotarlo. Esa prueba se repite con una frecuencia fija.',
    ],
    servicios: [{ id: 'defensiva', texto: 'Revisión de las copias, prueba de restauración y plan de recuperación.' }],
    preguntas: [
      { pregunta: '¿Sirve con tener los archivos en la nube?', respuesta: 'Sincronizar no es respaldar. Si un archivo se borra o se cifra, el cambio se sincroniza también. Hace falta una copia con historial y fuera del alcance del equipo afectado.' },
      { pregunta: '¿Cada cuánto hay que probar una restauración?', respuesta: 'Depende de cuánto cambien los datos y de cuánta información puede perder la empresa. Lo importante es que la prueba tenga fecha y responsable.' },
    ],
  },
];
