import { useLocation } from 'react-router-dom';
import { useSeo } from '../../hooks/useSeo';
import { routeSeo } from '../../lib/seo';

/** Sin render visible: en cada navegación aplica al <head> el título y la descripción de la ruta. */
export default function RouteSeo() {
  const { pathname } = useLocation();
  useSeo(routeSeo(pathname));
  return null;
}
