/**
 * Nucleo.jsx
 * ---------------------------------------------------------------------------
 * El centro de la «jaula planetaria» del hero. Viene del CryptoCore de la web
 * anterior: conserva los tres anillos orbitales, el anillo de escaneo y la
 * jaula de icosaedros (ShieldMesh). Adentro, en vez del octaedro de vidrio,
 * va una retícula de puntos pintada con geometría (Reticula.jsx), con el
 * punto de la marca en el centro. Decisión de Tomás del 27-dic-2026: primero
 * quitó el candado y dejó solo la esfera; después cambió la esfera por la
 * retícula, sin usar la imagen generada.
 *
 * Props
 *   mouse  {x, y, isActive} | null
 * ---------------------------------------------------------------------------
 */
import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

import Reticula from './Reticula';
import ShieldMesh from './ShieldMesh';

const RING_RADIUS = 1.6;
const RING_TUBE = 0.015;
const RING_CONFIGS = [
  { axis: new THREE.Euler(0, 0, 0), speed: 0.003 },
  { axis: new THREE.Euler(Math.PI / 3, 0, Math.PI / 6), speed: -0.004 },
  { axis: new THREE.Euler(0, Math.PI / 4, Math.PI / 3), speed: 0.0025 },
];

export default function Nucleo({ mouse }) {
  const ringsRef = useRef([]);
  const scanRef = useRef();
  // Altura del anillo de escaneo: la lee la retícula para encenderse a su paso.
  const escaneo = useRef(99);

  const ringMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#FFD700', emissive: '#FFD700', emissiveIntensity: 0.5, metalness: 0.7, roughness: 0.25, transparent: true, opacity: 0.55 }),
    [],
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    ringsRef.current.forEach((ring, i) => {
      if (ring) ring.rotation.z += RING_CONFIGS[i].speed;
    });

    // Anillo de escaneo que sube y baja siguiendo el perfil de la jaula.
    if (scanRef.current) {
      const R = 2.15;
      const y = Math.sin(t * 0.5) * R;
      const ringR = Math.sqrt(Math.max(0.0001, R * R - y * y));
      scanRef.current.position.y = y;
      escaneo.current = y;
      scanRef.current.scale.setScalar(ringR);
      scanRef.current.material.opacity = 0.55 * (ringR / R);
    }
  });

  return (
    <group>
      {/* El centro de la jaula: la retícula, con el punto de la marca en medio */}
      <Reticula mouse={mouse} escaneo={escaneo} />

      {/* Anillos orbitales */}
      {RING_CONFIGS.map((cfg, i) => (
        <mesh key={i} ref={(el) => (ringsRef.current[i] = el)} rotation={cfg.axis} material={ringMat}>
          <torusGeometry args={[RING_RADIUS, RING_TUBE, 8, 64]} />
        </mesh>
      ))}

      {/* Anillo de escaneo */}
      <mesh ref={scanRef} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1, 0.012, 8, 96]} />
        <meshBasicMaterial color="#FFD700" transparent opacity={0.55} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>

      {/* La jaula: icosaedros de alambre que giran en sentidos opuestos */}
      <ShieldMesh mouse={mouse} />
    </group>
  );
}
