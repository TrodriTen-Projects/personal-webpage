import { Link } from 'react-router-dom';
import { Boton, Cartel, Objeto, Revela } from '../components/ui/Basicos';
import LineaTiempo from '../components/ui/LineaTiempo';
import { useI18n } from '../i18n';
import { VIDA_ACTIVA } from '../i18n/config';
import { BASES, rutaServicio } from '../content/indice';
import { TEXTOS } from '../content/textos';
import { TarjetaEnlace } from '../components/ui/Basicos';
import { CONTACTO, whatsappLink } from '../lib/contacto';

const ENLACE = 'etiqueta mt-5 self-start border-b-[1.5px] border-acento pb-1 text-acento';

export function SobreMi() {
  const { t, a } = useI18n();
  const s = t.sobre;
  return (
    <>
      <Cartel palabra={s.palabra} etiqueta={s.etiqueta} titulo={s.titulo} />
      <section className="px-6 pb-[112px]">
        <div className="mx-auto max-w-6xl">
          <p className="max-w-[66ch] text-[1.15rem] leading-[1.6]">{s.resumen}</p>
          <h2 className="titulo mt-16 text-[clamp(1.6rem,3vw,2.3rem)]">{s.habilidadesTitulo}</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {s.habilidades.map((grupo, i) => (
              <li key={grupo.titulo}>
                <Revela retraso={i * 80} className="h-full">
                  <article className="tarjeta borde h-full p-6">
                    <h3 className="etiqueta text-acento">{grupo.titulo}</h3>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {grupo.items.map((item) => (
                        <li key={item} className="borde rounded-full px-3 py-1.5 text-sm font-semibold">{item}</li>
                      ))}
                    </ul>
                  </article>
                </Revela>
              </li>
            ))}
          </ul>
          <div className="mt-12 flex flex-wrap gap-3">
            <Boton to={a('experiencia')}>{t.nav.experiencia}</Boton>
            <Boton to={a('educacion')} variante="linea">{t.nav.educacion}</Boton>
          </div>
        </div>
      </section>
    </>
  );
}

export function Experiencia() {
  const { t } = useI18n();
  const e = t.experiencia;
  return (
    <>
      <Cartel palabra={e.palabra} etiqueta={e.etiqueta} titulo={e.titulo} />
      <section className="px-6 pb-[112px] pt-4">
        <LineaTiempo hitos={e.items} />
      </section>
    </>
  );
}

export function Educacion() {
  const { t } = useI18n();
  const e = t.educacion;
  return (
    <>
      <Cartel palabra={e.palabra} etiqueta={e.etiqueta} titulo={e.titulo} />
      <section className="px-6 pb-[112px]">
        <div className="mx-auto max-w-6xl">
          <ul className="grid gap-4 md:grid-cols-3">
            {e.items.map((item, i) => (
              <li key={item.programa}>
                <Revela retraso={i * 80} className="h-full">
                  <a href={item.enlace} target="_blank" rel="noopener noreferrer" className="tarjeta tarjeta-viva borde flex h-full flex-col p-6">
                    <span className="etiqueta flex items-center justify-between gap-3 text-acento">
                      {item.periodo}
                      <span className="opacity-70">{item.nota}</span>
                    </span>
                    <span className="titulo mt-4 block text-[1.35rem]">{item.programa}</span>
                    <span className="mt-2 block opacity-75">{item.institucion}</span>
                    <span className={`${ENLACE} mt-auto pt-6`}>{e.verPrograma}</span>
                  </a>
                </Revela>
              </li>
            ))}
          </ul>
          <div className="mt-16 flex items-center gap-4">
            <Objeto nombre="birrete" className="w-20" />
            <h2 className="titulo text-[clamp(1.6rem,3vw,2.3rem)]">{e.certTitulo}</h2>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {e.certs.map((cert) => (
              <li key={cert.nombre}>
                <a href={cert.enlace} target="_blank" rel="noopener noreferrer" aria-label={`${cert.nombre}: ${e.verCredencial}`} className="tarjeta tarjeta-viva borde flex items-center gap-4 px-6 py-5">
                  <span aria-hidden="true" className="punto-tarjeta h-3 w-3 shrink-0 rounded-full bg-acento" />
                  <span className="flex-1 text-lg font-extrabold">{cert.nombre}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export function Publicaciones() {
  const { t } = useI18n();
  const p = t.publicaciones;
  return (
    <>
      <Cartel palabra={p.palabra} etiqueta={p.etiqueta} titulo={p.titulo} />
      <section className="px-6 pb-[112px]">
        <ul className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
          {p.items.map((item, i) => (
            <li key={item.enlace}>
              <Revela retraso={i * 90} className="h-full">
                <a href={item.enlace} target="_blank" rel="noopener noreferrer" className="tarjeta tarjeta-viva borde flex h-full flex-col p-7">
                  <span className="etiqueta text-acento">{item.donde} · {item.fecha}</span>
                  <span className="titulo mt-4 block text-[1.35rem] leading-[1.15]">{item.titulo}</span>
                  <span className="mt-3 block opacity-70">{p.rol}</span>
                  <span className={`${ENLACE} mt-auto pt-6`}>{p.ver}</span>
                </a>
              </Revela>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export function Proyectos() {
  const { t } = useI18n();
  const p = t.proyectos;
  return (
    <>
      <Cartel palabra={p.palabra} etiqueta={p.etiqueta} titulo={p.titulo} />
      <section className="px-6 pb-[112px]">
        <ul className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
          {p.items.map((item, i) => (
            <li key={item.enlace}>
              <Revela retraso={i * 90} className="h-full">
                <a href={item.enlace} target="_blank" rel="noopener noreferrer" className="tarjeta tarjeta-viva borde flex h-full flex-col p-7">
                  <span aria-hidden="true" className="punto-tarjeta h-3.5 w-3.5 rounded-full bg-acento" />
                  <span className="titulo mt-8 block text-[1.6rem]">{item.nombre}</span>
                  <span className="mt-2 block opacity-75">{item.texto}</span>
                  <span className={`${ENLACE} mt-auto pt-6`}>{p.ver}</span>
                </a>
              </Revela>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export function Servicios() {
  const { t, locale } = useI18n();
  const s = t.servicios;
  return (
    <>
      <Cartel palabra={s.palabra} etiqueta={s.etiqueta} titulo={s.titulo} texto={s.texto} />
      <section className="px-6 pb-[112px]">
        <ul className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2">
          {s.items.map((item, i) => (
            <li key={item.id}>
              <Revela retraso={(i % 2) * 90} className="h-full">
                <TarjetaEnlace to={rutaServicio(item.id, locale)} href={whatsappLink(item.whatsapp)} className="tarjeta tarjeta-viva borde flex h-full flex-col p-7">
                  <Objeto nombre={item.objeto} className="-ml-2 w-28" dur={6 + i} desfase={-i} />
                  <span className="titulo mt-4 block text-[1.6rem]">{item.titulo}</span>
                  <span className="mt-2 block leading-[1.5] opacity-75">{item.texto}</span>
                  <span className={`${ENLACE} mt-auto pt-6`}>{TEXTOS[locale].verServicio}</span>
                </TarjetaEnlace>
              </Revela>
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-14 grid max-w-6xl gap-4 md:grid-cols-2">
          {[
            { to: BASES[locale].problemas, hub: TEXTOS[locale].hubProblemas },
            { to: BASES[locale].guias, hub: TEXTOS[locale].hubGuias },
          ].map(({ to, hub }) => (
            <Link key={to} to={to} className="tarjeta tarjeta-viva borde flex h-full flex-col p-7">
              <span className="etiqueta text-acento">{hub.etiqueta}</span>
              <span className="titulo mt-3 block text-[1.45rem] leading-[1.2]">{hub.titulo}</span>
              <span className="mt-2 block leading-[1.5] opacity-75">{hub.texto}</span>
              <span className={`${ENLACE} mt-auto pt-6`}>{hub.ver}</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

export function Contacto() {
  const { t } = useI18n();
  const c = t.contacto;
  const canales = [
    { etiqueta: c.whatsapp, valor: CONTACTO.telefono, href: whatsappLink(c.mensaje) },
    { etiqueta: c.correo, valor: CONTACTO.correo, href: `mailto:${CONTACTO.correo}` },
    { etiqueta: 'LinkedIn', valor: 'tomasalbertorodriguez', href: CONTACTO.linkedin },
    { etiqueta: 'GitHub', valor: 'TrodriTen', href: CONTACTO.github },
    { etiqueta: 'YouTube', valor: '@trodriten', href: CONTACTO.youtube },
    { etiqueta: VIDA_ACTIVA ? `Instagram · ${c.tecnologia}` : 'Instagram', valor: '@trodri.ten', href: CONTACTO.instagramTech },
    ...(VIDA_ACTIVA ? [{ etiqueta: `Instagram · ${c.vida}`, valor: '@tomas.rodriguez.p', href: CONTACTO.instagramVida }] : []),
  ];
  return (
    <>
      <Cartel palabra={c.palabra} etiqueta={c.etiqueta} titulo={c.titulo} texto={c.texto} />
      <section className="px-6 pb-[112px]">
        <ul className="mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {canales.map((canal, i) => (
            <li key={canal.etiqueta}>
              <Revela retraso={(i % 3) * 70} className="h-full">
                <a href={canal.href} target={canal.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer" className="tarjeta tarjeta-viva borde flex h-full items-center justify-between gap-4 p-6">
                  <span className="min-w-0">
                    <span className="etiqueta block text-acento">{canal.etiqueta}</span>
                    <span className="mt-2 block truncate text-lg font-extrabold">{canal.valor}</span>
                  </span>
                  <span aria-hidden="true" className="punto-tarjeta h-3.5 w-3.5 shrink-0 rounded-full bg-acento" />
                </a>
              </Revela>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export function NoEncontrada() {
  const { t, a } = useI18n();
  const n = t.noEncontrada;
  return (
    <>
      <Cartel palabra={n.palabra} etiqueta="404" titulo={n.titulo} texto={n.texto} />
      <div className="px-6 pb-[112px]">
        <div className="mx-auto max-w-6xl">
          <Boton to={a('inicio')}>{n.volver}</Boton>
        </div>
      </div>
    </>
  );
}
