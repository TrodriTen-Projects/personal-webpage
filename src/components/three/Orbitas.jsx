/**
 * Orbitas.jsx
 * ---------------------------------------------------------------------------
 * La escena del mundo Vida, pareja de la jaula planetaria de Tech. Allá el
 * punto está protegido dentro de una jaula, de noche; aquí el punto queda
 * libre, de día, y a su alrededor giran las órbitas: una por cada forma de
 * contar el proceso. Lo que se repite todos los días dibuja la órbita.
 *
 * Sin estrellas, sin brillo y sin imágenes: solo el punto negro, líneas
 * negras y cuerpos en hueso y negro sobre el amarillo de la página. El lienzo
 * es transparente; el amarillo es el fondo del sitio.
 *
 * Props
 *   pilar    índice de la órbita activa (se engrosa y sus cuerpos crecen)
 *   movil    true en pantallas angostas: el sistema se achica
 *   onLista  se llama cuando el primer cuadro ya está pintado
 * ---------------------------------------------------------------------------
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

const NEGRO = '#0B0B0C';
const HUESO = '#F1ECDF';

/** Una órbita por pilar. `vel` en radianes por segundo; el signo da el sentido. */
const ORBITAS = [
  { r: 1.7, vel: 0.46, inclinacion: [0.1, 0, 0.06], cuerpos: [{ fase: 0.4, tam: 0.17, color: HUESO }] },
  { r: 2.35, vel: -0.31, inclinacion: [-0.07, 0, -0.05], cuerpos: [{ fase: 2.1, tam: 0.23, color: NEGRO }, { fase: 5.2, tam: 0.09, color: HUESO }] },
  { r: 3.0, vel: 0.22, inclinacion: [0.05, 0, 0.09], cuerpos: [{ fase: 3.6, tam: 0.2, color: HUESO }] },
  { r: 3.65, vel: -0.16, inclinacion: [-0.04, 0, -0.03], cuerpos: [{ fase: 1.2, tam: 0.26, color: HUESO }, { fase: 4.3, tam: 0.12, color: NEGRO }] },
];
const R_DIA = 4.35; // el aro de afuera: 60 marcas, como un reloj
const LUGAR = { escritorio: { y: 1.62, s: 0.8 }, movil: { y: 1.75, s: 0.58 } };

function useMouse() {
  const mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const mover = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', mover);
    return () => window.removeEventListener('mousemove', mover);
  }, []);
  return mouse;
}

function Orbita({ datos, activa }) {
  const gruesa = useRef();
  const cuerpos = useRef([]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (gruesa.current) {
      gruesa.current.material.opacity = THREE.MathUtils.lerp(gruesa.current.material.opacity, activa ? 1 : 0, 0.08);
      gruesa.current.visible = gruesa.current.material.opacity > 0.01;
    }
    datos.cuerpos.forEach((c, i) => {
      const malla = cuerpos.current[i];
      if (!malla) return;
      const a = c.fase + t * datos.vel;
      malla.position.set(Math.cos(a) * datos.r, 0, Math.sin(a) * datos.r);
      const meta = activa ? 1.55 : 1;
      malla.scale.setScalar(THREE.MathUtils.lerp(malla.scale.x, meta, 0.08));
    });
  });

  return (
    <group rotation={datos.inclinacion}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[datos.r, 0.011, 6, 160]} />
        <meshBasicMaterial color={NEGRO} transparent opacity={0.5} toneMapped={false} />
      </mesh>
      <mesh ref={gruesa} rotation={[Math.PI / 2, 0, 0]} visible={false}>
        <torusGeometry args={[datos.r, 0.03, 8, 160]} />
        <meshBasicMaterial color={NEGRO} transparent opacity={0} toneMapped={false} />
      </mesh>
      {datos.cuerpos.map((c, i) => (
        <mesh key={i} ref={(el) => (cuerpos.current[i] = el)}>
          <sphereGeometry args={[c.tam, 32, 32]} />
          <meshStandardMaterial color={c.color} roughness={c.color === NEGRO ? 0.42 : 0.9} metalness={0} />
        </mesh>
      ))}
    </group>
  );
}

/** El aro del día: 60 marcas redondas; cada quinta es más grande. Gira despacio. */
function AroDelDia() {
  const ref = useRef();
  const marcas = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => {
        const a = (i / 60) * Math.PI * 2;
        return { x: Math.cos(a) * R_DIA, z: Math.sin(a) * R_DIA, tam: i % 5 === 0 ? 0.05 : 0.024 };
      }),
    [],
  );
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y -= delta * 0.035;
  });
  return (
    <group ref={ref}>
      {marcas.map((m, i) => (
        <mesh key={i} position={[m.x, 0, m.z]}>
          <sphereGeometry args={[m.tam, 10, 10]} />
          <meshBasicMaterial color={NEGRO} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

/** Motas negras alrededor, lejos: lo que en Tech son las estrellas. */
function Motas({ cantidad = 150 }) {
  const ref = useRef();
  const motas = useMemo(() => {
    let semilla = 7;
    const azar = () => {
      semilla = (semilla * 16807) % 2147483647;
      return semilla / 2147483647;
    };
    return Array.from({ length: cantidad }, () => {
      const r = 7 + azar() * 12;
      const a = azar() * Math.PI * 2;
      const y = (azar() - 0.5) * 16;
      return { p: [Math.cos(a) * r, y, Math.sin(a) * r - 6], tam: 0.02 + azar() * 0.045 };
    });
  }, [cantidad]);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.012;
  });
  return (
    <group ref={ref}>
      {motas.map((m, i) => (
        <mesh key={i} position={m.p}>
          <sphereGeometry args={[m.tam, 8, 8]} />
          <meshBasicMaterial color={NEGRO} transparent opacity={0.55} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

function Sistema({ pilar, movil, onLista }) {
  const lugarRef = useRef();
  const giroRef = useRef();
  const solRef = useRef();
  const avisado = useRef(false);
  const mouse = useMouse();
  const lugar = movil ? LUGAR.movil : LUGAR.escritorio;

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (lugarRef.current) {
      lugarRef.current.position.y = THREE.MathUtils.lerp(lugarRef.current.position.y, lugar.y, 0.08);
      lugarRef.current.scale.setScalar(THREE.MathUtils.lerp(lugarRef.current.scale.x, lugar.s, 0.08));
    }
    // El sistema se ve inclinado, como desde arriba y de lado, y sigue apenas al cursor.
    if (giroRef.current) {
      giroRef.current.rotation.x = THREE.MathUtils.lerp(giroRef.current.rotation.x, 0.4 - mouse.current.y * 0.07, 0.05);
      giroRef.current.rotation.z = THREE.MathUtils.lerp(giroRef.current.rotation.z, -0.2 + mouse.current.x * 0.05, 0.05);
    }
    if (solRef.current) solRef.current.scale.setScalar(1 + Math.sin(t * 1.2) * 0.025);
    if (!avisado.current) {
      avisado.current = true;
      onLista?.();
    }
  });

  return (
    <group ref={lugarRef} position={[0, lugar.y, 0]} scale={lugar.s}>
      <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.3}>
        <group ref={giroRef} rotation={[0.4, 0, -0.2]}>
          {/* El punto */}
          <mesh ref={solRef}>
            <sphereGeometry args={[1, 64, 64]} />
            <meshStandardMaterial color={NEGRO} roughness={0.38} metalness={0} />
          </mesh>
          {ORBITAS.map((o, i) => (
            <Orbita key={i} datos={o} activa={pilar === i} />
          ))}
          <AroDelDia />
        </group>
      </Float>
    </group>
  );
}

export default function Orbitas({ pilar = 0, movil = false, onLista }) {
  const [dpr] = useState(() => [1, 1.75]);
  return (
    <Canvas flat dpr={dpr} camera={{ position: [0, 0, 8], fov: 55, near: 0.1, far: 200 }} gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }} style={{ background: 'transparent' }}>
      <ambientLight intensity={1.75} />
      <directionalLight position={[-4, 6, 6]} intensity={1.45} color="#FFFFFF" />
      <directionalLight position={[5, -2, 3]} intensity={0.5} color="#FFD700" />
      <Motas />
      <Sistema pilar={pilar} movil={movil} onLista={onLista} />
    </Canvas>
  );
}
