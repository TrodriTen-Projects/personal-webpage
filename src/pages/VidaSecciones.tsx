import { Cartel, Revela } from '../components/ui/Basicos';
import { FICHAS, type Ficha, type GrupoId, type ParteId } from '../data/vida';
import { useI18n } from '../i18n';
import type { Locale } from '../i18n/config';

const ENLACE = 'etiqueta mt-5 self-start border-b-[1.5px] border-acento pb-1 text-acento';

function Tarjeta({ ficha, locale, abrir }: { ficha: Ficha; locale: Locale; abrir: string }) {
  return (
    <article className="tarjeta tarjeta-viva flex h-full flex-col overflow-hidden">
      {ficha.foto && <img src={ficha.foto} alt="" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />}
      <div className="flex flex-1 flex-col p-6">
        {ficha.fecha && <p className="etiqueta !text-[0.66rem] opacity-70">{ficha.fecha}</p>}
        <h3 className="titulo mt-2 text-[1.3rem]">{ficha.titulo[locale]}</h3>
        {ficha.nota && <p className="mt-2 text-[0.97rem] leading-[1.5] opacity-80">{ficha.nota[locale]}</p>}
        {ficha.enlace && (
          <a href={ficha.enlace} target="_blank" rel="noopener noreferrer" className={ENLACE}>
            {abrir}
          </a>
        )}
      </div>
    </article>
  );
}

/** Una sección de la barra de Vida: su cartel y, debajo, cada una de sus partes con lo que tenga. */
function Grupo({ id }: { id: GrupoId }) {
  const { t, locale } = useI18n();
  const grupo = t.vida.grupos[id];
  return (
    <>
      <Cartel palabra={grupo.palabra} etiqueta={grupo.etiqueta} titulo={grupo.titulo} texto={grupo.texto} />
      <div className="px-6 pb-[112px]">
        <div className="mx-auto max-w-6xl">
          <nav aria-label={grupo.etiqueta}>
            <ul className="flex flex-wrap gap-2">
              {grupo.partes.map((parte) => (
                <li key={parte.id}>
                  <a href={`#${parte.id}`} className="etiqueta block rounded-full border-[1.5px] border-texto px-4 py-2.5 !text-[0.68rem] transition-colors duration-200 hover:bg-acento hover:text-sobre-acento">
                    {parte.nombre}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          {grupo.partes.map((parte, i) => {
            const fichas = FICHAS[parte.id as ParteId];
            return (
              <section key={parte.id} id={parte.id} className="scroll-mt-24 pt-16">
                <Revela>
                  <p className="etiqueta opacity-70">{String(i + 1).padStart(2, '0')}</p>
                  <h2 className="titulo mt-2 text-[clamp(1.7rem,3.2vw,2.6rem)]">{parte.nombre}</h2>
                  <p className="mt-3 max-w-[58ch] text-[1.0625rem] leading-[1.55] opacity-85">{parte.texto}</p>
                </Revela>
                {fichas.length === 0 ? (
                  <p className="tarjeta mt-7 flex items-center gap-3 p-5 text-[0.97rem]">
                    <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-acento" />
                    {parte.vacio}
                  </p>
                ) : (
                  <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {fichas.map((ficha) => (
                      <li key={ficha.titulo.es}>
                        <Tarjeta ficha={ficha} locale={locale} abrir={t.vida.abrir} />
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}

export const Bitacora = () => <Grupo id="bitacora" />;
export const Proceso = () => <Grupo id="proceso" />;
export const LoQueUso = () => <Grupo id="uso" />;
