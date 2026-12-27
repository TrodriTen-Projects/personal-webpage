/**
 * Política de tratamiento de datos personales (incluye la de cookies), en los
 * dos idiomas. El texto está en src/content/legal.ts.
 */
import { Cartel } from '../components/ui/Basicos';
import { LEGAL, RESPONSABLE } from '../content/legal';
import { useI18n } from '../i18n';
import { privacidad } from '../lib/privacidad';

export function PoliticaDatos() {
  const { locale } = useI18n();
  const P = LEGAL[locale].politica;
  const C = LEGAL[locale].centro;
  const fecha = new Date(`${RESPONSABLE.vigencia}T12:00:00`).toLocaleDateString(P.fechas, { day: 'numeric', month: 'long', year: 'numeric' });
  return (
    <>
      <Cartel palabra={P.palabra} etiqueta={P.etiqueta} titulo={P.titulo} texto={P.resumen} />
      <article className="px-6 pb-[112px]">
        <div className="mx-auto max-w-3xl">
          <p className="etiqueta opacity-70">
            {P.vigente} <time dateTime={RESPONSABLE.vigencia}>{fecha}</time>
          </p>
          {P.secciones.map((seccion) => (
            <section key={seccion.titulo} className="pt-12">
              <h2 className="titulo text-[clamp(1.35rem,2.6vw,1.8rem)] leading-[1.2]">{seccion.titulo}</h2>
              {seccion.parrafos?.map((texto) => (
                <p key={texto} className="mt-4 leading-[1.65] opacity-90">
                  {texto}
                </p>
              ))}
              {seccion.lista && (
                <ul className="mt-4 grid gap-3">
                  {seccion.lista.map((item) => (
                    <li key={item} className="flex items-start gap-3 leading-[1.6]">
                      <span aria-hidden="true" className="mt-[0.62rem] h-2 w-2 shrink-0 rounded-full bg-acento" />
                      <span className="opacity-90">{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {seccion.cookies && (
                <div role="region" aria-label={P.tabla.titulo} tabIndex={0} className="borde mt-6 overflow-x-auto rounded-2xl">
                  <table className="w-full min-w-[38rem] border-collapse text-left text-sm">
                    <caption className="sr-only">{P.tabla.titulo}</caption>
                    <thead>
                      <tr>
                        {P.tabla.columnas.map((columna) => (
                          <th key={columna} scope="col" className="etiqueta border-b border-[color:var(--linea)] p-4 !text-[0.66rem]">
                            {columna}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {P.tabla.filas.map((fila) => (
                        <tr key={fila.nombre} className="align-top">
                          <th scope="row" className="border-b border-[color:var(--linea)] p-4 font-mono font-semibold">
                            {fila.nombre}
                          </th>
                          <td className="border-b border-[color:var(--linea)] p-4">{fila.proveedor}</td>
                          <td className="border-b border-[color:var(--linea)] p-4 opacity-85">{fila.finalidad}</td>
                          <td className="border-b border-[color:var(--linea)] p-4 opacity-85">{fila.cuando}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {seccion.cierre?.map((texto) => (
                <p key={texto} className="mt-4 leading-[1.65] opacity-90">
                  {texto}
                </p>
              ))}
              {seccion.centro && (
                <button type="button" onClick={() => privacidad.abrir()} className="etiqueta mt-5 border-b-[1.5px] border-acento pb-1 text-acento">
                  {C.abrir}
                </button>
              )}
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
