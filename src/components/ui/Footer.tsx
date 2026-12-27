import { Link } from 'react-router-dom';
import { BASES } from '../../content/indice';
import { LEGAL } from '../../content/legal';
import { TEXTOS } from '../../content/textos';
import { useI18n } from '../../i18n';
import { CONTACTO } from '../../lib/contacto';
import { privacidad } from '../../lib/privacidad';
import { LogoTomas, LogoTrodriten } from './Logo';

export default function Footer() {
  const { t, mundo, locale, a } = useI18n();
  const Logo = mundo === 'vida' ? LogoTomas : LogoTrodriten;
  const redes = [
    { nombre: 'Instagram', href: mundo === 'vida' ? CONTACTO.instagramVida : CONTACTO.instagramTech },
    // YouTube, LinkedIn y GitHub son solo de Tecnología.
    ...(mundo === 'vida' ? [] : [{ nombre: 'YouTube', href: CONTACTO.youtube }]),
    { nombre: 'LinkedIn', href: CONTACTO.linkedin },
    { nombre: 'GitHub', href: CONTACTO.github },
  ];
  return (
    <footer className="borde border-x-0 border-b-0 px-6 pb-28 pt-12 lg:pb-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <Link to={mundo === 'vida' ? a('vida') : a('inicio')} aria-label={t.marca.nombre}>
            <Logo className="h-6 w-auto" />
          </Link>
          <p className="mt-4 max-w-sm text-sm opacity-70">
            {t.marca.cargo} · {t.marca.ciudad}
          </p>
        </div>
        <ul className="etiqueta flex flex-wrap gap-x-6 gap-y-3">
          {redes.map((red) => (
            <li key={red.nombre}>
              <a href={red.href} target="_blank" rel="noopener noreferrer" className="opacity-75 hover:opacity-100">
                {red.nombre}
              </a>
            </li>
          ))}
          {mundo === 'vida' &&
            (['bitacora', 'proceso', 'uso'] as const).map((id) => (
              <li key={id}>
                <Link to={a(id)} className="opacity-75 hover:opacity-100">
                  {t.nav[id]}
                </Link>
              </li>
            ))}
          {mundo !== 'vida' && (
            <>
              <li>
                <Link to={BASES[locale].guias} className="opacity-75 hover:opacity-100">
                  {TEXTOS[locale].hubGuias.etiqueta}
                </Link>
              </li>
              <li>
                <Link to={BASES[locale].problemas} className="opacity-75 hover:opacity-100">
                  {TEXTOS[locale].hubProblemas.etiqueta}
                </Link>
              </li>
            </>
          )}
          <li>
            <Link to={a('contacto')} className="opacity-75 hover:opacity-100">
              {t.nav.contacto}
            </Link>
          </li>
          <li>
            <Link to={a('privacidad')} className="opacity-75 hover:opacity-100">
              {t.nav.privacidad}
            </Link>
          </li>
          <li>
            <button type="button" onClick={() => privacidad.abrir()} className="etiqueta opacity-75 hover:opacity-100">
              {LEGAL[locale].centro.abrir}
            </button>
          </li>
        </ul>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-xs opacity-55">
        © {new Date().getFullYear()} {t.marca.nombre}. {t.pie.derechos} {t.pie.hecho}.
      </p>
    </footer>
  );
}
