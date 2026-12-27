import { useScrollVar } from '../../hooks/useScrollVar';
import { Revela } from './Basicos';

export interface Hito {
  cargo: string;
  empresa: string;
  lugar: string;
  periodo: string;
  texto: string;
}

const avance = (rect: DOMRect, alto: number) => Math.min(1, Math.max(0, (alto * 0.62 - rect.top) / rect.height)).toFixed(3);

/**
 * La línea de tiempo de siempre: línea vertical con tarjetas alternadas.
 * Cada hito es un punto, y la línea se dibuja con el scroll.
 */
export default function LineaTiempo({ hitos, compacta = false }: { hitos: Hito[]; compacta?: boolean }) {
  const ref = useScrollVar<HTMLOListElement>('--avance', avance);
  return (
    <ol ref={ref} className="relative mx-auto max-w-5xl" style={{ '--avance': 1 } as React.CSSProperties}>
      <span aria-hidden="true" className="linea-base absolute bottom-0 left-[9px] top-2 w-[2px] md:left-1/2 md:-ml-px" />
      <span aria-hidden="true" className="linea-viva absolute bottom-0 left-[9px] top-2 w-[2px] md:left-1/2 md:-ml-px" />
      {hitos.map((hito, i) => {
        const izquierda = i % 2 === 0;
        return (
          <li key={`${hito.empresa}-${hito.periodo}`} className={`relative pb-10 pl-10 md:grid md:grid-cols-2 md:gap-x-16 md:pl-0 ${compacta ? 'md:pb-8' : 'md:pb-14'}`}>
            <span aria-hidden="true" className="absolute -left-[3px] top-1.5 h-[26px] w-[26px] rounded-full border-[6px] border-fondo bg-acento md:left-1/2 md:-ml-[13px]" />
            <Revela className={izquierda ? 'md:col-start-1 md:text-right' : 'md:col-start-2'}>
              <article className="tarjeta borde p-6 md:p-7">
                <p className="etiqueta text-acento">{hito.periodo}</p>
                <h3 className="titulo mt-3 text-[1.35rem] md:text-2xl">{hito.cargo}</h3>
                <p className="mt-1.5 font-semibold">
                  {hito.empresa} <span className="font-normal opacity-60">· {hito.lugar}</span>
                </p>
                {!compacta && <p className="mt-4 text-[0.98rem] leading-[1.55] opacity-80 md:text-left">{hito.texto}</p>}
              </article>
            </Revela>
          </li>
        );
      })}
    </ol>
  );
}
