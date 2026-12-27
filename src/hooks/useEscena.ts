import { useEffect, useState } from 'react';

/**
 * Lo que comparten las dos portadas para su escena 3D: si se puede mostrar
 * (hay WebGL y la persona no pidió «reducir movimiento»), si la pantalla es
 * angosta, y cuál tema está activo. El tema se releva solo cada pocos
 * segundos; si la persona elige uno, el reloj vuelve a empezar. Con menos de
 * dos temas (la portada de Tech) no hay relevo.
 */
export function useEscena(total = 0, cadaMs = 5200) {
  const [con3d, setCon3d] = useState(false);
  // Hasta saber si habrá 3D no se muestra nada: así la versión fija no se asoma antes de la animación.
  const [decidido, setDecidido] = useState(false);
  const [lista, setLista] = useState(false);
  const [movil, setMovil] = useState(false);
  const [activo, setActivo] = useState(0);
  const [reinicio, setReinicio] = useState(0);

  useEffect(() => {
    const angosta = window.matchMedia('(max-width: 1023px)');
    const medir = () => setMovil(angosta.matches);
    const decidir = window.setTimeout(() => {
      medir();
      const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const gl = !!document.createElement('canvas').getContext('webgl2');
      setCon3d(!quieto && gl);
      setDecidido(true);
    }, 0);
    angosta.addEventListener('change', medir);
    return () => {
      window.clearTimeout(decidir);
      angosta.removeEventListener('change', medir);
    };
  }, []);

  useEffect(() => {
    if (!con3d || total < 2) return;
    const id = window.setInterval(() => setActivo((p) => (p + 1) % total), cadaMs);
    return () => window.clearInterval(id);
  }, [con3d, reinicio, total, cadaMs]);

  const elegir = (i: number) => {
    setActivo(i);
    setReinicio((n) => n + 1);
  };

  return { con3d, en3d: con3d && lista, fija: decidido && !con3d, movil, activo, elegir, alListar: () => setLista(true), lista };
}
