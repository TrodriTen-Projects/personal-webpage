import { lazy, type ComponentType } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { BASES } from './content/indice';
import { LOCALES, RUTAS, VIDA_ACTIVA, esDeVida, type RutaId } from './i18n/config';

// Cada página es un chunk independiente. Las interiores comparten archivo y se cargan juntas.
const interior = (nombre: 'SobreMi' | 'Experiencia' | 'Educacion' | 'Publicaciones' | 'Proyectos' | 'Servicios' | 'Contacto' | 'NoEncontrada') =>
  lazy(() => import('./pages/Interiores').then((m) => ({ default: m[nombre] })));

const vida = (nombre: 'Bitacora' | 'Proceso' | 'LoQueUso') => lazy(() => import('./pages/VidaSecciones').then((m) => ({ default: m[nombre] })));

const PAGINAS: Record<RutaId, ComponentType> = {
  inicio: lazy(() => import('./pages/Home')),
  vida: lazy(() => import('./pages/Vida')),
  bitacora: vida('Bitacora'),
  proceso: vida('Proceso'),
  uso: vida('LoQueUso'),
  sobre: interior('SobreMi'),
  experiencia: interior('Experiencia'),
  proyectos: interior('Proyectos'),
  educacion: interior('Educacion'),
  publicaciones: interior('Publicaciones'),
  servicios: interior('Servicios'),
  contacto: interior('Contacto'),
  privacidad: lazy(() => import('./pages/Legal').then((m) => ({ default: m.PoliticaDatos }))),
};
const NoEncontrada = interior('NoEncontrada');

// Contenido en los dos idiomas: un servicio por página, problemas y guías.
const contenido = (nombre: 'ServicioPagina' | 'ProblemasHub' | 'ProblemaPagina' | 'GuiasHub' | 'GuiaPagina') =>
  lazy(() => import('./pages/Contenido').then((m) => ({ default: m[nombre] })));
const ServicioPagina = contenido('ServicioPagina');
const ProblemasHub = contenido('ProblemasHub');
const ProblemaPagina = contenido('ProblemaPagina');
const GuiasHub = contenido('GuiasHub');
const GuiaPagina = contenido('GuiaPagina');

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {(Object.keys(RUTAS) as RutaId[]).flatMap((id) => {
          if (!VIDA_ACTIVA && esDeVida(id)) {
            return [
              <Route key={`${id}-es`} path={RUTAS[id].es} element={<Navigate to={RUTAS.inicio.es} replace />} />,
              <Route key={`${id}-en`} path={RUTAS[id].en} element={<Navigate to={RUTAS.inicio.en} replace />} />,
            ];
          }
          const Pagina = PAGINAS[id];
          return [
            <Route key={`${id}-es`} path={RUTAS[id].es} element={<Pagina />} />,
            <Route key={`${id}-en`} path={RUTAS[id].en} element={<Pagina />} />,
          ];
        })}
        {LOCALES.flatMap((l) => [
          <Route key={`servicio-${l}`} path={`${BASES[l].servicios}/:slug`} element={<ServicioPagina />} />,
          <Route key={`problemas-${l}`} path={BASES[l].problemas} element={<ProblemasHub />} />,
          <Route key={`problema-${l}`} path={`${BASES[l].problemas}/:slug`} element={<ProblemaPagina />} />,
          <Route key={`guias-${l}`} path={BASES[l].guias} element={<GuiasHub />} />,
          <Route key={`guia-${l}`} path={`${BASES[l].guias}/:slug`} element={<GuiaPagina />} />,
        ])}
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  );
}
