import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { useI18n } from '../../i18n';
import RouteSeo from '../seo/RouteSeo';
import Schema from '../seo/Schema';
import Footer from '../ui/Footer';
import Navbar from '../ui/Navbar';
import Privacidad from '../privacidad/Privacidad';
import ScrollManager from './ScrollManager';

/** El mundo (Tech o Vida) se fija aquí y todo lo de dentro hereda sus colores. */
export default function Layout() {
  const { t, mundo } = useI18n();
  return (
    <div data-mundo={mundo} className="mundo relative flex min-h-screen flex-col">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-acento focus:px-4 focus:py-2 focus:font-bold focus:text-sobre-acento">
        {t.nav.saltar}
      </a>
      <Schema />
      <ScrollManager />
      <Navbar />
      <main id="contenido" tabIndex={-1} className="flex-1 outline-none">
        <Suspense fallback={<div className="min-h-screen" />}>
          <RouteSeo />
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <Privacidad />
    </div>
  );
}
