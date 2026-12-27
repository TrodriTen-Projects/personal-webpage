/**
 * Páginas de contenido, en español y en inglés: un servicio por página, los
 * problemas frecuentes y las guías. El idioma sale de la dirección; los
 * textos largos, de src/content. Cada una lleva sus datos estructurados
 * (servicio, preguntas frecuentes, artículo y migas) y enlaza a las otras.
 */
import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Boton, Cartel, Encabezado, Revela } from '../components/ui/Basicos';
import type { Guia } from '../content/guias';
import { BASES, guiaPorSlug, guiasDeServicio, lasGuias, losProblemas, problemaPorSlug, problemasDeServicio, rutaGuia, rutaProblema, servicioPorId, servicioPorSlug } from '../content/indice';
import type { Pregunta } from '../content/servicios';
import { TEXTOS } from '../content/textos';
import { useI18n } from '../i18n';
import type { Locale } from '../i18n/config';
import { whatsappLink } from '../lib/contacto';
import { SITE } from '../lib/seo';
import { NoEncontrada } from './Interiores';

const ENLACE = 'etiqueta self-start border-b-[1.5px] border-acento pb-1 text-acento';
const PERSONA = { '@id': `${SITE}/#tomas` };

function JsonLd({ datos }: { datos: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', ...datos }).replace(/</g, '\\u003c') }} />;
}

const migas = (locale: Locale, pasos: { nombre: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ nombre: TEXTOS[locale].inicio, path: locale === 'es' ? '/' : '/en' }, ...pasos].map((paso, i) => ({ '@type': 'ListItem', position: i + 1, name: paso.nombre, item: `${SITE}${paso.path}` })),
});

const preguntasLd = (preguntas: Pregunta[]) => ({
  '@type': 'FAQPage',
  mainEntity: preguntas.map((p) => ({ '@type': 'Question', name: p.pregunta, acceptedAnswer: { '@type': 'Answer', text: p.respuesta } })),
});

/** Ruta de regreso, sobre el contenido: «Servicios / Seguridad defensiva». */
function Migas({ pasos }: { pasos: { nombre: string; to?: string }[] }) {
  const { locale } = useI18n();
  return (
    <nav aria-label={TEXTOS[locale].migas} className="etiqueta flex flex-wrap items-center gap-x-2 gap-y-1 !text-[0.68rem]">
      {pasos.map((paso, i) => (
        <span key={paso.nombre} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden="true" className="h-1 w-1 rounded-full bg-acento" />}
          {paso.to ? (
            <Link to={paso.to} className="opacity-70 hover:opacity-100">
              {paso.nombre}
            </Link>
          ) : (
            <span aria-current="page">{paso.nombre}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

function Bloque({ etiqueta, titulo, children }: { etiqueta: string; titulo: string; children: ReactNode }) {
  return (
    <section className="pt-[72px]">
      <Revela>
        <Encabezado etiqueta={etiqueta} titulo={titulo} />
      </Revela>
      <div className="mt-8">{children}</div>
    </section>
  );
}

/** Preguntas frecuentes que se abren al tocarlas. El punto se llena cuando está abierta. */
function Preguntas({ preguntas }: { preguntas: Pregunta[] }) {
  return (
    <ul className="grid gap-3">
      {preguntas.map((p) => (
        <li key={p.pregunta}>
          <details className="tarjeta borde group p-5 md:p-6">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
              <h3 className="titulo text-[1.1rem] leading-[1.25]">{p.pregunta}</h3>
              <span aria-hidden="true" className="mt-1.5 h-3 w-3 shrink-0 rounded-full border-[1.5px] border-acento transition-colors duration-200 group-open:bg-acento" />
            </summary>
            <p className="mt-3 max-w-[70ch] leading-[1.6] opacity-85">{p.respuesta}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}

function Parrafos({ textos }: { textos: string[] }) {
  return (
    <div className="grid max-w-[68ch] gap-4 text-[1.0625rem] leading-[1.6] opacity-90">
      {textos.map((texto) => (
        <p key={texto}>{texto}</p>
      ))}
    </div>
  );
}

function Lista({ items }: { items: string[] }) {
  return (
    <ul className="grid max-w-[68ch] gap-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-[1.0625rem] leading-[1.5]">
          <span aria-hidden="true" className="mt-[0.6rem] h-2 w-2 shrink-0 rounded-full bg-acento" />
          <span className="opacity-90">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Relacionados({ titulo, enlaces }: { titulo: string; enlaces: { to: string; etiqueta: string; nombre: string }[] }) {
  const { locale } = useI18n();
  if (enlaces.length === 0) return null;
  return (
    <Bloque etiqueta={TEXTOS[locale].sigue} titulo={titulo}>
      <ul className="grid gap-4 md:grid-cols-2">
        {enlaces.map((enlace) => (
          <li key={enlace.to}>
            <Link to={enlace.to} className="tarjeta tarjeta-viva borde flex h-full items-start gap-4 p-6">
              <span aria-hidden="true" className="punto-tarjeta mt-2 h-3 w-3 shrink-0 rounded-full bg-acento" />
              <span>
                <span className="etiqueta block !text-[0.66rem] text-acento">{enlace.etiqueta}</span>
                <span className="titulo mt-2 block text-[1.15rem] leading-[1.25]">{enlace.nombre}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Bloque>
  );
}

function Llamado({ titulo, textos, mensaje }: { titulo: string; textos: string[]; mensaje: string }) {
  const { locale } = useI18n();
  return (
    <section className="tarjeta borde mt-[72px] p-7 md:p-10">
      <h2 className="titulo text-[clamp(1.6rem,3vw,2.3rem)]">{titulo}</h2>
      <div className="mt-4">
        <Parrafos textos={textos} />
      </div>
      <div className="mt-7">
        <Boton href={whatsappLink(mensaje)}>{TEXTOS[locale].whatsapp}</Boton>
      </div>
    </section>
  );
}

/* ───────────────────────────── Servicios ───────────────────────────── */

export function ServicioPagina() {
  const { slug } = useParams();
  const { locale } = useI18n();
  const T = TEXTOS[locale];
  const servicio = servicioPorSlug(slug, locale);
  if (!servicio) return <NoEncontrada />;
  const base = BASES[locale].servicios;
  const path = `${base}/${servicio.slug}`;
  return (
    <>
      <JsonLd
        datos={{
          '@graph': [
            { '@type': 'Service', name: servicio.nombre, description: servicio.metaDescription, url: `${SITE}${path}`, serviceType: servicio.nombre, provider: PERSONA, areaServed: { '@type': 'City', name: 'Bogotá' } },
            preguntasLd(servicio.preguntas),
            migas(locale, [{ nombre: T.servicios, path: base }, { nombre: servicio.nombre, path }]),
          ],
        }}
      />
      <Cartel palabra={servicio.palabra} etiqueta={T.servicios} titulo={servicio.nombre} texto={servicio.resumen} />
      <div className="px-6 pb-[112px]">
        <div className="mx-auto max-w-5xl">
          <Migas pasos={[{ nombre: T.servicios, to: base }, { nombre: servicio.nombre }]} />

          <Bloque etiqueta={T.servicio.resuelve[0]} titulo={T.servicio.resuelve[1]}>
            <Parrafos textos={servicio.resuelve} />
          </Bloque>

          <Bloque etiqueta={T.servicio.paraQuien[0]} titulo={T.servicio.paraQuien[1]}>
            <Lista items={servicio.paraQuien} />
          </Bloque>

          <Bloque etiqueta={T.servicio.pasos[0]} titulo={T.servicio.pasos[1]}>
            <ol className="grid gap-3">
              {servicio.pasos.map((paso, i) => (
                <li key={paso.titulo} className="tarjeta borde flex gap-5 p-5 md:p-6">
                  <span className="etiqueta mt-1 shrink-0 text-acento">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="titulo block text-[1.15rem]">{paso.titulo}</span>
                    <span className="mt-1.5 block leading-[1.55] opacity-80">{paso.texto}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Bloque>

          <Bloque etiqueta={T.servicio.incluye[0]} titulo={T.servicio.incluye[1]}>
            <ul className="grid gap-4 sm:grid-cols-2">
              {servicio.incluye.map((item) => (
                <li key={item.titulo} className="tarjeta borde p-6">
                  <span aria-hidden="true" className="block h-3 w-3 rounded-full bg-acento" />
                  <h3 className="titulo mt-5 text-[1.2rem]">{item.titulo}</h3>
                  <p className="mt-2 text-[0.97rem] leading-[1.5] opacity-80">{item.texto}</p>
                </li>
              ))}
            </ul>
          </Bloque>

          {servicio.aFondo.map((seccion) => (
            <Bloque key={seccion.titulo} etiqueta={T.servicio.aFondo} titulo={seccion.titulo}>
              <Parrafos textos={seccion.parrafos} />
              {seccion.lista && (
                <div className="mt-5">
                  <Lista items={seccion.lista} />
                </div>
              )}
            </Bloque>
          ))}

          <Bloque etiqueta={T.servicio.preguntas[0]} titulo={T.servicio.preguntas[1]}>
            <Preguntas preguntas={servicio.preguntas} />
          </Bloque>

          <Llamado titulo={T.servicio.primera} textos={servicio.primera} mensaje={servicio.whatsapp} />

          <Relacionados
            titulo={T.servicio.relacionados}
            enlaces={[
              ...problemasDeServicio(servicio.id, locale).map((p) => ({ to: rutaProblema(p.slug, locale), etiqueta: T.etiquetaProblema, nombre: p.titulo })),
              ...guiasDeServicio(servicio.id, locale).map((g) => ({ to: rutaGuia(g.slug, locale), etiqueta: T.etiquetaGuia, nombre: g.titulo })),
            ]}
          />
        </div>
      </div>
    </>
  );
}

/* ───────────────────────────── Problemas ───────────────────────────── */

export function ProblemasHub() {
  const { locale } = useI18n();
  const T = TEXTOS[locale];
  const hub = T.hubProblemas;
  return (
    <>
      <JsonLd datos={migas(locale, [{ nombre: hub.etiqueta, path: BASES[locale].problemas }])} />
      <Cartel palabra={hub.palabra} etiqueta={hub.etiqueta} titulo={hub.titulo} texto={hub.texto} />
      <div className="px-6 pb-[112px]">
        <ul className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
          {losProblemas(locale).map((problema, i) => (
            <li key={problema.slug}>
              <Revela retraso={(i % 2) * 90} className="h-full">
                <Link to={rutaProblema(problema.slug, locale)} className="tarjeta tarjeta-viva borde flex h-full flex-col p-7">
                  <span aria-hidden="true" className="punto-tarjeta h-3.5 w-3.5 rounded-full bg-acento" />
                  <span className="titulo mt-6 block text-[1.45rem] leading-[1.2]">{problema.titulo}</span>
                  <span className="mt-3 block leading-[1.5] opacity-75">{problema.intro}</span>
                  <span className={`${ENLACE} mt-auto pt-6`}>{T.problema.ver}</span>
                </Link>
              </Revela>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export function ProblemaPagina() {
  const { slug } = useParams();
  const { locale } = useI18n();
  const T = TEXTOS[locale];
  const hub = T.hubProblemas;
  const problema = problemaPorSlug(slug, locale);
  if (!problema) return <NoEncontrada />;
  const indice = BASES[locale].problemas;
  const path = rutaProblema(problema.slug, locale);
  const otros = losProblemas(locale).filter((p) => p.slug !== problema.slug).slice(0, 2);
  return (
    <>
      <JsonLd datos={{ '@graph': [preguntasLd(problema.preguntas), migas(locale, [{ nombre: hub.etiqueta, path: indice }, { nombre: problema.nombre, path }])] }} />
      <Cartel palabra={hub.palabra} etiqueta={hub.etiqueta} titulo={problema.titulo} texto={problema.intro} />
      <div className="px-6 pb-[112px]">
        <div className="mx-auto max-w-5xl">
          <Migas pasos={[{ nombre: hub.etiqueta, to: indice }, { nombre: problema.nombre }]} />

          <Bloque etiqueta={T.problema.senales[0]} titulo={T.problema.senales[1]}>
            <Lista items={problema.senales} />
          </Bloque>

          <Bloque etiqueta={T.problema.queHacer[0]} titulo={T.problema.queHacer[1]}>
            <Parrafos textos={problema.queHacer} />
          </Bloque>

          <Bloque etiqueta={T.problema.ayuda[0]} titulo={T.problema.ayuda[1]}>
            <ul className="grid gap-4">
              {problema.servicios.map((opcion) => {
                const servicio = servicioPorId(opcion.id, locale);
                if (!servicio) return null;
                return (
                  <li key={opcion.id}>
                    <Link to={`${BASES[locale].servicios}/${servicio.slug}`} className="tarjeta tarjeta-viva borde flex items-start gap-5 p-6 md:p-7">
                      <span aria-hidden="true" className="punto-tarjeta mt-2 h-3.5 w-3.5 shrink-0 rounded-full bg-acento" />
                      <span className="flex flex-col">
                        <span className="titulo block text-[1.35rem]">{servicio.nombre}</span>
                        <span className="mt-2 block leading-[1.5] opacity-75">{opcion.texto}</span>
                        <span className={`${ENLACE} mt-5`}>{T.verServicio}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Bloque>

          <Bloque etiqueta={T.problema.preguntas[0]} titulo={T.problema.preguntas[1]}>
            <Preguntas preguntas={problema.preguntas} />
          </Bloque>

          <Llamado titulo={T.problema.llamado} textos={[T.problema.llamadoTexto]} mensaje={T.problema.mensaje(problema.nombre)} />

          <Relacionados titulo={T.problema.otros} enlaces={otros.map((p) => ({ to: rutaProblema(p.slug, locale), etiqueta: T.etiquetaProblema, nombre: p.titulo }))} />
        </div>
      </div>
    </>
  );
}

/* ─────────────────────────────── Guías ─────────────────────────────── */

const fechaLarga = (fecha: string, locale: Locale) => new Date(`${fecha}T12:00:00`).toLocaleDateString(TEXTOS[locale].guia.fechas, { day: 'numeric', month: 'long', year: 'numeric' });

function TarjetaGuia({ guia }: { guia: Guia }) {
  const { locale } = useI18n();
  return (
    <Link to={rutaGuia(guia.slug, locale)} className="tarjeta tarjeta-viva borde flex h-full flex-col p-7">
      <span className="etiqueta !text-[0.66rem] text-acento">
        {guia.pilar} · {guia.minutos} min
      </span>
      <span className="titulo mt-4 block text-[1.4rem] leading-[1.2]">{guia.titulo}</span>
      <span className="mt-3 block leading-[1.5] opacity-75">{guia.subtitulo}</span>
      <span className={`${ENLACE} mt-auto pt-6`}>{TEXTOS[locale].guia.leer}</span>
    </Link>
  );
}

export function GuiasHub() {
  const { locale } = useI18n();
  const hub = TEXTOS[locale].hubGuias;
  return (
    <>
      <JsonLd datos={migas(locale, [{ nombre: hub.etiqueta, path: BASES[locale].guias }])} />
      <Cartel palabra={hub.palabra} etiqueta={hub.etiqueta} titulo={hub.titulo} texto={hub.texto} />
      <div className="px-6 pb-[112px]">
        <ul className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
          {lasGuias(locale).map((guia, i) => (
            <li key={guia.slug}>
              <Revela retraso={(i % 2) * 90} className="h-full">
                <TarjetaGuia guia={guia} />
              </Revela>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export function GuiaPagina() {
  const { slug } = useParams();
  const { locale } = useI18n();
  const T = TEXTOS[locale];
  const hub = T.hubGuias;
  const guia = guiaPorSlug(slug, locale);
  if (!guia) return <NoEncontrada />;
  const indice = BASES[locale].guias;
  const path = rutaGuia(guia.slug, locale);
  const servicio = guia.servicio ? servicioPorId(guia.servicio, locale) : undefined;
  const otras = lasGuias(locale).filter((g) => g.slug !== guia.slug).slice(0, 2);
  return (
    <>
      <JsonLd
        datos={{
          '@graph': [
            { '@type': 'Article', headline: guia.titulo, description: guia.metaDescription, datePublished: guia.fecha, dateModified: guia.fecha, inLanguage: locale, author: PERSONA, publisher: PERSONA, mainEntityOfPage: `${SITE}${path}`, image: `${SITE}/og/tech.jpg`, articleSection: guia.pilar },
            ...(guia.preguntas?.length ? [preguntasLd(guia.preguntas)] : []),
            migas(locale, [{ nombre: hub.etiqueta, path: indice }, { nombre: guia.titulo, path }]),
          ],
        }}
      />
      <Cartel palabra={T.guia.palabra} etiqueta={`${guia.pilar} · ${guia.minutos} ${T.guia.lectura}`} titulo={guia.titulo} texto={guia.subtitulo} />
      <article className="px-6 pb-[112px]">
        <div className="mx-auto max-w-3xl">
          <Migas pasos={[{ nombre: hub.etiqueta, to: indice }, { nombre: guia.pilar }]} />
          <p className="etiqueta mt-6 opacity-70">
            Tomás Rodríguez · <time dateTime={guia.fecha}>{fechaLarga(guia.fecha, locale)}</time>
          </p>
          <p className="mt-8 text-[1.2rem] leading-[1.6]">{guia.intro}</p>

          {guia.secciones.map((seccion) => (
            <section key={seccion.titulo} className="pt-12">
              <h2 className="titulo text-[clamp(1.5rem,2.8vw,2rem)] leading-[1.2]">{seccion.titulo}</h2>
              <div className="mt-5">
                <Parrafos textos={seccion.parrafos} />
              </div>
              {seccion.lista && (
                <div className="mt-5">
                  <Lista items={seccion.lista} />
                </div>
              )}
            </section>
          ))}

          <p className="borde mt-12 border-x-0 border-b-0 pt-8 text-[1.15rem] leading-[1.6]">{guia.cierre}</p>

          {guia.preguntas && guia.preguntas.length > 0 && (
            <Bloque etiqueta={T.servicio.preguntas[0]} titulo={T.servicio.preguntas[1]}>
              <Preguntas preguntas={guia.preguntas} />
            </Bloque>
          )}

          {servicio && (
            <Llamado
              titulo={T.guia.ayuda}
              textos={[servicio.resumen]}
              mensaje={T.guia.mensaje(guia.titulo)}
            />
          )}

          <Relacionados
            titulo={T.guia.mas}
            enlaces={[
              ...(servicio ? [{ to: `${BASES[locale].servicios}/${servicio.slug}`, etiqueta: T.etiquetaServicio, nombre: servicio.nombre }] : []),
              ...otras.map((g) => ({ to: rutaGuia(g.slug, locale), etiqueta: T.etiquetaGuia, nombre: g.titulo })),
            ]}
          />
        </div>
      </article>
    </>
  );
}
