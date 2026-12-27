/**
 * Escena.jsx
 * ---------------------------------------------------------------------------
 * La animación del hero de la web anterior (Scene.jsx): la jaula planetaria
 * rodeada de estrellas, con su red de partículas y las corrientes de datos.
 * Se conserva tal cual; cambian tres cosas:
 *   - es el fondo del hero, a todo el ancho, con el texto delante (ya no es un
 *     fondo fijo de todo el sitio);
 *   - el centro es Nucleo.jsx: una retícula de puntos pintada con geometría,
 *     con el punto de la marca en medio;
 *   - sin el efecto de interferencia al cambiar de página y con menos brillo.
 *
 * Props
 *   movil    true en pantallas angostas: la jaula se achica
 *   onLista  se llama cuando el primer cuadro ya está pintado
 * ---------------------------------------------------------------------------
 */
import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import Nucleo from './Nucleo';
import ParticleNetwork from './ParticleNetwork';
import DataStream from './DataStream';

function useMouse() {
  const [mouse, setMouse] = useState({ x: 0, y: 0, isActive: false });
  useEffect(() => {
    const mover = (e) => setMouse({ x: (e.clientX / window.innerWidth) * 2 - 1, y: -(e.clientY / window.innerHeight) * 2 + 1, isActive: true });
    const salir = () => setMouse((prev) => ({ ...prev, isActive: false }));
    window.addEventListener('mousemove', mover);
    window.addEventListener('mouseleave', salir);
    return () => {
      window.removeEventListener('mousemove', mover);
      window.removeEventListener('mouseleave', salir);
    };
  }, []);
  return mouse;
}

/** La jaula va centrada y en la mitad de arriba; el texto queda delante, en la de abajo. */
const LUGAR = { escritorio: { y: 1.55, s: 0.9 }, movil: { y: 2.2, s: 0.46 } };

function Capa({ mouse, movil, onLista }) {
  const groupRef = useRef();
  const avisado = useRef(false);
  const lugar = movil ? LUGAR.movil : LUGAR.escritorio;

  useFrame(() => {
    if (!groupRef.current) return;
    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, lugar.y, 0.08);
    groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, lugar.s, 0.08));
    if (!avisado.current) {
      avisado.current = true;
      onLista?.();
    }
  });

  return (
    <group ref={groupRef} position={[0, lugar.y, 0]} scale={lugar.s}>
      <Nucleo mouse={mouse} />
      <ParticleNetwork mouse={mouse} />
    </group>
  );
}

export default function Escena({ movil = false, onLista }) {
  const mouse = useMouse();
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 8], fov: 55, near: 0.1, far: 200 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      style={{ background: '#0B0B0C' }}
    >
      <color attach="background" args={['#0B0B0C']} />

      {/* Luces de la escena original */}
      <ambientLight intensity={0.55} />
      <pointLight position={[10, 10, 10]} intensity={0.8} color="#FFD700" decay={0} />
      <pointLight position={[-10, -5, -10]} intensity={0.3} color="#F1ECDF" decay={0} />
      <directionalLight position={[-3, 5, 6]} intensity={1.1} color="#FFFFFF" />

      {/* Estrellas de fondo */}
      <Stars radius={80} depth={60} count={1500} factor={3} saturation={0} fade speed={0.5} />

      {/* Corrientes de datos */}
      <DataStream count={20} bounds={14} speed={0.25} />

      <Capa mouse={mouse} movil={movil} onLista={onLista} />

      <EffectComposer multisampling={0}>
        <Bloom luminanceThreshold={0.62} luminanceSmoothing={0.9} intensity={0.55} mipmapBlur />
      </EffectComposer>
    </Canvas>
  );
}
