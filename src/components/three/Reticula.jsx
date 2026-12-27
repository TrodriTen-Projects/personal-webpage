/**
 * Reticula.jsx
 * ---------------------------------------------------------------------------
 * El centro de la jaula del hero: una retícula de 3 × 3 × 3 puntos unidos por
 * líneas, pintada con geometría como el resto de la escena (sin imágenes).
 * El punto del medio es el de la marca, en amarillo; los demás van en hueso.
 * Es un guiño a la criptografía poscuántica, que se apoya en retículas.
 *
 * Gira despacio y se inclina un poco hacia el cursor. Cuando el anillo de
 * escaneo de la jaula pasa por una capa, sus puntos y sus líneas se encienden
 * en amarillo.
 *
 * Props
 *   mouse    {x, y, isActive} | null
 *   escaneo  ref con la altura actual del anillo de escaneo (la escribe Nucleo)
 * ---------------------------------------------------------------------------
 */
import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/** Distancia entre puntos vecinos. Con 0.68, las esquinas quedan dentro de los anillos orbitales (radio 1.6). */
const PASO = 0.68;
const RADIO_NODO = 0.06;
const RADIO_PUNTO = 0.19;
/** Alto de la franja que enciende el anillo de escaneo al pasar. */
const BANDA = 0.38;

const HUESO = new THREE.Color('#F1ECDF').multiplyScalar(0.74);
const LINEA = new THREE.Color('#F1ECDF').multiplyScalar(0.38);
const AMARILLO = new THREE.Color('#FFD700');

const EJE = [-1, 0, 1];

/** Los 26 puntos de alrededor (el del centro va aparte) y las 54 aristas entre vecinos. */
function construir() {
  const nodos = [];
  const vertices = [];
  for (const x of EJE) {
    for (const y of EJE) {
      for (const z of EJE) {
        if (x !== 0 || y !== 0 || z !== 0) nodos.push(new THREE.Vector3(x, y, z).multiplyScalar(PASO));
        if (x < 1) vertices.push(x, y, z, x + 1, y, z);
        if (y < 1) vertices.push(x, y, z, x, y + 1, z);
        if (z < 1) vertices.push(x, y, z, x, y, z + 1);
      }
    }
  }
  return { nodos, vertices: vertices.map((v) => v * PASO) };
}

/** 1 en la altura del escaneo, 0 a una banda de distancia, con caída suave. */
function brillo(distancia) {
  const a = 1 - Math.abs(distancia) / BANDA;
  return a > 0 ? a * a * (3 - 2 * a) : 0;
}

// Reutilizables, para no crear objetos en cada cuadro.
const _v = new THREE.Vector3();
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _s = new THREE.Vector3();
const _c = new THREE.Color();

export default function Reticula({ mouse, escaneo }) {
  const grupoRef = useRef();
  const nodosRef = useRef();
  const puntoRef = useRef();

  const { nodos, lineas, posiciones, colores } = useMemo(() => {
    const { nodos: puntos, vertices } = construir();
    const pos = new Float32Array(vertices);
    const col = new THREE.BufferAttribute(new Float32Array(vertices.length), 3);
    col.setUsage(THREE.DynamicDrawUsage);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', col);
    return { nodos: puntos, lineas: geo, posiciones: pos, colores: col };
  }, []);

  useEffect(() => () => lineas.dispose(), [lineas]);

  useFrame((state) => {
    const grupo = grupoRef.current;
    const instancias = nodosRef.current;
    if (!grupo || !instancias) return;
    const t = state.clock.getElapsedTime();

    // Giro lento, vista de tres cuartos y una inclinación leve hacia el cursor.
    const mx = mouse?.isActive ? mouse.x : 0;
    const my = mouse?.isActive ? mouse.y : 0;
    grupo.rotation.y += 0.0028;
    grupo.rotation.x = THREE.MathUtils.lerp(grupo.rotation.x, 0.5 + Math.sin(t * 0.35) * 0.07 - my * 0.16, 0.05);
    grupo.rotation.z = THREE.MathUtils.lerp(grupo.rotation.z, mx * 0.1, 0.05);

    // La altura de cada punto, ya girado, contra la del anillo de escaneo.
    const altura = escaneo?.current ?? 99;

    for (let i = 0; i < nodos.length; i++) {
      const k = brillo(_v.copy(nodos[i]).applyEuler(grupo.rotation).y - altura);
      _s.setScalar(1 + k * 0.85);
      instancias.setMatrixAt(i, _m.compose(nodos[i], _q, _s));
      instancias.setColorAt(i, _c.copy(HUESO).lerp(AMARILLO, k));
    }
    instancias.instanceMatrix.needsUpdate = true;
    if (instancias.instanceColor) instancias.instanceColor.needsUpdate = true;

    for (let j = 0; j < posiciones.length; j += 3) {
      const k = brillo(_v.set(posiciones[j], posiciones[j + 1], posiciones[j + 2]).applyEuler(grupo.rotation).y - altura);
      _c.copy(LINEA).lerp(AMARILLO, k * 0.85);
      colores.setXYZ(j / 3, _c.r, _c.g, _c.b);
    }
    colores.needsUpdate = true;

    // El punto late apenas, como el del resto del sitio.
    if (puntoRef.current) puntoRef.current.scale.setScalar(1 + Math.sin(t * 1.2) * 0.05);
  });

  return (
    <group ref={grupoRef} rotation={[0.5, 0.6, 0]}>
      {/* Las aristas */}
      <lineSegments geometry={lineas}>
        <lineBasicMaterial vertexColors toneMapped={false} depthWrite={false} />
      </lineSegments>

      {/* Los 26 puntos de alrededor */}
      <instancedMesh ref={nodosRef} args={[undefined, undefined, nodos.length]} frustumCulled={false}>
        <sphereGeometry args={[RADIO_NODO, 16, 16]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>

      {/* El punto de la marca, en el centro */}
      <mesh ref={puntoRef}>
        <sphereGeometry args={[RADIO_PUNTO, 32, 32]} />
        <meshStandardMaterial color="#FFD700" roughness={0.5} metalness={0} emissive="#FFD700" emissiveIntensity={0.55} />
      </mesh>
    </group>
  );
}
