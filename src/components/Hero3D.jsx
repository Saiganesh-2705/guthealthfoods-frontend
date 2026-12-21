import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

// A bowl of nuts and seeds built only from primitive geometry (no model downloads),
// so it loads instantly. Instanced meshes keep it to a handful of draw calls.

const KINDS = [
  { name: 'cashew', color: '#E9C98B', scale: [0.2, 0.12, 0.1], count: 26 },
  { name: 'almond', color: '#B07A45', scale: [0.2, 0.13, 0.09], count: 22 },
  { name: 'pumpkin', color: '#5E8C3A', scale: [0.18, 0.11, 0.03], count: 22 },
  { name: 'flax', color: '#5C3A21', scale: [0.07, 0.045, 0.02], count: 40 },
];

// Cheap seeded random so the layout is stable between renders.
function rng(seed) {
  let s = seed;
  return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}

function Pile({ kind, seed, density }) {
  const ref = useRef();
  const count = Math.max(6, Math.round(kind.count * density));

  const dummy = useMemo(() => new THREE.Object3D(), []);

  const placements = useMemo(() => {
    const rand = rng(seed);
    return Array.from({ length: count }, () => {
      const r = Math.sqrt(rand()) * 1.05;
      const a = rand() * Math.PI * 2;
      // Heap shape: higher in the middle, lower at the rim.
      const y = 0.15 + (1 - r / 1.05) * 0.45 + rand() * 0.18;
      return {
        pos: [Math.cos(a) * r, y, Math.sin(a) * r],
        rot: [rand() * Math.PI, rand() * Math.PI, rand() * Math.PI],
        s: 0.85 + rand() * 0.4,
      };
    });
  }, [count, seed]);

  const setRef = (mesh) => {
    ref.current = mesh;
    if (!mesh) return;
    placements.forEach((p, i) => {
      dummy.position.set(...p.pos);
      dummy.rotation.set(...p.rot);
      dummy.scale.set(kind.scale[0] * p.s, kind.scale[1] * p.s, kind.scale[2] * p.s);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  };

  return (
    <instancedMesh ref={setRef} args={[null, null, placements.length]}>
      <sphereGeometry args={[1, 12, 10]} />
      <meshStandardMaterial color={kind.color} roughness={0.55} metalness={0.05} />
    </instancedMesh>
  );
}

function Scene({ density }) {
  const group = useRef();

  // Gentle mouse/touch parallax tilt plus a slow idle spin.
  useFrame((state, dt) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, 0.35 - y * 0.25, 4, dt);
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, x * 0.12, 4, dt);
    group.current.rotation.y += dt * 0.25;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.15} floatIntensity={0.7}>
      <group ref={group} position={[0, -0.2, 0]}>
        {/* Bowl: a half sphere, open side up */}
        <mesh position={[0, 0.2, 0]} rotation={[Math.PI, 0, 0]}>
          <sphereGeometry args={[1.25, 40, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#F5C400" roughness={0.35} metalness={0.15} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.25, 0.05, 12, 60]} />
          <meshStandardMaterial color="#EAB308" roughness={0.3} metalness={0.3} />
        </mesh>
        {KINDS.map((k, i) => (
          <Pile key={k.name} kind={k} seed={11 + i * 97} density={density} />
        ))}
      </group>
    </Float>
  );
}

export default function Hero3D() {
  const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;
  return (
    <Canvas
      camera={{ position: [0, 1.6, 4.2], fov: 38 }}
      dpr={[1, isMobile ? 1.25 : 1.75]} // cap pixel ratio to keep mobile smooth
      gl={{ antialias: !isMobile, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 5, 3]} intensity={2.2} />
      <pointLight position={[-3, 1, -2]} intensity={14} color="#F5C400" />
      <Scene density={isMobile ? 0.6 : 1} />
    </Canvas>
  );
}
