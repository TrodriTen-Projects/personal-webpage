/**
 * The service pages in English. Same template and same facts as servicios.ts:
 * this is a translation, not a different offer. Slugs are English keywords.
 *
 * REVISAR (lo aprueba Tomás): todo el texto. No hay precios, plazos ni
 * resultados prometidos, igual que en español.
 */
import type { ServicioDetalle } from './servicios';

export const SERVICIOS_EN: ServicioDetalle[] = [
  {
    id: 'grc',
    slug: 'iso-27001-nist-soc-2-audit-readiness',
    palabra: 'AUDIT',
    nombre: 'Audit and compliance: ISO 27001, NIST and SOC 2',
    metaTitle: 'ISO 27001, NIST & SOC 2 audit readiness in Bogotá | Tomás Rodríguez',
    metaDescription:
      'I get your company ready for an information security audit: gap analysis, policies, evidence and a remediation plan against ISO 27001, NIST and SOC 2. Based in Bogotá.',
    resumen: 'I get your company ready for an information security audit and organize what you already do against the framework you are being asked for.',
    resuelve: [
      'When a client, an investor or a regulator asks for evidence of how you protect information, technology is rarely what is missing: order is. There are controls that exist but nobody wrote down, owners that were never assigned and evidence scattered across emails.',
      'This service turns that into a system that can be audited. I work with the frameworks that are requested most often: ISO/IEC 27001, the NIST Cybersecurity Framework, NIST SP 800-171 and the SOC 2 criteria. I have carried out compliance assessments against GDPR, HIPAA, SOC 2, ISO 27001 and NIST.',
      'One thing worth making clear from the start: I do not issue certificates. ISO 27001 certification is granted by an accredited body, and a SOC 2 report is signed by an independent audit firm. My job is to get you to that day with everything in place.',
    ],
    paraQuien: [
      'Companies whose client requires ISO 27001 or a SOC 2 report to close a contract.',
      'Teams heading into their first audit who do not know what they will be asked for.',
      'Companies that already have controls, but no written policies or evidence.',
      'Anyone who needs to turn a framework like NIST or ISO into concrete tasks for their technology team.',
    ],
    pasos: [
      { titulo: 'First conversation', texto: 'Which framework you are being asked for, who is asking and by when. That sets the scope: which systems and which processes are in.' },
      { titulo: 'Gap analysis', texto: 'I compare, control by control, what the framework requires with what your company does and can prove.' },
      { titulo: 'Remediation plan', texto: 'What is missing goes into a list prioritized by risk and effort, with an owner for each item.' },
      { titulo: 'Policies and evidence', texto: 'I write or adjust the missing policies and procedures and leave the evidence organized by control.' },
      { titulo: 'Review before the audit', texto: 'We walk through what the auditor is going to ask, so nobody on the team has to improvise.' },
    ],
    incluye: [
      { titulo: 'Gap analysis', texto: 'Where you really stand against ISO 27001, NIST CSF, NIST SP 800-171 or SOC 2, control by control.' },
      { titulo: 'Policies and procedures', texto: 'Documents written for your operation, not templates nobody will follow.' },
      { titulo: 'IT risk management', texto: 'Identifying the risks, assessing them and deciding what gets treated first.' },
      { titulo: 'Evidence and readiness', texto: 'What is kept, where, and who answers for each control on audit day.' },
      { titulo: 'IT aligned with the business', texto: 'Controls that protect what really matters in your operation, and not the other way around.' },
    ],
    aFondo: [
      {
        titulo: 'What an auditor looks at',
        parrafos: [
          'An auditor does not assess intentions: they assess evidence. For each control they want to see three things: that it is defined in writing, that someone answers for it, and that there are records showing it was followed during the period. A control that works but leaves no trace counts as a control that does not exist.',
        ],
        lista: [
          'Scope: which systems, sites and processes are in, and why the rest was left out.',
          'Risks: how you identified them, how you rated them and what you decided to do with each.',
          'Access: onboarding, offboarding and periodic permission reviews, with a date and an owner.',
          'Changes and incidents: what happened, who approved it and what was learned.',
          'Vendors: which third parties touch your information and how you assess them.',
        ],
      },
      {
        titulo: 'The mistakes that delay an audit the most',
        parrafos: [
          'Almost all of them can be avoided if you know them from day one:',
        ],
        lista: [
          'Setting a scope that is too broad for a first audit.',
          'Copying policies from a template that does not describe how the company works.',
          'Leaving evidence for the last month. Much of it builds up over time and cannot be produced afterwards.',
          'Treating it as an IT project, when the standard asks for commitment from leadership.',
          'Confusing having a tool with having a control.',
        ],
      },
    ],
    preguntas: [
      { pregunta: 'What is the difference between ISO 27001 and SOC 2?', respuesta: 'ISO/IEC 27001 is an international standard for the information security management system, and it is certified by an accredited body. SOC 2 is a report issued by an independent audit firm on the controls of a service company, based on the AICPA criteria. The first one is certified; the second one is reported.' },
      { pregunta: 'What is a gap analysis?', respuesta: 'It means comparing what the framework requires with what the company does and can prove today. The result is a list of what is missing, ordered by priority, that works as the plan.' },
      { pregunta: 'Do you certify my company?', respuesta: 'No. The ISO 27001 certificate is granted by an accredited certification body, and the SOC 2 report is signed by an audit firm. I prepare the company for that process.' },
      { pregunta: 'What is the difference between SOC 2 Type 1 and Type 2?', respuesta: 'Type 1 assesses whether the controls are well designed at a specific date. Type 2 assesses whether those controls worked over a period.' },
      { pregunta: 'Is NIST mandatory?', respuesta: 'The NIST Cybersecurity Framework is voluntary: it is a guide for organizing security. NIST SP 800-171 is required by some contracts with United States government entities when certain sensitive information is handled.' },
      { pregunta: 'How long does it take to get ready for an audit?', respuesta: 'It depends on the scope and on how much is already documented. I do not give a timeline before the gap analysis, because that is where the real list of what is missing comes from. Keep in mind that a SOC 2 Type 2 report also needs the controls to have operated over a period.' },
    ],
    primera: [
      'You message me on WhatsApp and tell me what you are being asked for and by whom. It helps to have the client or contract requirement at hand, and an idea of which systems handle the information.',
      'That conversation shows whether I can help and where it makes sense to start.',
    ],
    whatsapp: 'Hi Tomás! I saw your website and I’m interested in the audit and compliance service (ISO 27001, NIST, SOC 2). Can we talk?',
  },
  {
    id: 'defensiva',
    slug: 'defensive-security-for-companies',
    palabra: 'DEFENSE',
    nombre: 'Defensive security for your company',
    metaTitle: 'Defensive security for companies in Bogotá | Tomás Rodríguez',
    metaDescription:
      'I review how exposed your company is, close what is most urgent and make clear what gets monitored and how to respond: vulnerability analysis, hardening and risk management. Based in Bogotá.',
    resumen: 'I review how exposed your company is, close what is most urgent and make clear what gets monitored and what to do if something happens.',
    resuelve: [
      'An incident does not need a sophisticated technique. A reused password, an unpatched machine or an access nobody closed when someone left the company is enough.',
      'Defensive security deals with exactly that: knowing what you have, what is in plain sight, how bad it would be to lose it and what needs to be closed first. It is not about buying more tools, but about using the ones you already have well and having a plan for the day something fails.',
    ],
    paraQuien: [
      'Companies that have never reviewed their security and do not know where to start.',
      'Small technology teams that handle the day to day and never get around to security.',
      'Companies that grew fast and piled up access, devices and services without an inventory.',
      'Anyone who wants to know how exposed they are before a client asks.',
    ],
    pasos: [
      { titulo: 'First conversation', texto: 'What the company does, what information it handles and what can neither go down nor leak.' },
      { titulo: 'Inventory and exposure', texto: 'Which devices, accounts and services exist, and which ones can be seen from the internet.' },
      { titulo: 'Vulnerability analysis', texto: 'Which weaknesses each thing has and which ones really matter given the risk to your operation.' },
      { titulo: 'Hardening', texto: 'Closing what is urgent: access, updates, configuration and backups.' },
      { titulo: 'Monitoring and response', texto: 'It is defined what gets monitored, who receives the alerts and which steps are followed if an incident happens.' },
    ],
    incluye: [
      { titulo: 'Vulnerability analysis', texto: 'A prioritized list of what needs fixing, explained in business language.' },
      { titulo: 'System hardening', texto: 'Secure configuration of computers, servers, accounts and cloud services.' },
      { titulo: 'Access management', texto: 'Who gets into what, with which permissions, and how an access is removed.' },
      { titulo: 'IT risk management', texto: 'Which risks are accepted, which are treated and in what order.' },
      { titulo: 'Response plan', texto: 'What to do, who to notify and what not to touch when something goes wrong.' },
    ],
    aFondo: [
      {
        titulo: 'What I check first',
        parrafos: [
          'I start where an attacker starts: with what is visible from outside and with the accounts. In almost every company the order is this:',
        ],
        lista: [
          'What is exposed to the internet: published services, remote access, admin panels and forgotten domains.',
          'Accounts: administrators, shared accounts, people who have left and where two-step verification is missing.',
          'Updates: systems and applications that are out of support or have pending patches.',
          'Backups: whether they exist, whether they are isolated and whether anyone has tested a restore.',
          'Email: protection against spoofing, and forwarding rules nobody remembers creating.',
        ],
      },
      {
        titulo: 'How I prioritize what to fix',
        parrafos: [
          'A list of two hundred findings helps nobody. I rank each finding with two questions: how easy it is to exploit and how much damage it would do. What is easy to exploit and touches information or money goes first, even if its technical score is not the highest.',
          'The result is delivered in business language: what can happen, what needs to be done, who does it and how hard it is. What will not be fixed soon is written down as an accepted risk, with the name of the person accepting it.',
        ],
      },
      {
        titulo: 'What a response plan needs',
        parrafos: [
          'The plan is written with a cool head, so nobody has to decide in the middle of the problem. It fits on two pages:',
        ],
        lista: [
          'Who decides and who executes, with phone numbers that work on a Sunday.',
          'How to isolate a machine without switching it off or wiping the evidence.',
          'Who must be notified: customers, vendors, the insurer and, if personal data is involved, the data protection authority.',
          'Where to restore from, and in what order.',
          'What gets reviewed afterwards so it does not happen again.',
        ],
      },
      {
        titulo: 'What gets watched afterwards',
        parrafos: [
          'Fixing is not enough if nobody finds out when something changes. I leave a minimum level of monitoring that a small team can sustain:',
        ],
        lista: [
          'Administrator sign-ins, and sign-ins from unusual places.',
          'New accounts and permission changes.',
          'New forwarding rules in email.',
          'Backups that fail.',
          'Machines that stop reporting or stop updating.',
        ],
      },
    ],
    preguntas: [
      { pregunta: 'What is the difference between a vulnerability analysis and a penetration test?', respuesta: 'A vulnerability analysis finds and lists the known weaknesses in your systems. A penetration test goes further: it tries to exploit them, the way an attacker would, to show how far someone could get.' },
      { pregunta: 'How do defensive and offensive security differ?', respuesta: 'Offensive security attacks in a controlled way to find flaws. Defensive security takes care of preventing, detecting and responding. They complement each other: what the offensive side finds, the defensive side fixes and monitors.' },
      { pregunta: 'Is an antivirus enough?', respuesta: 'No. An antivirus covers one part of the problem. It does not solve weak passwords, uncontrolled access, unpatched machines or backups nobody has tested.' },
      { pregunta: 'What does hardening a system mean?', respuesta: 'It means reducing what an attacker can take advantage of: turning off what is not used, applying updates, requiring strong authentication and leaving only the permissions that are needed.' },
      { pregunta: 'What do I need to have ready before we start?', respuesta: 'Someone at the company who knows the systems and can give access to review them. The inventory, if it does not exist, gets built along the way.' },
      { pregunta: 'How often should the review be repeated?', respuesta: 'Whenever something important changes: a new system, a migration, a new site or a new vendor. Without major changes, a periodic review keeps the list current, because new vulnerabilities are published every week.' },
    ],
    primera: [
      'You message me on WhatsApp and tell me what the company does and what worries you. You do not need a diagnosis: that is what the conversation is for.',
      'With that we define what gets reviewed first and what information I will need.',
    ],
    whatsapp: 'Hi Tomás! I saw your website and I’m interested in the defensive security service. Can we talk?',
  },
  {
    id: 'redes',
    slug: 'secure-network-architecture',
    palabra: 'NETWORK',
    nombre: 'Secure network architecture',
    metaTitle: 'Secure network design for companies in Bogotá | Tomás Rodríguez',
    metaDescription:
      'I design and organize your company network so it is secure and can grow: segmentation, rules between segments, cloud connectivity and clear documentation. Based in Bogotá.',
    resumen: 'I design and organize your company network so it is secure from the start and can grow without being rebuilt.',
    resuelve: [
      'Many company networks were built so that everything would work, not so that it would be secure: computers, servers, cameras, printers and guests share the same space and can see each other. If one device is compromised, the rest is within reach.',
      'Network architecture decides what talks to what. I have designed segmented on-premise networks from scratch and I work with secure cloud architectures, and the principle is the same in both cases: each thing in its own segment, with the minimum rules needed for the work to keep running.',
    ],
    paraQuien: [
      'Companies opening a new office or renewing their network that want to get it right from the design.',
      'Companies with a flat network, where everything is connected to everything.',
      'Teams that are going to connect their office to cloud services.',
      'Companies whose network nobody documented and that depends on one person’s memory.',
    ],
    pasos: [
      { titulo: 'First conversation', texto: 'How many people, which devices, which services and what growth plans there are.' },
      { titulo: 'Survey', texto: 'How the network stands today: devices, connections, addressing and what is exposed.' },
      { titulo: 'Design', texto: 'Segments, addressing, rules between segments and the connection to the cloud or to other sites.' },
      { titulo: 'Implementation plan', texto: 'The order in which changes are made so that operations do not stop.' },
      { titulo: 'Documentation', texto: 'Diagrams and tables that let any technology person understand and maintain the network.' },
    ],
    incluye: [
      { titulo: 'Segmentation', texto: 'Separate networks for users, servers, guests and devices such as cameras or printers.' },
      { titulo: 'Rules between segments', texto: 'Only the traffic the work needs gets through; everything else stays closed.' },
      { titulo: 'Cloud architecture', texto: 'Secure networks and access for what runs outside the office.' },
      { titulo: 'Remote access', texto: 'How the team gets in from outside without opening the network to the internet.' },
      { titulo: 'Documentation', texto: 'The design in writing: diagrams, addressing and rules.' },
    ],
    aFondo: [
      {
        titulo: 'How I decide what goes in each segment',
        parrafos: [
          'The question that organizes everything is who needs to talk to whom. I group by function and by level of trust, not by floor or by department. An office network usually ends up with these groups:',
        ],
        lista: [
          'Users: work computers, which reach the internet and use internal services.',
          'Servers and data: they only accept connections from those who need them.',
          'Management: where network equipment and servers are administered from, with restricted access.',
          'Devices: cameras, printers, telephony and sensors, which are almost never updated.',
          'Guests: internet only, with no view of anything in the company.',
        ],
      },
      {
        titulo: 'What changes for your team',
        parrafos: [
          'Done well, segmentation is barely noticeable. People keep printing, opening their applications and joining the Wi-Fi. What changes is that a compromised machine no longer sees the whole network.',
          'That is why the rollout plan goes in phases and at agreed times: one group is moved, everything is checked, and only then does the next one follow. Before closing a rule I watch the real traffic. Something nobody had on the map always shows up: a printer that sends email, an old system that depends on another.',
        ],
      },
      {
        titulo: 'The most common mistakes',
        parrafos: [
          'These are the ones that make a segmentation useless even when it looked right on paper:',
        ],
        lista: [
          'Creating the VLANs and letting them all talk to each other. That is a flat network with extra steps.',
          'Leaving the management of network equipment reachable from the user network.',
          'Using the same Wi-Fi password for employees and guests.',
          'Publishing remote desktop directly to the internet.',
          'Not documenting. A network only its builder understands is a risk in itself.',
        ],
      },
      {
        titulo: 'What I need to get started',
        parrafos: [
          'Nothing has to be perfect for the survey. Whatever exists helps:',
        ],
        lista: [
          'The current diagram, even if it is out of date.',
          'The list of network equipment, with make and model.',
          'Which systems are critical and who uses them.',
          'How the team connects today from outside the office.',
          'Which vendors get into the network, and what for.',
          'If none of that exists, the survey builds it. That is the most common case.',
        ],
      },
    ],
    preguntas: [
      { pregunta: 'What is a VLAN?', respuesta: 'It is a virtual network inside the same physical network. It lets you separate groups of devices, for example users, servers and guests, without running separate cabling for each one.' },
      { pregunta: 'What is a flat network and why is it a risk?', respuesta: 'It is a network where every device sits in the same segment and can see the others. The risk is that, if someone compromises one device, they can move to the rest without meeting any barrier.' },
      { pregunta: 'Do I have to replace all my equipment?', respuesta: 'Not necessarily. It depends on whether the network equipment you have can be managed and supports segmentation. That is checked during the survey, before any purchase is proposed.' },
      { pregunta: 'Does it help if almost everything I have is in the cloud?', respuesta: 'Yes. The cloud also has networks, segments and rules, and you still have to decide how the office connects to those services.' },
      { pregunta: 'What is documented at the end?', respuesta: 'The full design: network diagram, addressing table, segments and the rules between them, so the network does not depend on anyone’s memory.' },
      { pregunta: 'Does segmentation slow the network down?', respuesta: 'Not noticeably, if the equipment has the right capacity. Traffic between segments goes through a device that applies the rules, which is why the design checks that it can handle the company\'s volume.' },
    ],
    primera: [
      'You message me on WhatsApp and tell me what the office or the operation looks like: how many people, which devices and what you want to achieve.',
      'If a diagram or an inventory already exists, even an incomplete one, it helps to have it at hand.',
    ],
    whatsapp: 'Hi Tomás! I saw your website and I’m interested in the network architecture service. Can we talk?',
  },
  {
    id: 'desarrollo',
    slug: 'custom-software-development',
    palabra: 'CODE',
    nombre: 'Custom software development',
    metaTitle: 'Custom software development in Bogotá | Tomás Rodríguez',
    metaDescription:
      'I build custom web applications, services and automations with Python, FastAPI and React, with security considered from the design. Based in Bogotá.',
    resumen: 'I build custom applications, services and automations, with security considered from the design.',
    resuelve: [
      'There are tasks your team repeats by hand every week, systems that do not talk to each other and spreadsheets that can no longer keep up. Custom software solves that exact point, without forcing you to change how the company works.',
      'I work with Python and FastAPI for the services and with React for what the user sees. I come from cybersecurity, so authentication, permissions and data handling are designed from day one and not left for the end.',
    ],
    paraQuien: [
      'Companies with a manual process that repeats and eats up hours of the team’s time.',
      'Businesses that need to connect two systems that do not talk to each other today.',
      'Anyone with an idea for a web application who needs to turn it into something that works.',
      'Teams that want to bring artificial intelligence into a specific process.',
    ],
    pasos: [
      { titulo: 'First conversation', texto: 'What problem needs solving, who is going to use it and how it is done today.' },
      { titulo: 'Scope', texto: 'What goes into the first version and what is left for later, in writing.' },
      { titulo: 'Design', texto: 'Data, screens, permissions and integrations, before writing code.' },
      { titulo: 'Building in deliveries', texto: 'Progress that can be tested, so the course can be corrected in time.' },
      { titulo: 'Handover and documentation', texto: 'The system running, with the instructions to operate and maintain it.' },
    ],
    incluye: [
      { titulo: 'Services and APIs', texto: 'The logic of the system and the way other systems connect to it, in Python and FastAPI.' },
      { titulo: 'Web applications', texto: 'React interfaces that work on a computer and on a phone.' },
      { titulo: 'Automations', texto: 'Repetitive tasks that start running on their own, with a record of what they did.' },
      { titulo: 'Integrations', texto: 'Connections between the systems the company already uses.' },
      { titulo: 'Security by design', texto: 'Authentication, permissions and data handling solved from the start.' },
    ],
    aFondo: [
      {
        titulo: 'How the first delivery is defined',
        parrafos: [
          'The first delivery is not the whole system. It is the smallest part that already takes work off someone. I define it with you from a real task: who does it today, with what data, how long it takes and where it goes wrong.',
          'That part is used with real data, and what is learned decides what comes next. Working this way has an advantage: changes of mind arrive while they are still cheap. And there are always some, because nobody fully knows what they need until they use it.',
        ],
      },
      {
        titulo: 'What security by design means',
        parrafos: [
          'It is not a review at the end. It is a set of decisions made before the first screen is written:',
        ],
        lista: [
          'Authentication: how each user proves who they are, with two-step verification where it matters.',
          'Permissions: each role sees and does the minimum it needs.',
          'Data: what is stored, what is encrypted and what should not be stored at all.',
          'Inputs: everything that comes from outside is validated before it is used.',
          'Secrets: keys and tokens stay out of the code.',
          'Logging: there is a trail of who did what, so it can be investigated.',
        ],
      },
      {
        titulo: 'What you receive at the end',
        parrafos: [
          'A system only its author can maintain is a dependency. That is why the handover includes:',
        ],
        lista: [
          'The code, in the repository we agree on.',
          'Documentation to use it and to maintain it.',
          'Deployment and backup instructions.',
          'The list of what was left pending and what is worth doing next.',
        ],
      },
      {
        titulo: 'When building is not the answer',
        parrafos: [
          'Not every problem needs custom development. I will tell you in the first conversation if I see one of these cases:',
        ],
        lista: [
          'A tool already exists that solves it well, and your team can adapt to it.',
          'The process still changes every week. It needs to settle first.',
          'Nobody from the business can spend time defining and testing.',
          'The problem is messy data, and a new system would only move it somewhere else.',
          'In those cases it is usually better to tidy up the process, or to start with a small automation on top of what you already use.',
        ],
      },
      {
        titulo: 'What progress looks like',
        parrafos: [
          'Each delivery ends with a demo on the working system, not on slides, and with the list of what comes next. That way you always know what is done, what is missing and what changed priority.',
        ],
      },
    ],
    preguntas: [
      { pregunta: 'When does custom software make sense, and when an off-the-shelf tool?', respuesta: 'If an existing tool solves the problem well, it is usually better to use it. Custom software makes sense when the process is specific to the company, when several systems need to be connected, or when the tool forces a way of working that does not fit.' },
      { pregunta: 'What is an API?', respuesta: 'It is the way a system offers its data and functions to other systems. Thanks to it, two programs can exchange information without a person copying it by hand.' },
      { pregunta: 'What is the backend?', respuesta: 'It is the part of the system you do not see: where the data, the business rules and the security live. What the user sees and touches is the frontend.' },
      { pregunta: 'How is security handled during development?', respuesta: 'By defining from the design who can do what, validating everything that comes in, protecting sensitive data and keeping a record of the important actions.' },
      { pregunta: 'Can artificial intelligence be included?', respuesta: 'Yes, when there is a specific use: classifying, summarizing, searching documents or answering questions about your own information. First you define what for, and then with what.' },
      { pregunta: 'Who maintains the system after delivery?', respuesta: 'That is defined in the scope, before starting. I hand over the code and the documentation so that your team, or someone else, can maintain it. What must not happen is that it is left without an owner.' },
    ],
    primera: [
      'You message me on WhatsApp and tell me what you want to solve and how it is done today. A real example of the process helps more than a list of features.',
      'From there comes a first idea of the scope and of where to start.',
    ],
    whatsapp: 'Hi Tomás! I saw your website and I’m interested in the software development service. Can we talk?',
  },
];
