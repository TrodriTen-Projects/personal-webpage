import { Suspense, type ReactNode } from 'react';
import { PalabraGigante, Punto } from './Basicos';

interface Tema {
  id: string;
  nombre: string;
}

/**
 * El hero de las dos portadas: la escena ocupa todo el fondo y el texto, con
 * sus botones, va delante y centrado. Un velo del color del mundo sube desde
 * abajo para que el texto se lea sobre la animación. Los temas son
 * opcionales: solo van donde la escena cambia con ellos (Vida).
 *
 * `escena` es la versión 3D (se monta solo si se puede) y `fijo` la versión
 * quieta, que solo aparece cuando ya se sabe que no habrá 3D: no hay WebGL o
 * la persona pidió reducir movimiento. Mientras el 3D carga no se muestra
 * ninguna imagen de reemplazo; la escena entra con un fundido.
 */
export default function HeroMundo({
  palabra,
  palabraClase,
  etiqueta,
  etiquetaClase = '',
  titulo,
  texto,
  acciones,
  temas = [],
  temasEtiqueta = '',
  activo = 0,
  alElegir,
  con3d,
  en3d,
  fija,
  lista,
  escena,
  fijo,
}: {
  palabra: string;
  palabraClase: string;
  etiqueta: string;
  etiquetaClase?: string;
  titulo: string;
  texto: string;
  acciones: ReactNode;
  temas?: Tema[];
  temasEtiqueta?: string;
  activo?: number;
  alElegir?: (i: number) => void;
  con3d: boolean;
  en3d: boolean;
  fija: boolean;
  lista: boolean;
  escena: ReactNode;
  fijo: ReactNode;
}) {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {con3d && (
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-20 transition-opacity duration-700 ${lista ? 'opacity-100' : 'opacity-0'}`}>
          <Suspense fallback={null}>{escena}</Suspense>
        </div>
      )}
      <div aria-hidden="true" className={`pointer-events-none absolute left-1/2 top-[13svh] -z-20 aspect-square w-[min(62vw,42svh,430px)] -translate-x-1/2 transition-opacity duration-700 ${fija ? 'opacity-100' : 'opacity-0'}`}>
        {fijo}
      </div>
      <PalabraGigante palabra={palabra} className={`top-[15%] lg:top-[8%] ${palabraClase}`} />
      {/* Velo: denso abajo, donde va el texto; arriba la escena queda limpia. */}
      <div aria-hidden="true" className="velo-hero pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[68%]" />

      <div className="mx-auto mt-auto flex w-full max-w-4xl flex-col items-center px-6 pb-28 pt-[41svh] text-center lg:pb-12 lg:pt-[47svh]">
        <p className={`etiqueta ${etiquetaClase}`}>{etiqueta}</p>
        <h1 className="titulo mt-4 max-w-[21ch] text-balance text-[clamp(2rem,min(5vw,7.4svh),4.2rem)]">
          {titulo}
          <Punto />
        </h1>
        <p className="mt-4 max-w-[56ch] text-[1.0625rem] leading-[1.55] opacity-85 lg:mt-5">{texto}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">{acciones}</div>
        {en3d && temas.length > 1 && (
          <div role="group" aria-label={temasEtiqueta} className="mt-6 flex flex-wrap justify-center gap-2">
            {temas.map((tema, i) => (
              <button
                key={tema.id}
                type="button"
                onClick={() => alElegir?.(i)}
                aria-pressed={activo === i}
                className={`etiqueta rounded-full border-[1.5px] px-3 py-2 !text-[0.66rem] transition-colors duration-300 ${activo === i ? 'border-acento bg-acento text-sobre-acento' : 'border-[color:var(--linea)] hover:border-texto'}`}
              >
                {tema.nombre}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
