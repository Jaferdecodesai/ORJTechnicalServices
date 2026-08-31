import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Edges, Line } from '@react-three/drei';
import type { Group } from 'three';

type OrbitProps = {
  isPhone: boolean;
  reduceMotion: boolean;
};

const orbitNodes: [number, number, number, string, number][] = [
  [1.58, 0.34, 0.2, '#28b7ac', 0.11],
  [-1.26, 1.02, -0.22, '#e5f46d', 0.09],
  [-0.94, -1.25, 0.36, '#f28b4b', 0.12],
  [0.54, -0.84, 0.94, '#ffffff', 0.075],
];

function OrbitalAssembly({ isPhone, reduceMotion }: OrbitProps) {
  const assembly = useRef<Group>(null);
  const outerOrbit = useRef<Group>(null);
  const middleOrbit = useRef<Group>(null);
  const innerOrbit = useRef<Group>(null);
  const core = useRef<Group>(null);
  const signalPath = useMemo(
    () => [
      [-2.7, -1.36, -1.05],
      [-1.85, 0.5, 0.26],
      [-0.52, -0.1, 1.18],
      [0.92, 1.42, 0.18],
      [2.55, 0.05, -1.02],
    ] as [number, number, number][],
    [],
  );

  useFrame((state, delta) => {
    if (reduceMotion) return;
    if (assembly.current) {
      assembly.current.rotation.y += delta * 0.055;
      if (!isPhone) {
        assembly.current.rotation.x = state.pointer.y * 0.045;
        assembly.current.position.x = 0.35 + state.pointer.x * 0.1;
      }
    }
    if (outerOrbit.current) outerOrbit.current.rotation.z += delta * 0.075;
    if (middleOrbit.current) middleOrbit.current.rotation.x -= delta * 0.09;
    if (innerOrbit.current) innerOrbit.current.rotation.y += delta * 0.12;
    if (core.current) {
      core.current.rotation.x += delta * 0.08;
      core.current.rotation.y -= delta * 0.11;
    }
  });

  return (
    <group
      ref={assembly}
      position={isPhone ? [0, 0, 0] : [0.35, 0.02, 0]}
      scale={isPhone ? 0.82 : 0.94}
      rotation={[0.04, -0.16, 0]}
    >
      <group ref={outerOrbit} rotation={[0.38, 0.2, 0.08]}>
        <mesh>
          <torusGeometry args={[1.65, 0.075, 16, 96]} />
          <meshStandardMaterial color="#11543b" metalness={0.72} roughness={0.2} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <torusGeometry args={[1.65, 0.012, 8, 96]} />
          <meshStandardMaterial color="#d8ebe2" metalness={0.35} roughness={0.3} />
        </mesh>
      </group>

      <group ref={middleOrbit} rotation={[0.72, 0.18, 0.94]}>
        <mesh>
          <torusGeometry args={[1.26, 0.042, 14, 88]} />
          <meshStandardMaterial color="#28b7ac" emissive="#28b7ac" emissiveIntensity={0.2} metalness={0.48} roughness={0.22} />
        </mesh>
        <mesh position={[1.26, 0, 0]}>
          <sphereGeometry args={[0.1, 18, 18]} />
          <meshStandardMaterial color="#e5f46d" emissive="#e5f46d" emissiveIntensity={0.65} />
        </mesh>
      </group>

      <group ref={innerOrbit} rotation={[0.12, 1.06, 0.42]}>
        <mesh>
          <torusGeometry args={[0.86, 0.032, 12, 72]} />
          <meshStandardMaterial color="#f28b4b" emissive="#f28b4b" emissiveIntensity={0.18} metalness={0.4} roughness={0.24} />
        </mesh>
        <mesh position={[-0.86, 0, 0]}>
          <octahedronGeometry args={[0.105, 0]} />
          <meshStandardMaterial color="#f28b4b" emissive="#f28b4b" emissiveIntensity={0.5} />
        </mesh>
      </group>

      <group ref={core}>
        <mesh>
          <icosahedronGeometry args={[0.6, 2]} />
          <meshPhysicalMaterial
            color="#f2faf6"
            transmission={0.32}
            thickness={1.3}
            roughness={0.12}
            metalness={0.12}
            clearcoat={0.85}
            clearcoatRoughness={0.16}
          />
          <Edges color="#176b4c" threshold={10} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.28, 1]} />
          <meshStandardMaterial color="#d9f4e7" emissive="#28b7ac" emissiveIntensity={0.28} metalness={0.3} roughness={0.2} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.105, 18, 18]} />
          <meshStandardMaterial color="#e5f46d" emissive="#e5f46d" emissiveIntensity={0.78} />
        </mesh>
      </group>

      {orbitNodes.map(([x, y, z, color, size], index) => (
        <group key={index} position={[x, y, z]}>
          <mesh>
            <sphereGeometry args={[size, 18, 18]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} metalness={0.28} roughness={0.24} />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[size * 1.8, 0.012, 8, 24]} />
            <meshStandardMaterial color="#176b4c" transparent opacity={0.55} />
          </mesh>
        </group>
      ))}

      <Line points={signalPath} color="#176b4c" lineWidth={0.9} transparent opacity={0.32} />
      <Line
        points={signalPath.map(([x, y, z]) => [-x * 0.86, y * 0.72, z - 0.65])}
        color="#f28b4b"
        lineWidth={0.7}
        transparent
        opacity={0.24}
      />
    </group>
  );
}

function SceneContent(props: OrbitProps) {
  return (
    <>
      <ambientLight intensity={1.45} />
      <hemisphereLight color="#ffffff" groundColor="#b9d8ca" intensity={1.25} />
      <directionalLight position={[4, 6, 5]} intensity={2.25} color="#ffffff" />
      <pointLight position={[-3.5, -1.5, 3]} intensity={10} color="#28b7ac" distance={8} />
      <pointLight position={[3.5, 2, 2]} intensity={8} color="#f28b4b" distance={7} />
      <OrbitalAssembly {...props} />
    </>
  );
}

function canUseWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export function EngineeringScene() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [supported] = useState(canUseWebGL);
  const [isPhone, setIsPhone] = useState(() => window.matchMedia('(max-width: 640px)').matches);
  const [reduceMotion, setReduceMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const phoneMedia = window.matchMedia('(max-width: 640px)');
    const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePhone = () => setIsPhone(phoneMedia.matches);
    const updateMotion = () => setReduceMotion(motionMedia.matches);
    phoneMedia.addEventListener('change', updatePhone);
    motionMedia.addEventListener('change', updateMotion);
    return () => {
      phoneMedia.removeEventListener('change', updatePhone);
      motionMedia.removeEventListener('change', updateMotion);
    };
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.02 });
    observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  if (!supported) {
    return (
      <div className="scene-fallback" role="img" aria-label="ORJ abstract engineering orbit">
        <img src="/brand/emblem.png" alt="" />
      </div>
    );
  }

  return (
    <div ref={sceneRef} className="engineering-scene" aria-label="Animated ORJ engineering orbit">
      <Suspense fallback={<div className="scene-loader">Loading engineering view</div>}>
        <Canvas
          role="img"
          aria-label="A three-dimensional crystalline engineering core surrounded by three precision orbital rings"
          camera={{ position: [0, 0, 6.35], fov: isPhone ? 43 : 40 }}
          dpr={isPhone ? 1 : [1, 1.5]}
          frameloop={isVisible && !reduceMotion ? 'always' : 'demand'}
          gl={{ antialias: !isPhone, alpha: true, powerPreference: 'high-performance' }}
          performance={{ min: 0.55 }}
        >
          <SceneContent isPhone={isPhone} reduceMotion={reduceMotion} />
        </Canvas>
      </Suspense>
      <div className="engineering-scene__legend" aria-hidden="true">
        <span>Power</span><span>Air</span><span>Water</span>
      </div>
    </div>
  );
}
