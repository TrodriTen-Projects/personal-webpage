import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useReveal } from '../../hooks/useReveal';
import { useScrollVar } from '../../hooks/useScrollVar';

/** El punto de la marca: siempre un círculo, nunca el carácter «.». */
export function Punto({ className = '' }: { className?: string }) {
  return <span aria-hidden="true" className={`punto ${className}`} />;
}

/** Objeto 3D generado ([IA]), decorativo: flota en bucle lento. */
export function Objeto({ nombre, className = '', giro = 0, dur = 7, desfase = 0 }: { nombre: string; className?: string; giro?: number; dur?: number; desfase?: number }) {
  const style = { '--giro': `${giro}deg`, '--dur': `${dur}s`, '--desfase': `${desfase}s` } as CSSProperties;
  return <img src={`/objetos/${nombre}-ia.webp`} alt="" aria-hidden="true" width={1024} height={1024} loading="lazy" decoding="async" draggable={false} className={`flota pointer-events-none select-none ${className}`} style={style} />;
}

const desplazar = (rect: DOMRect, alto: number) => `${(((rect.top + rect.height / 2) / alto - 0.5) * -6).toFixed(2)}%`;

/** La palabra gigante de cada cartel: detrás de todo y apenas distinta del fondo. */
export function PalabraGigante({ palabra, className = '' }: { palabra: string; className?: string }) {
  const ref = useScrollVar<HTMLDivElement>('--x', desplazar);
  return (
    <div ref={ref} aria-hidden="true" className={`palabra-gigante pointer-events-none absolute inset-x-0 text-center ${className}`} style={{ transform: 'translateX(var(--x, 0))' }}>
      {palabra}
    </div>
  );
}

/** Entrada por scroll, con retraso opcional para escalonar hermanos. */
export function Revela({ children, retraso = 0, className = '' }: { children: ReactNode; retraso?: number; className?: string }) {
  const { ref, visible } = useReveal<HTMLDivElement>(0.12);
  return (
    <div ref={ref} className={`revela ${visible ? 'visible' : ''} ${className}`} style={{ '--retraso': `${retraso}ms` } as CSSProperties}>
      {children}
    </div>
  );
}

const BOTON = 'inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-[0.9rem] font-extrabold sm:px-5 sm:text-[0.95rem] transition-transform duration-200 hover:-translate-y-0.5';

export function Boton({ to, href, children, variante = 'lleno' }: { to?: string; href?: string; children: ReactNode; variante?: 'lleno' | 'linea' }) {
  const clase = `${BOTON} ${variante === 'lleno' ? 'bg-acento text-sobre-acento' : 'border-[1.5px] border-texto text-texto'}`;
  if (to) return <Link to={to} className={clase}>{children}</Link>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className={clase}>{children}</a>;
}

/** Tarjeta que enlaza: a una página del sitio si hay `to`; si no, a una dirección externa en otra pestaña. */
export function TarjetaEnlace({ to, href, className, children }: { to: string | null; href: string; className: string; children: ReactNode }) {
  if (to) return <Link to={to} className={className}>{children}</Link>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}

/** Cabecera de sección: etiqueta en mono y título. */
export function Encabezado({ etiqueta, titulo, className = '' }: { etiqueta: string; titulo: string; className?: string }) {
  return (
    <div className={className}>
      <p className="etiqueta text-acento">{etiqueta}</p>
      <h2 className="titulo mt-3 text-[clamp(1.7rem,3.4vw,2.75rem)]">{titulo}</h2>
    </div>
  );
}

/** Cartel de página interior: palabra gigante, etiqueta y título. */
export function Cartel({ palabra, etiqueta, titulo, texto }: { palabra: string; etiqueta: string; titulo: string; texto?: string }) {
  return (
    <section className="relative isolate overflow-hidden px-6 pb-14 pt-36 md:pb-20 md:pt-44">
      <PalabraGigante palabra={palabra} className="top-16 -z-10 md:top-10" />
      <div className="mx-auto max-w-6xl">
        <p className="etiqueta text-acento">{etiqueta}</p>
        <h1 className="titulo mt-4 max-w-3xl text-[clamp(2.2rem,5vw,4rem)]">
          {titulo}
          {/* Un título que termina en pregunta o exclamación no lleva además el punto. */}
          {!/[?!]$/.test(titulo) && <Punto />}
        </h1>
        {texto && <p className="mt-5 max-w-[60ch] text-[1.0625rem] leading-[1.55] opacity-80">{texto}</p>}
      </div>
    </section>
  );
}
