import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Edges, Float, Line, Sparkles } from '@react-three/drei';
import type { Group } from 'three';

function CoreAssembly() {
  const group = useRef<Group>(null);
  const linePoints = useMemo(
    () => [
      [-3.8, -1.8, -1.4],
      [-2.5, 0.8, 0.4],
      [-0.8, -0.4, 1.2],
      [1.4, 1.7, -0.2],
      [3.6, 0.1, -1.3],
    ] as [number, number, number][],
    [],
  );

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.09;
    group.current.rotation.x = state.pointer.y * 0.08;
    group.current.position.x = state.pointer.x * 0.18;
  });

  return (
    <group ref={group} position={[1.9, 0.1, 0]} scale={0.68}>
      <Float speed={1.1} rotationIntensity={0.18} floatIntensity={0.3}>
        <mesh rotation={[0.38, 0.2, 0.08]}>
          <torusGeometry args={[1.62, 0.08, 20, 110]} />
          <meshStandardMaterial color="#135b42" metalness={0.45} roughness={0.25} />
        </mesh>
        <mesh rotation={[0.7, 0.2, 0.95]}>
          <torusGeometry args={[1.2, 0.045, 16, 96]} />
          <meshStandardMaterial color="#26b7ad" emissive="#26b7ad" emissiveIntensity={0.24} />
        </mesh>
        <mesh rotation={[0.1, 1.1, 0.4]}>
          <torusGeometry args={[0.82, 0.035, 16, 80]} />
          <meshStandardMaterial color="#f28b4b" emissive="#f28b4b" emissiveIntensity={0.22} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.5, 2]} />
          <meshPhysicalMaterial
            color="#e5f9ef"
            transmission={0.5}
            thickness={1.2}
            roughness={0.12}
            metalness={0.18}
          />
          <Edges color="#0f5f43" threshold={12} />
        </mesh>
        {[
          [1.65, 0, 0],
          [-1.15, 1.15, 0],
          [-0.85, -1.35, 0.2],
        ].map((position, index) => (
          <mesh key={index} position={position as [number, number, number]}>
            <sphereGeometry args={[0.11, 20, 20]} />
            <meshStandardMaterial
              color={index === 2 ? '#f28b4b' : '#27b7ad'}
              emissive={index === 2 ? '#f28b4b' : '#27b7ad'}
              emissiveIntensity={0.75}
            />
          </mesh>
        ))}
      </Float>
      <Line points={linePoints} color="#1f8a68" lineWidth={1} transparent opacity={0.34} />
      <Line
        points={linePoints.map(([x, y, z]) => [-x * 0.82, y * 0.72, z - 0.7])}
        color="#f28b4b"
        lineWidth={0.8}
        transparent
        opacity={0.24}
      />
    </group>
  );
}

function SceneContent() {
  return (
    <>
      <ambientLight intensity={1.2} />
      <directionalLight position={[4, 6, 5]} intensity={2.4} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={18} color="#29b6a9" distance={9} />
      <pointLight position={[4, 2, 2]} intensity={12} color="#f28b4b" distance={8} />
      <CoreAssembly />
      <Sparkles count={120} scale={[8, 5, 4]} size={1.2} speed={0.18} color="#176447" opacity={0.38} />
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
  const [supported] = useState(canUseWebGL);
  const [isPhone, setIsPhone] = useState(() => window.matchMedia('(max-width: 640px)').matches);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 640px)');
    const updateViewport = () => setIsPhone(media.matches);

    media.addEventListener('change', updateViewport);
    return () => media.removeEventListener('change', updateViewport);
  }, []);

  if (!supported) {
    return (
      <div className="scene-fallback" role="img" aria-label="ORJ engineering emblem">
        <img src="/brand/emblem.png" alt="" />
      </div>
    );
  }

  return (
    <div className="engineering-scene" aria-label="Animated engineering systems visual">
      <Suspense fallback={<div className="scene-loader">Loading engineering view</div>}>
        <Canvas
          camera={{ position: [0, 0, 6.4], fov: 42 }}
          dpr={isPhone ? 1 : [1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          performance={{ min: 0.55 }}
        >
          <SceneContent />
        </Canvas>
      </Suspense>
    </div>
  );
}
