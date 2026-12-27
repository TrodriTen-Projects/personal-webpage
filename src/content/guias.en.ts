/**
 * The guides in English: same structure and same facts as guias.ts.
 *
 * REVISAR (lo aprueba Tomás): salen con su nombre. Los datos de normas y
 * estándares son públicos; si alguno cambia, se corrige en los dos idiomas.
 */
import type { Guia } from './guias';

export const GUIAS_EN: Guia[] = [
  {
    id: 'marcos',
    slug: 'iso-27001-vs-soc-2-vs-nist',
    titulo: 'ISO 27001, SOC 2 and NIST: how they differ and which one you need',
    subtitulo: 'Three names that show up in contracts and questionnaires, explained without jargon',
    metaTitle: 'ISO 27001 vs SOC 2 vs NIST: how they differ | Tomás Rodríguez',
    metaDescription: 'What ISO 27001 is, what SOC 2 is and what the NIST framework is, how they differ, which one gets certified and how to tell which one your company needs.',
    fecha: '2026-12-27',
    minutos: 6,
    pilar: 'Cybersecurity',
    intro: 'If you sell technology or handle other companies’ data, sooner or later someone will ask you about one of these three names. They are not the same thing and they do not serve the same purpose, and choosing wrong wastes a lot of work.',
    secciones: [
      {
        titulo: 'ISO/IEC 27001: the standard that gets certified',
        parrafos: [
          'It is an international standard on how to manage information security. It does not tell you which tool to buy: it asks for a management system, meaning the company identifies its risks, decides how to treat them and reviews this periodically.',
          'The current version is the 2022 one. Its Annex A contains 93 controls grouped into four themes: organizational, people, physical and technological. Certification is granted by an accredited body, after an audit, and is maintained with surveillance audits.',
        ],
      },
      {
        titulo: 'SOC 2: the report from an audit firm',
        parrafos: [
          'SOC 2 is not a certification. It is a report issued by an independent audit firm on the controls of a company that provides services, based on the trust services criteria of the AICPA, the American Institute of Certified Public Accountants.',
          'There are five criteria: security, availability, processing integrity, confidentiality and privacy. Security is always included; the others are chosen according to the service.',
        ],
        lista: [
          'Type 1: assesses whether the controls are well designed at a given date.',
          'Type 2: assesses whether the controls worked over a period.',
        ],
      },
      {
        titulo: 'NIST: frameworks for organizing security',
        parrafos: [
          'NIST is the National Institute of Standards and Technology of the United States. Its Cybersecurity Framework is voluntary and is not certified. Version 2.0, from 2024, organizes security into six functions: govern, identify, protect, detect, respond and recover.',
          'Another of its publications, SP 800-171, is required in some contracts with United States government entities when the vendor handles certain sensitive information.',
        ],
      },
      {
        titulo: 'Which one you need',
        parrafos: ['The answer is almost never technical: it depends on who is asking.'],
        lista: [
          'If a client requires a certification recognized in several countries, it is usually ISO 27001.',
          'If you sell software as a service to companies in the United States, they usually ask for a SOC 2 report.',
          'If you want to organize your security without an external requirement, the NIST framework is a good starting point.',
        ],
      },
      {
        titulo: 'What they have in common',
        parrafos: [
          'All three ask for the same thing underneath: knowing what information you have, what risks it faces, what controls you apply and how you prove it. That is why work done for one carries over, to a large extent, to the others.',
        ],
      },
    ],
    cierre: 'Before starting any of the three, read carefully what you are being asked for and by whom. That answer defines the scope, and the scope defines the work.',
    servicio: 'grc',
  },
  {
    id: 'poscuantica',
    slug: 'what-is-post-quantum-cryptography',
    titulo: 'What is post-quantum cryptography and why does it matter now?',
    subtitulo: 'The encryption we use today has an expiration date, even if nobody knows what it is',
    metaTitle: 'What is post-quantum cryptography and why it matters | Tomás Rodríguez',
    metaDescription: 'What post-quantum cryptography is, what threatens RSA and elliptic curves, which standards NIST published and how to start preparing.',
    fecha: '2026-12-27',
    minutos: 6,
    pilar: 'Post-quantum',
    intro: 'Much of the internet’s security rests on mathematical problems that a regular computer cannot solve in a reasonable time. A large enough quantum computer could. Post-quantum cryptography is the answer to that problem.',
    secciones: [
      {
        titulo: 'What breaks and what does not',
        parrafos: [
          'The most widely used public-key algorithms, such as RSA and elliptic-curve ones, rely on problems that Shor’s algorithm would solve on a sufficiently powerful quantum computer. They are used to exchange keys and to sign documents and software.',
          'Symmetric encryption, such as AES, and hash functions hold up much better. Grover’s algorithm reduces their security margin, which is why long keys, such as 256-bit AES, are recommended.',
        ],
      },
      {
        titulo: 'Harvest now, decrypt later',
        parrafos: [
          'The risk does not start the day that computer exists. Someone can store encrypted information today and wait until they have a way to decrypt it. If a piece of data must stay secret many years from now, it is already exposed to that risk.',
        ],
      },
      {
        titulo: 'What exactly post-quantum cryptography is',
        parrafos: [
          'These are algorithms that run on today’s computers, but rely on mathematical problems that a quantum computer would not know how to solve efficiently either. No quantum hardware is needed to use them.',
          'In August 2024, NIST published the first three standards:',
        ],
        lista: [
          'FIPS 203 (ML-KEM), for key establishment.',
          'FIPS 204 (ML-DSA), for digital signatures.',
          'FIPS 205 (SLH-DSA), for hash-based digital signatures.',
        ],
      },
      {
        titulo: 'How to start preparing',
        parrafos: ['Nobody knows when a quantum computer capable of breaking current encryption will arrive. What is known is that migrating takes years. These steps are useful starting today:'],
        lista: [
          'Take an inventory of where you use cryptography: certificates, connections, signatures, backups.',
          'Identify which information must stay secret for a long time.',
          'Ask your vendors what their migration plan is.',
          'Design new systems so the algorithm can be swapped without rebuilding them.',
        ],
      },
    ],
    cierre: 'Post-quantum migration is not a distant-future problem: it is a long project that is best started with the inventory. Everything else is decided with that list in hand.',
    servicio: 'defensiva',
  },
  {
    id: 'red',
    slug: 'flat-network-and-network-segmentation',
    titulo: 'Flat network: why it is a risk and how a network gets segmented',
    subtitulo: 'What happens when everything is connected to everything',
    metaTitle: 'Flat network and network segmentation explained | Tomás Rodríguez',
    metaDescription: 'What a flat network is, why it makes it easier for an attack to spread and how a company network is segmented with VLANs and rules between segments.',
    fecha: '2026-12-27',
    minutos: 5,
    pilar: 'Cybersecurity',
    intro: 'In many offices, the accounting computer, the server, the cameras, the printer and a visitor’s phone share the same network. It works, and that is why nobody touches it. The problem shows up the day one of those devices is compromised.',
    secciones: [
      {
        titulo: 'What a flat network is',
        parrafos: [
          'It is a network with no internal divisions: every device sits in the same segment and can talk to the others directly. It is the simplest way to set up a network and, for that very reason, the most common.',
        ],
      },
      {
        titulo: 'Why it is a risk',
        parrafos: [
          'Whoever manages to get into one device can try to move on to the others. That is called lateral movement. In a flat network nothing slows it down: from an infected computer you can reach the server, the backups and any device.',
          'Devices such as cameras, printers or TVs usually receive fewer updates than a computer, and in a flat network they sit right next to the most sensitive information.',
        ],
      },
      {
        titulo: 'How it is segmented',
        parrafos: ['Segmenting means dividing the network into zones and deciding what can talk to what. It is done with two pieces:'],
        lista: [
          'VLANs: virtual networks that separate groups of devices over the same cabling.',
          'Rules between segments: a firewall or access control lists let through only the necessary traffic.',
        ],
      },
      {
        titulo: 'A reasonable starting point',
        parrafos: ['There is no single correct division, but this one is common in a small or mid-sized company:'],
        lista: [
          'Users: the team’s computers.',
          'Servers: where the data and applications live.',
          'Guests: internet access only.',
          'Devices: cameras, printers and similar equipment.',
        ],
      },
      {
        titulo: 'What almost always gets forgotten',
        parrafos: [
          'Documentation. A diagram, an addressing table and the list of rules are worth as much as the configuration. Without them, the network goes back to depending on one person’s memory.',
        ],
      },
    ],
    cierre: 'Segmenting does not eliminate attacks: it limits how far they get. That difference is what separates a contained incident from one that stops the whole operation.',
    servicio: 'redes',
  },
  {
    id: 'carrera',
    slug: 'how-to-start-in-cybersecurity',
    titulo: 'How to start in cybersecurity: a path to your first job',
    subtitulo: 'What I would do today if I were starting from scratch',
    metaTitle: 'How to start in cybersecurity from scratch | Tomás Rodríguez',
    metaDescription: 'A path to start in cybersecurity: fundamentals, branches, practice, entry-level certifications and how to show what you know for your first job.',
    fecha: '2026-12-27',
    minutos: 6,
    pilar: 'Career',
    intro: 'Where to start is a question that keeps coming up. There is no single path, but there is an order that keeps you from wasting time. This is the one I would follow today.',
    secciones: [
      {
        titulo: 'First, the fundamentals',
        parrafos: ['Security is built on things you need to understand first. You do not have to master them, but you should be able to explain them:'],
        lista: [
          'Networking: how a packet travels, what an address, a port and a protocol are.',
          'Operating systems: users, permissions and processes, on Linux and Windows.',
          'Basic programming: reading and writing scripts, for example in Python.',
        ],
      },
      {
        titulo: 'Then, pick a branch to start with',
        parrafos: ['Cybersecurity is not a single job. These are the most common branches:'],
        lista: [
          'Defensive: monitoring, detecting and responding to incidents.',
          'Offensive: looking for flaws by attacking in a controlled way.',
          'Governance, risk and compliance: standards, policies and audits.',
          'Cloud security: protecting what runs on cloud providers.',
        ],
      },
      {
        titulo: 'Practice more than you read',
        parrafos: [
          'Set up a lab on your computer with virtual machines, solve capture-the-flag challenges and write down what you learn. A tidy notebook, with what you tried and what failed, teaches more than a half-finished course.',
        ],
      },
      {
        titulo: 'Entry-level certifications',
        parrafos: [
          'A certification does not replace practice, but it gives structure to your study and helps you get past the first filter. The entry-level ones I hold are Certified in Cybersecurity (CC), from ISC2, and AWS Certified Cloud Practitioner. Before paying for one, check what the job postings you want to apply to are asking for.',
        ],
      },
      {
        titulo: 'Show what you know',
        parrafos: [
          'Whoever hires someone with no experience is looking for evidence that they learn and finish what they start. A repository with your labs, a couple of write-ups explaining what you solved and a tidy profile count as that evidence.',
        ],
      },
    ],
    cierre: 'None of this guarantees a job, and nobody serious can promise you one. What it does is make sure that, when the opportunity shows up, you have something concrete to show.',
  },
];
