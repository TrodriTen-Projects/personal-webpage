/**
 * La retícula del hero dibujada en plano: es lo que se ve en lugar de la escena 3D
 * cuando el equipo no tiene WebGL o la persona pidió reducir el movimiento.
 * Misma figura que src/components/three/Reticula.jsx: 3 × 3 × 3 puntos en hueso,
 * unidos por líneas, con el punto de la marca en el centro.
 */
const EJE = [-1, 0, 1];

/** Proyección isométrica sobre un lienzo de 200 × 200. */
const lugar = (x: number, y: number, z: number): [number, number] => [100 + (x - z) * 34, 100 + (x + z) * 15.5 - y * 37];

const LINEAS = EJE.flatMap((a) =>
  EJE.flatMap((b) => [
    [lugar(-1, a, b), lugar(1, a, b)],
    [lugar(a, -1, b), lugar(a, 1, b)],
    [lugar(a, b, -1), lugar(a, b, 1)],
  ]),
);

const PUNTOS = EJE.flatMap((x) => EJE.flatMap((y) => EJE.map((z) => [x, y, z] as const)))
  .filter(([x, y, z]) => x !== 0 || y !== 0 || z !== 0)
  .map(([x, y, z]) => lugar(x, y, z));

export default function ReticulaFija({ className = '' }: { className?: string }) {
  const [cx, cy] = lugar(0, 0, 0);
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false" className={className}>
      <path d={LINEAS.map(([[x1, y1], [x2, y2]]) => `M${x1} ${y1}L${x2} ${y2}`).join('')} fill="none" stroke="var(--color-texto)" strokeOpacity="0.3" strokeWidth="0.8" />
      {PUNTOS.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="3.6" fill="var(--color-texto)" fillOpacity="0.85" />
      ))}
      <circle cx={cx} cy={cy} r="11" fill="var(--color-acento)" />
    </svg>
  );
}
