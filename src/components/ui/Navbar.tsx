import { Backpack, BriefcaseBusiness, FileText, FolderKanban, GraduationCap, House, Mail, NotebookPen, Repeat, ShieldCheck, SquareTerminal, UserRound, type LucideIcon } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n';
import { VIDA_ACTIVA, type RutaId } from '../../i18n/config';
import Interruptor from './Interruptor';
import { LogoTomas, LogoTrodriten } from './Logo';

const DOCK_TECH: { id: RutaId; Icono: LucideIcon }[] = [
  { id: 'inicio', Icono: SquareTerminal },
  { id: 'sobre', Icono: UserRound },
  { id: 'servicios', Icono: ShieldCheck },
  { id: 'experiencia', Icono: BriefcaseBusiness },
  { id: 'proyectos', Icono: FolderKanban },
  { id: 'educacion', Icono: GraduationCap },
  { id: 'publicaciones', Icono: FileText },
  { id: 'contacto', Icono: Mail },
];

/** Vida tiene su propia barra: cuatro entradas con nombre, y dentro de cada una sus partes. */
const DOCK_VIDA: { id: 'vida' | 'bitacora' | 'proceso' | 'uso'; Icono: LucideIcon }[] = [
  { id: 'vida', Icono: House },
  { id: 'bitacora', Icono: NotebookPen },
  { id: 'proceso', Icono: Repeat },
  { id: 'uso', Icono: Backpack },
];

/** La barra de iconos de siempre, redibujada: arriba en escritorio y abajo en el celular. */
function DockTech({ className = '' }: { className?: string }) {
  const { t, id, seccion, a } = useI18n();
  // En una guía no se marca ningún icono: no es la portada.
  const actual = id ?? (seccion === 'servicios' ? seccion : null);
  return (
    <nav aria-label={t.nav.secciones} className={className}>
      <ul className="flex items-center gap-1.5">
        {DOCK_TECH.map(({ id, Icono }) => {
          const activo = actual === id;
          return (
            <li key={id}>
              <Link
                to={a(id)}
                aria-label={t.nav[id]}
                aria-current={activo ? 'page' : undefined}
                title={t.nav[id]}
                className={`grid h-10 w-10 place-items-center rounded-[10px] border-[1.5px] transition-colors duration-200 ${activo ? 'border-acento bg-acento text-sobre-acento' : 'border-[color:var(--linea)] text-texto hover:border-texto'}`}
              >
                <Icono aria-hidden="true" size={18} strokeWidth={2} />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/**
 * La barra de Vida. Arriba (escritorio) cada entrada lleva su nombre y, al
 * pasar el cursor o llegar con el teclado, despliega sus partes. Solo hay un
 * desplegable abierto a la vez y se cierra al elegir. Abajo (celular) va el
 * icono con el nombre debajo; las partes se eligen dentro de la página.
 */
function DockVida({ abajo = false, className = '' }: { abajo?: boolean; className?: string }) {
  const { t, id: actual, a } = useI18n();
  const [abierto, setAbierto] = useState<string | null>(null);
  // Al elegir, el desplegable se cierra y el enlace suelta el foco, para que no quede abierto.
  const cerrar = () => {
    setAbierto(null);
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  };
  const partesDe = (id: (typeof DOCK_VIDA)[number]['id']) => (id === 'vida' ? [{ id: t.vida.ahora.id, nombre: t.vida.ahora.etiqueta }] : t.vida.grupos[id].partes);
  return (
    <nav aria-label={t.nav.secciones} className={className}>
      <ul className={`flex items-center ${abajo ? 'gap-1.5' : 'gap-2'}`}>
        {DOCK_VIDA.map(({ id, Icono }) => {
          const activo = actual === id;
          const nombre = id === 'vida' ? t.nav.vidaInicio : t.nav[id];
          const estado = activo ? 'border-acento bg-acento text-sobre-acento' : 'border-[color:var(--linea)] text-texto hover:border-texto';
          if (abajo) {
            return (
              <li key={id}>
                <Link to={a(id)} aria-current={activo ? 'page' : undefined} className={`flex h-12 w-[5.3rem] flex-col items-center justify-center gap-1 rounded-[10px] border-[1.5px] transition-colors duration-200 ${estado}`}>
                  <Icono aria-hidden="true" size={17} strokeWidth={2} />
                  <span className="etiqueta !text-[0.56rem] !tracking-[0.08em]">{nombre}</span>
                </Link>
              </li>
            );
          }
          return (
            <li
              key={id}
              className="relative"
              onMouseEnter={() => setAbierto(id)}
              onMouseLeave={() => setAbierto((cual) => (cual === id ? null : cual))}
              onFocus={(e) => {
                if (e.target.matches(':focus-visible')) setAbierto(id);
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setAbierto((cual) => (cual === id ? null : cual));
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') cerrar();
              }}
            >
              <Link to={a(id)} onClick={cerrar} aria-current={activo ? 'page' : undefined} className={`flex h-10 items-center gap-2 rounded-[10px] border-[1.5px] px-3.5 transition-colors duration-200 ${estado}`}>
                <Icono aria-hidden="true" size={17} strokeWidth={2} />
                <span className="etiqueta !text-[0.68rem]">{nombre}</span>
              </Link>
              <div className={`absolute left-1/2 top-full z-10 -translate-x-1/2 pt-2 transition-opacity duration-150 ${abierto === id ? 'visible opacity-100' : 'invisible opacity-0'}`}>
                <ul className="min-w-44 rounded-[12px] border-[1.5px] border-texto bg-fondo p-1.5">
                  {partesDe(id).map((parte) => (
                    <li key={parte.id}>
                      <Link to={`${a(id)}#${parte.id}`} onClick={cerrar} className="etiqueta block whitespace-nowrap rounded-[8px] px-3 py-2.5 !text-[0.68rem] hover:bg-acento hover:text-sobre-acento">
                        {parte.nombre}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default function Navbar() {
  const { t, otro, alterno, mundo, a } = useI18n();
  const enVida = mundo === 'vida';
  const Logo = enVida ? LogoTomas : LogoTrodriten;
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 bg-fondo/85 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
          <Link to={enVida ? a('vida') : a('inicio')} aria-label={t.marca.nombre} className="shrink-0">
            <Logo className={enVida ? 'h-[19px] w-auto md:h-[22px]' : 'h-[22px] w-auto md:h-[26px]'} />
          </Link>
          {enVida ? <DockVida className="hidden lg:block" /> : <DockTech className="hidden lg:block" />}
          <div className="flex items-center gap-2.5">
            <Link to={alterno} hrefLang={otro} lang={otro} aria-label={t.nav.idiomaLargo} className="etiqueta grid h-9 place-items-center rounded-full border-[1.5px] border-[color:var(--linea)] px-3 !text-[0.68rem] hover:border-texto">
              {otro.toUpperCase()}
            </Link>
            {VIDA_ACTIVA && <Interruptor />}
          </div>
        </div>
      </header>
      <div className="fixed inset-x-0 bottom-0 z-50 flex justify-center bg-fondo/90 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-md lg:hidden">
        {enVida ? <DockVida abajo /> : <DockTech />}
      </div>
    </>
  );
}
