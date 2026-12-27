import { lazy } from 'react';
import { Link } from 'react-router-dom';
import { Boton, Encabezado, Revela } from '../components/ui/Basicos';
import HeroMundo from '../components/ui/HeroMundo';
import { useEscena } from '../hooks/useEscena';
import { AHORA, type GrupoId } from '../data/vida';
import { useI18n } from '../i18n';
import { CONTACTO } from '../lib/contacto';

// Las órbitas (three.js) solo se cargan en el navegador, cuando ya se ve la portada.
const Orbitas = lazy(() => import('../components/three/Orbitas.jsx'));

/** La versión quieta de las órbitas: para cuando no hay WebGL o se pidió reducir movimiento. */
function OrbitasFijas() {
  const orbitas = [
    { rx: 150, ry: 54, cuerpos: [{ a: 20, r: 12, hueso: true }] },
    { rx: 205, ry: 76, cuerpos: [{ a: 140, r: 16, hueso: false }] },
    { rx: 262, ry: 98, cuerpos: [{ a: 250, r: 14, hueso: true }] },
    { rx: 318, ry: 120, cuerpos: [{ a: 330, r: 18, hueso: true }] },
  ];
  return (
    <svg viewBox="-235 -235 470 470" className="h-full w-full overflow-visible">
      <g transform="rotate(-12)">
        {orbitas.map((o) => (
          <ellipse key={o.rx} rx={o.rx} ry={o.ry} fill="none" stroke="#0B0B0C" strokeOpacity="0.5" strokeWidth="1.5" />
        ))}
        <circle r="88" fill="#0B0B0C" />
        {orbitas.flatMap((o) =>
          o.cuerpos.map((c) => {
            const rad = (c.a * Math.PI) / 180;
            return <circle key={`${o.rx}-${c.a}`} cx={Math.cos(rad) * o.rx} cy={Math.sin(rad) * o.ry} r={c.r} fill={c.hueso ? '#F1ECDF' : '#0B0B0C'} stroke="#0B0B0C" strokeWidth={c.hueso ? 1.5 : 0} />;
          }),
        )}
      </g>
    </svg>
  );
}

/**
 * Portada del mundo Vida: amarilla, con el punto negro y sus órbitas de fondo
 * y el texto delante. Aún no hay fotos reales; aquí nunca van imágenes
 * generadas ni de stock.
 */
export default function Vida() {
  const { t, locale, a } = useI18n();
  const v = t.vida;
  const escena = useEscena(v.pilares.length);
  const grupos: GrupoId[] = ['bitacora', 'proceso', 'uso'];
  return (
    <>
      <HeroMundo
        palabra={v.palabra}
        palabraClase="-z-30"
        etiqueta={v.etiqueta}
        titulo={v.titulo}
        texto={v.texto}
        acciones={<Boton href={CONTACTO.instagramVida}>{v.seguir}</Boton>}
        temas={v.pilares.map((p) => ({ id: p.nombre, nombre: p.nombre }))}
        temasEtiqueta={v.pilaresEtiqueta}
        activo={escena.activo}
        alElegir={escena.elegir}
        con3d={escena.con3d}
        en3d={escena.en3d}
        fija={escena.fija}
        lista={escena.lista}
        escena={<Orbitas pilar={escena.activo} movil={escena.movil} onLista={escena.alListar} />}
        fijo={<OrbitasFijas />}
      />

      <section id={v.ahora.id} className="scroll-mt-24 px-6 pt-[72px]">
        <div className="mx-auto max-w-6xl">
          <Encabezado etiqueta={v.ahora.etiqueta} titulo={v.ahora.titulo} />
          {AHORA.items.length === 0 ? (
            <p className="tarjeta mt-8 flex items-center gap-3 p-5 text-[0.97rem]">
              <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-acento" />
              {v.ahora.vacio}
            </p>
          ) : (
            <>
              <ul className="mt-8 grid gap-3 md:grid-cols-2">
                {AHORA.items.map((item) => (
                  <li key={item.es} className="tarjeta flex items-start gap-3 p-5 text-[1.0625rem] leading-[1.5]">
                    <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-acento" />
                    {item[locale]}
                  </li>
                ))}
              </ul>
              {AHORA.actualizado && (
                <p className="etiqueta mt-4 opacity-70">
                  {v.ahora.actualizado} {AHORA.actualizado}
                </p>
              )}
            </>
          )}
        </div>
      </section>

      <section className="px-6 pt-[96px]">
        <div className="mx-auto max-w-6xl">
          <Encabezado etiqueta={v.seccionesEtiqueta} titulo={v.seccionesTitulo} />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {grupos.map((id, i) => (
              <li key={id}>
                <Revela retraso={i * 80} className="h-full">
                  <Link to={a(id)} className="tarjeta tarjeta-viva flex h-full flex-col p-6">
                    <span aria-hidden="true" className="punto-tarjeta h-3.5 w-3.5 rounded-full bg-acento" />
                    <h3 className="titulo mt-8 text-[1.6rem]">{v.grupos[id].etiqueta}</h3>
                    <p className="mt-2 text-[0.97rem] leading-[1.5] opacity-80">{v.grupos[id].texto}</p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {v.grupos[id].partes.map((parte) => (
                        <li key={parte.id} className="etiqueta rounded-full border-[1.5px] border-[color:var(--linea)] px-3 py-1.5 !text-[0.62rem]">
                          {parte.nombre}
                        </li>
                      ))}
                    </ul>
                  </Link>
                </Revela>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-[96px]">
        <div className="mx-auto max-w-6xl">
          <Encabezado etiqueta={v.pilaresEtiqueta} titulo={v.pilaresTitulo} />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {v.pilares.map((pilar, i) => (
              <li key={pilar.nombre}>
                <Revela retraso={i * 80} className="h-full">
                  <article className="tarjeta tarjeta-viva flex h-full flex-col p-6">
                    <span aria-hidden="true" className="punto-tarjeta h-3.5 w-3.5 rounded-full bg-acento" />
                    <h3 className="titulo mt-8 text-[1.4rem]">{pilar.nombre}</h3>
                    <p className="mt-2 text-[0.97rem] leading-[1.5] opacity-80">{pilar.texto}</p>
                  </article>
                </Revela>
              </li>
            ))}
          </ul>
          <p className="mt-12 max-w-[56ch] text-[1.0625rem] leading-[1.55] opacity-85">{v.nota}</p>
        </div>
      </section>
    </>
  );
}
