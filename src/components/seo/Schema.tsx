/** Datos estructurados (schema.org) desde los mismos textos del sitio. */
import { DICT } from '../../i18n';
import { CONTACTO } from '../../lib/contacto';
import { SITE } from '../../lib/seo';
import { VIDA_ACTIVA } from '../../i18n/config';

export default function Schema() {
  const t = DICT.es;
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE}/#tomas`,
        name: 'Tomás Alberto Rodríguez Peña',
        alternateName: ['Tomás Rodríguez', 'TrodriTen', 'trodri.ten'],
        jobTitle: t.marca.cargo,
        url: `${SITE}/`,
        image: `${SITE}/og/tech.jpg`,
        email: CONTACTO.correo,
        address: { '@type': 'PostalAddress', addressLocality: 'Bogotá', addressCountry: 'CO' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidad de los Andes' },
        knowsAbout: t.pilares.map((p) => p.nombre),
        hasCredential: t.educacion.certs.map((c) => ({ '@type': 'EducationalOccupationalCredential', name: c.nombre, url: c.enlace })),
        sameAs: [CONTACTO.linkedin, CONTACTO.github, CONTACTO.youtube, CONTACTO.instagramTech, ...(VIDA_ACTIVA ? [CONTACTO.instagramVida] : [])],
        makesOffer: t.servicios.items.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.titulo, description: s.texto } })),
      },
      { '@type': 'WebSite', '@id': `${SITE}/#web`, url: `${SITE}/`, name: 'trodri.ten', inLanguage: ['es', 'en'], publisher: { '@id': `${SITE}/#tomas` } },
    ],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
