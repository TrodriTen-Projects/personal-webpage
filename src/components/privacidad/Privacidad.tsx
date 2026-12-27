/**
 * Privacidad del sitio, montada una vez en Layout:
 *  - Medición: carga cada herramienta solo con su permiso y registra las
 *    páginas y los clics de contacto (WhatsApp, correo, teléfono).
 *  - Aviso de cookies: sale mientras no haya decisión y solo si hay alguna
 *    herramienta configurada (sin identificadores no hay nada que aceptar).
 *  - Centro de privacidad: se abre desde el pie y desde la política.
 */
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LEGAL, RESPONSABLE } from '../../content/legal';
import { useI18n } from '../../i18n';
import { privacidad, usePrivacidad, type Consentimiento } from '../../lib/privacidad';
import { applyConsent, hasCookieless, hasTracking, loadCloudflareBeacon, trackContactClick, trackPageView } from '../../lib/tracking';

const BOTON = 'rounded-full px-5 py-2.5 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-acento';
const LLENO = `${BOTON} bg-acento text-sobre-acento`;
const LINEA = `${BOTON} border-[1.5px] border-[color:var(--linea)] text-texto hover:border-texto`;

function Interruptor({ nombre, texto, activo, bloqueado = false, alCambiar }: { nombre: string; texto: string; activo: boolean; bloqueado?: boolean; alCambiar: (valor: boolean) => void }) {
  return (
    <label className={`borde flex items-start justify-between gap-4 rounded-2xl p-4 ${bloqueado ? 'opacity-60' : 'cursor-pointer'}`}>
      <span>
        <span className="block font-bold">{nombre}</span>
        <span className="mt-1 block text-sm leading-[1.45] opacity-75">{texto}</span>
      </span>
      <span className="relative mt-0.5 inline-flex shrink-0">
        <input type="checkbox" className="peer sr-only" checked={activo} disabled={bloqueado} onChange={(e) => alCambiar(e.target.checked)} />
        <span aria-hidden="true" className="h-6 w-11 rounded-full border-[1.5px] border-[color:var(--linea)] transition-colors peer-checked:border-acento peer-checked:bg-acento peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-acento" />
        <span aria-hidden="true" className="absolute left-[4px] top-[4px] h-4 w-4 rounded-full bg-texto transition-transform peer-checked:translate-x-5 peer-checked:bg-sobre-acento" />
      </span>
    </label>
  );
}

function Aviso({ europa }: { europa: boolean }) {
  const { locale, a } = useI18n();
  const T = LEGAL[locale].aviso;
  const C = LEGAL[locale].centro;
  const [preferencias, setPreferencias] = useState(false);
  const [eleccion, setEleccion] = useState<Consentimiento>({ analytics: false, ads: false });
  return (
    <div role="dialog" aria-label={T.etiqueta} data-privacidad className="fixed inset-x-0 bottom-[76px] z-[55] px-3 lg:bottom-4 lg:px-6">
      <div className="tarjeta borde mx-auto max-w-5xl p-5 shadow-[0_18px_60px_rgb(0_0_0/0.45)] md:p-6">
        {!preferencias ? (
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <p className="text-sm leading-[1.5] opacity-90 lg:max-w-[54ch]">
              {europa ? T.texto : T.textoFuera}{' '}
              <Link to={a('privacidad')} className="border-b border-acento font-bold text-acento">
                {T.politica}
              </Link>
            </p>
            <div className="flex shrink-0 flex-wrap gap-2.5">
              <button type="button" className={LINEA} onClick={() => setPreferencias(true)}>
                {T.preferencias}
              </button>
              <button type="button" className={LINEA} onClick={() => privacidad.decidir({ analytics: false, ads: false })}>
                {T.rechazar}
              </button>
              <button type="button" className={LLENO} onClick={() => privacidad.decidir({ analytics: true, ads: true })}>
                {T.aceptar}
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between gap-4">
              <h2 className="titulo text-[1.25rem]">{T.titulo}</h2>
              <button type="button" className="etiqueta opacity-70 hover:opacity-100" onClick={() => setPreferencias(false)}>
                {T.volver}
              </button>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <Interruptor nombre={C.medicion} texto={C.medicionTexto} activo={eleccion.analytics} alCambiar={(v) => setEleccion({ ...eleccion, analytics: v })} />
              <Interruptor nombre={C.publicidad} texto={C.publicidadTexto} activo={eleccion.ads} alCambiar={(v) => setEleccion({ ...eleccion, ads: v })} />
            </div>
            <div className="mt-5 flex flex-wrap justify-end gap-2.5">
              <button type="button" className={LINEA} onClick={() => privacidad.decidir({ analytics: false, ads: false })}>
                {T.rechazar}
              </button>
              <button type="button" className={LLENO} onClick={() => privacidad.decidir(eleccion)}>
                {T.guardar}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Centro() {
  const { locale } = useI18n();
  const C = LEGAL[locale].centro;
  const { consent, gpc } = usePrivacidad();
  const [confirmando, setConfirmando] = useState(false);
  const [borrado, setBorrado] = useState(false);
  const cerrarRef = useRef<HTMLButtonElement>(null);
  const actual: Consentimiento = consent ?? { analytics: false, ads: false };

  // Al abrir, el foco va al botón de cerrar; Escape cierra.
  useEffect(() => {
    cerrarRef.current?.focus();
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === 'Escape') privacidad.cerrar();
    };
    document.addEventListener('keydown', alTeclear);
    return () => document.removeEventListener('keydown', alTeclear);
  }, []);

  const decidir = (parcial: Partial<Consentimiento>) => {
    setBorrado(false);
    privacidad.decidir({ ...actual, ...parcial });
  };

  return (
    <div data-privacidad className="fixed inset-0 z-[70] grid place-items-center bg-black/70 p-4" onClick={() => privacidad.cerrar()}>
      <div role="dialog" aria-modal="true" aria-labelledby="centro-privacidad" className="tarjeta borde max-h-[88svh] w-full max-w-xl overflow-y-auto p-6 md:p-8" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <h2 id="centro-privacidad" className="titulo text-[1.6rem]">
            {C.titulo}
          </h2>
          <button ref={cerrarRef} type="button" className="etiqueta opacity-70 hover:opacity-100" onClick={() => privacidad.cerrar()}>
            {C.cerrar}
          </button>
        </div>

        {!hasTracking && !hasCookieless && <p className="mt-4 text-sm leading-[1.5] opacity-80">{C.sinMedicion}</p>}
        {gpc && <p className="borde mt-4 rounded-2xl border-acento p-4 text-sm leading-[1.5]">{C.gpc}</p>}

        <div className="mt-5 grid gap-3">
          <Interruptor nombre={C.medicion} texto={C.medicionTexto} activo={actual.analytics} alCambiar={(v) => decidir({ analytics: v })} />
          <Interruptor nombre={C.publicidad} texto={C.publicidadTexto} activo={actual.ads} bloqueado={gpc} alCambiar={(v) => decidir({ ads: v })} />
          <Interruptor nombre={C.noVender} texto={C.noVenderTexto} activo={!actual.ads} bloqueado={gpc} alCambiar={(v) => decidir({ ads: !v })} />
        </div>

        <div className="borde mt-6 rounded-2xl p-4">
          <h3 className="font-bold">{C.borrarTitulo}</h3>
          <p className="mt-1 text-sm leading-[1.45] opacity-75">{C.borrarTexto}</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {!confirmando ? (
              <button type="button" className={LINEA} onClick={() => setConfirmando(true)}>
                {C.borrar}
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className={LLENO}
                  onClick={() => {
                    privacidad.borrar();
                    setConfirmando(false);
                    setBorrado(true);
                  }}
                >
                  {C.confirmar}
                </button>
                <button type="button" className={LINEA} onClick={() => setConfirmando(false)}>
                  {C.cancelar}
                </button>
              </>
            )}
          </div>
          <p aria-live="polite" className="mt-3 text-sm">
            {borrado ? C.borrado : ''}
          </p>
        </div>

        <div className="mt-6">
          <h3 className="font-bold">{C.escritoTitulo}</h3>
          <p className="mt-1 text-sm leading-[1.45] opacity-75">
            {C.escritoTexto}{' '}
            <a href={`mailto:${RESPONSABLE.correo}`} className="border-b border-acento font-bold text-acento">
              {RESPONSABLE.correo}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Privacidad() {
  const { consent, abierto, listo, europa, gpc, avisoALaVista } = usePrivacidad();
  const { pathname } = useLocation();
  const analytics = Boolean(consent?.analytics);
  const ads = Boolean(consent?.ads);

  // Cada herramienta se carga solo con su permiso y se apaga si se retira.
  useEffect(() => {
    applyConsent({ analytics, ads });
  }, [analytics, ads]);

  // Una vista por página; al conceder un permiso se registra la página actual.
  useEffect(() => {
    if (analytics || ads) trackPageView(pathname);
  }, [analytics, ads, pathname]);

  // Conteo de visitas sin cookies: siempre fuera de Europa; en Europa, solo con permiso.
  useEffect(() => {
    if (listo && hasCookieless && (!europa || analytics)) loadCloudflareBeacon();
  }, [listo, europa, analytics]);

  // Fuera de Europa, seguir navegando después de ver el aviso autoriza la
  // medición (nunca la publicidad). El aviso debe llevar un momento a la vista,
  // y un clic dentro del propio aviso o del Centro de privacidad no cuenta.
  useEffect(() => {
    if (!listo || !hasTracking || consent !== null || europa || gpc) return;
    let visto = false;
    const espera = window.setTimeout(() => {
      visto = true;
    }, 1500);
    const alDesplazar = () => {
      if (visto && window.scrollY > 300) privacidad.continuar();
    };
    const alClic = (e: MouseEvent) => {
      if (visto && !(e.target instanceof Element && e.target.closest('[data-privacidad]'))) privacidad.continuar();
    };
    window.addEventListener('scroll', alDesplazar, { passive: true });
    document.addEventListener('click', alClic);
    return () => {
      window.clearTimeout(espera);
      window.removeEventListener('scroll', alDesplazar);
      document.removeEventListener('click', alClic);
    };
  }, [listo, consent, europa, gpc]);

  // El aviso que quedó a la vista tras aceptar al navegar se retira al cambiar de página.
  useEffect(() => {
    privacidad.avisoVisto();
  }, [pathname]);

  // Clics de contacto en cualquier parte del sitio. Sin permiso, tracking no envía nada.
  useEffect(() => {
    const alClic = (e: MouseEvent) => {
      const enlace = e.target instanceof Element ? e.target.closest('a[href]') : null;
      const href = enlace?.getAttribute('href') ?? '';
      if (href.startsWith('https://wa.me/')) trackContactClick('whatsapp');
      else if (href.startsWith('mailto:')) trackContactClick('email');
      else if (href.startsWith('tel:')) trackContactClick('phone');
    };
    document.addEventListener('click', alClic);
    return () => document.removeEventListener('click', alClic);
  }, []);

  if (!listo) return null;
  return (
    <>
      {(hasTracking || (hasCookieless && europa)) && (consent === null || avisoALaVista) && !abierto && <Aviso europa={europa} />}
      {abierto && <Centro />}
    </>
  );
}
