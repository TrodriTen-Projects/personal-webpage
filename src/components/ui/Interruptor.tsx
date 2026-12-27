import { useEffect, useRef, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { useI18n } from '../../i18n';

type DocConTransicion = Document & { startViewTransition?: (cb: () => void) => unknown };

/**
 * El interruptor Tech / Vida: el momento firma del sitio. Es un enlace real
 * (`/` y `/vida` se pueden compartir); al tocarlo, el mundo nuevo se abre
 * desde el punto con un barrido circular. Sin soporte o con «reducir
 * movimiento», navega sin animación.
 */
export default function Interruptor() {
  const { t, mundo, a } = useI18n();
  const navigate = useNavigate();
  const punto = useRef<HTMLSpanElement>(null);
  const enVida = mundo === 'vida';
  const destino = enVida ? a('inicio') : a('vida');

  // Las dos portadas quedan en memoria para que el cambio no muestre una pantalla de carga.
  useEffect(() => {
    void import('../../pages/Home');
    void import('../../pages/Vida');
  }, []);

  const cambiar = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    const doc = document as DocConTransicion;
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!doc.startViewTransition || quieto) {
      navigate(destino);
      window.scrollTo(0, 0);
      return;
    }
    const caja = punto.current?.getBoundingClientRect();
    if (caja) {
      document.documentElement.style.setProperty('--vt-x', `${caja.left + caja.width / 2}px`);
      document.documentElement.style.setProperty('--vt-y', `${caja.top + caja.height / 2}px`);
    }
    doc.startViewTransition(() => {
      flushSync(() => navigate(destino));
      window.scrollTo(0, 0);
    });
  };

  return (
    <a
      href={destino}
      onClick={cambiar}
      role="switch"
      aria-checked={enVida}
      aria-label={t.nav.mundo}
      className={`etiqueta relative flex h-9 items-center gap-2 rounded-full border-[1.5px] border-texto px-1.5 !text-[0.68rem] ${enVida ? 'flex-row-reverse' : ''}`}
    >
      <span ref={punto} aria-hidden="true" className="h-5 w-5 rounded-full bg-[var(--punto)]" />
      <span className={enVida ? 'pl-2' : 'pr-2 sm:pr-0'}>{enVida ? t.nav.mundoVida : t.nav.mundoTech}</span>
      <span className={`hidden opacity-45 sm:inline ${enVida ? '' : 'pr-2'}`}>{enVida ? t.nav.mundoTech : t.nav.mundoVida}</span>
    </a>
  );
}
