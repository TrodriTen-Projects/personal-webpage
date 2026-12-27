import { useEffect, useRef } from 'react';

/**
 * Escribe en el elemento una variable CSS que sigue al scroll, sin re-renderizar.
 * `calc` recibe el rectángulo del elemento y el alto de la ventana y devuelve el valor.
 * Con «reducir movimiento» no hace nada.
 */
export function useScrollVar<T extends HTMLElement>(nombre: string, calc: (rect: DOMRect, alto: number) => string) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let pendiente = 0;
    const medir = () => {
      pendiente = 0;
      el.style.setProperty(nombre, calc(el.getBoundingClientRect(), window.innerHeight));
    };
    const pedir = () => {
      if (!pendiente) pendiente = requestAnimationFrame(medir);
    };
    medir();
    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', pedir);
    return () => {
      window.removeEventListener('scroll', pedir);
      window.removeEventListener('resize', pedir);
      if (pendiente) cancelAnimationFrame(pendiente);
    };
  }, [nombre, calc]);
  return ref;
}
