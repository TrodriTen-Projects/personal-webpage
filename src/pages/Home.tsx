import { lazy } from 'react';
import { Link } from 'react-router-dom';
import { Boton, Encabezado, Objeto, Revela, TarjetaEnlace } from '../components/ui/Basicos';
import { BASES, lasGuias, rutaGuia, rutaServicio } from '../content/indice';
import { TEXTOS } from '../content/textos';
import HeroMundo from '../components/ui/HeroMundo';
import LineaTiempo from '../components/ui/LineaTiempo';
import ReticulaFija from '../components/ui/ReticulaFija';
import { useEscena } from '../hooks/useEscena';
import { useI18n } from '../i18n';
import { CONTACTO, whatsappLink } from '../lib/contacto';

// La jaula planetaria (three.js) pesa: solo se carga en el navegador, cuando ya se ve la portada.
const Escena = lazy(() => import('../components/three/Escena.jsx'));

/**
 * Portada del mundo Tech. El hero conserva la animación de la web anterior:
 * la jaula planetaria rodeada de estrellas, de fondo y a todo el ancho, con una
 * retícula de puntos adentro y el punto de la marca en su centro. El texto y
 * los botones van delante. Sin WebGL o con «reducir movimiento» queda la
 * versión fija: la misma retícula, dibujada en plano.
 */
export default function Home() {
  const { t, a, locale } = useI18n();
  const escena = useEscena();
  const redes = [
    { nombre: 'Instagram', usuario: '@trodri.ten', href: CONTACTO.instagramTech },
    { nombre: 'YouTube', usuario: '@trodriten', href: CONTACTO.youtube },
    { nombre: 'LinkedIn', usuario: 'Tomás Rodríguez', href: CONTACTO.linkedin },
    { nombre: 'GitHub', usuario: 'TrodriTen', href: CONTACTO.github },
  ];
  return (
    <>
      <HeroMundo
        palabra={t.tech.palabra}
        palabraClase="-z-10 mix-blend-lighten"
        etiqueta={t.tech.etiqueta}
        etiquetaClase="text-acento"
        titulo={t.tech.titulo}
        texto={t.tech.texto}
        acciones={
          <>
            <Boton href={CONTACTO.instagramTech}>{t.tech.seguir}</Boton>
            <Boton to={a('servicios')} variante="linea">{t.tech.servicios}</Boton>
          </>
        }
        con3d={escena.con3d}
        en3d={escena.en3d}
        fija={escena.fija}
        lista={escena.lista}
        escena={<Escena movil={escena.movil} onLista={escena.alListar} />}
        fijo={<ReticulaFija className="absolute inset-[4%] h-[92%] w-[92%]" />}
      />

      <section className="px-6 py-[72px]">
        <div className="mx-auto max-w-6xl">
          <Encabezado etiqueta={t.tech.pilaresEtiqueta} titulo={t.tech.pilaresTitulo} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.pilares.map((pilar, i) => (
              <li key={pilar.id}>
                <Revela retraso={i * 80} className="h-full">
                  <article className="tarjeta tarjeta-viva borde flex h-full flex-col p-6">
                    <Objeto nombre={pilar.objeto} className="-ml-2 w-28" dur={6 + i} desfase={-i} />
                    <h3 className="titulo mt-4 text-[1.4rem]">{pilar.nombre}</h3>
                    <p className="mt-2 text-[0.97rem] leading-[1.5] opacity-75">{pilar.texto}</p>
                  </article>
                </Revela>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-[112px]">
        <div className="mx-auto max-w-6xl">
          <Encabezado etiqueta={t.servicios.etiqueta} titulo={t.servicios.titulo} />
          <p className="mt-4 max-w-[58ch] text-[1.0625rem] leading-[1.55] opacity-80">{t.servicios.texto}</p>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {t.servicios.items.map((s, i) => (
              <li key={s.id}>
                <Revela retraso={(i % 2) * 90} className="h-full">
                  <TarjetaEnlace to={rutaServicio(s.id, locale)} href={whatsappLink(s.whatsapp)} className="tarjeta tarjeta-viva borde group flex h-full items-start gap-5 p-6 md:p-7">
                    <span aria-hidden="true" className="punto-tarjeta mt-2 h-3.5 w-3.5 shrink-0 rounded-full bg-acento" />
                    <span className="flex-1">
                      <span className="titulo block text-[1.35rem]">{s.titulo}</span>
                      <span className="mt-2 block text-[0.97rem] leading-[1.5] opacity-75">{s.texto}</span>
                      <span className="etiqueta mt-5 inline-block border-b-[1.5px] border-acento pb-1 text-acento">
                        {TEXTOS[locale].verServicio}
                      </span>
                    </span>
                  </TarjetaEnlace>
                </Revela>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 pb-[112px]">
        <div className="mx-auto max-w-6xl">
          <Encabezado etiqueta={TEXTOS[locale].hubGuias.etiqueta} titulo={TEXTOS[locale].hubGuias.titulo} />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {lasGuias(locale)
              .slice(0, 3)
              .map((guia, i) => (
                <li key={guia.slug}>
                  <Revela retraso={i * 80} className="h-full">
                    <Link to={rutaGuia(guia.slug, locale)} className="tarjeta tarjeta-viva borde flex h-full flex-col p-6">
                      <span className="etiqueta !text-[0.66rem] text-acento">
                        {guia.pilar} · {guia.minutos} min
                      </span>
                      <span className="titulo mt-4 block text-[1.2rem] leading-[1.25]">{guia.titulo}</span>
                      <span className="etiqueta mt-auto self-start border-b-[1.5px] border-acento pb-1 pt-6 text-acento">{TEXTOS[locale].guia.leer}</span>
                    </Link>
                  </Revela>
                </li>
              ))}
          </ul>
          <div className="etiqueta mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <Link to={BASES[locale].guias} className="border-b-[1.5px] border-acento pb-1 text-acento">
              {TEXTOS[locale].guia.todas}
            </Link>
            <Link to={BASES[locale].problemas} className="border-b-[1.5px] border-acento pb-1 text-acento">
              {TEXTOS[locale].hubProblemas.etiqueta}
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-[72px]">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Encabezado etiqueta={t.tech.trayectoriaEtiqueta} titulo={t.tech.trayectoriaTitulo} />
            <Link to={a('experiencia')} className="etiqueta border-b-[1.5px] border-acento pb-1 text-acento">
              {t.tech.verLinea}
            </Link>
          </div>
          <div className="mt-12">
            <LineaTiempo hitos={t.experiencia.items.slice(0, 3)} compacta />
          </div>
        </div>
      </section>

      <section className="px-6 pb-[112px] pt-[72px]">
        <div className="mx-auto max-w-6xl">
          <Encabezado etiqueta={t.tech.seguirEtiqueta} titulo={t.tech.seguirTitulo} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {redes.map((red) => (
              <li key={red.nombre}>
                <a href={red.href} target="_blank" rel="noopener noreferrer" className="tarjeta tarjeta-viva borde flex items-center justify-between gap-4 p-6">
                  <span>
                    <span className="etiqueta block text-acento">{red.nombre}</span>
                    <span className="mt-2 block text-lg font-extrabold">{red.usuario}</span>
                  </span>
                  <span aria-hidden="true" className="punto-tarjeta h-3.5 w-3.5 shrink-0 rounded-full bg-acento" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
