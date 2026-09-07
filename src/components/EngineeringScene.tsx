import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import { MathUtils, type Group } from 'three';

type SceneProps = {
  isPhone: boolean;
  reduceMotion: boolean;
};

const COLORS = {
  graphite: '#0F1315',
  cypress: '#14453A',
  zinc: '#8C979B',
  copper: '#B7794E',
  mist: '#D9DEDB',
  bone: '#F4F2EE',
};

const crew = [
  [-2.25, -0.32, -0.55, 0.9],
  [-1.18, -0.12, 0.18, 1.02],
  [0, 0.02, 0.62, 1.14],
  [1.18, -0.12, 0.18, 1.02],
  [2.25, -0.32, -0.55, 0.9],
  [-1.78, 0.2, -1.28, 0.76],
  [1.78, 0.2, -1.28, 0.76],
] as const;

function WorkerUnit({ position, scale = 1 }: { position: readonly [number, number, number]; scale?: number }) {
  return (
    <group position={[...position]} scale={scale}>
      <mesh position={[0, 0.78, 0]} castShadow>
        <sphereGeometry args={[0.2, 16, 10]} />
        <meshStandardMaterial color={COLORS.copper} roughness={0.82} metalness={0.04} />
      </mesh>
      <mesh position={[0, 0.94, 0]} scale={[1.15, 0.48, 1.04]} castShadow>
        <sphereGeometry args={[0.235, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={COLORS.cypress} roughness={0.72} />
      </mesh>
      <mesh position={[0, 0.9, 0.11]} scale={[1.34, 0.22, 0.58]}>
        <boxGeometry args={[0.38, 0.08, 0.22]} />
        <meshStandardMaterial color={COLORS.cypress} roughness={0.72} />
      </mesh>
      <mesh position={[0, 0.3, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.42, 0.72, 6]} />
        <meshStandardMaterial color={COLORS.cypress} roughness={0.84} />
      </mesh>
      <mesh position={[0, 0.38, 0.35]} scale={[1, 0.75, 0.2]}>
        <boxGeometry args={[0.3, 0.38, 0.1]} />
        <meshStandardMaterial color={COLORS.copper} roughness={0.78} />
      </mesh>
      <mesh position={[0, -0.11, 0]}>
        <cylinderGeometry args={[0.37, 0.4, 0.06, 24]} />
        <meshStandardMaterial color={COLORS.graphite} roughness={0.82} />
      </mesh>
      <mesh position={[0, -0.13, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.46, 0.018, 8, 28]} />
        <meshBasicMaterial color={COLORS.copper} />
      </mesh>
    </group>
  );
}

function BrandStandard() {
  return (
    <group position={[0, 1.46, -1.52]}>
      <mesh>
        <circleGeometry args={[0.76, 48]} />
        <meshBasicMaterial color={COLORS.bone} />
      </mesh>
      <mesh position={[0, -0.96, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.045, 0.075, 1.2, 16]} />
        <meshStandardMaterial color={COLORS.graphite} roughness={0.75} />
      </mesh>
    </group>
  );
}

function WorkforceField({ isPhone, reduceMotion }: SceneProps) {
  const field = useRef<Group>(null);
  const visibleCrew = isPhone ? crew.slice(1, 6) : crew;

  useFrame((state, delta) => {
    if (!field.current || reduceMotion) return;
    const targetY = isPhone ? 0 : state.pointer.x * 0.08;
    const targetX = isPhone ? -0.04 : -0.04 + state.pointer.y * 0.035;
    field.current.rotation.y = MathUtils.damp(field.current.rotation.y, targetY, 4, delta);
    field.current.rotation.x = MathUtils.damp(field.current.rotation.x, targetX, 4, delta);
    field.current.position.y = Math.sin(state.clock.elapsedTime * 0.7) * 0.018;
  });

  return (
    <group ref={field} position={[0, isPhone ? -0.56 : -0.48, 0]} scale={isPhone ? 0.77 : 0.9} rotation={[-0.04, 0, 0]}>
      <BrandStandard />
      {visibleCrew.map(([x, y, z, scale], index) => (
        <WorkerUnit key={index} position={[x, y, z]} scale={scale} />
      ))}
      {visibleCrew.map(([x, , z], index) => (
        <Line
          key={'route-' + index}
          points={[[x, -0.42, z], [x * 0.44, -0.43, 1.06], [0, -0.43, 1.44]]}
          color={index === 2 ? COLORS.copper : COLORS.zinc}
          lineWidth={isPhone ? 0.65 : 0.85}
          transparent
          opacity={index === 2 ? 0.82 : 0.38}
        />
      ))}
      <mesh position={[0, -0.42, 1.44]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 0.035, 24]} />
        <meshStandardMaterial color={COLORS.copper} emissive={COLORS.copper} emissiveIntensity={0.12} />
      </mesh>
      <gridHelper args={[8, 16, COLORS.mist, COLORS.mist]} position={[0, -0.46, 0]} />
    </group>
  );
}

function SceneContent(props: SceneProps) {
  return (
    <>
      <ambientLight intensity={1.7} />
      <hemisphereLight color="#FFFFFF" groundColor={COLORS.mist} intensity={1.5} />
      <directionalLight position={[4, 7, 6]} intensity={2.4} color="#FFFFFF" castShadow={false} />
      <WorkforceField {...props} />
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
      <div className="scene-fallback" role="img" aria-label="ORJ technical workforce identity">
        <img src="/brand/orj-emblem.svg" alt="" />
      </div>
    );
  }

  return (
    <div ref={sceneRef} className="engineering-scene" aria-label="Animated formation of ORJ technical workers">
      <Suspense fallback={<div className="scene-loader">Loading workforce view</div>}>
        <Canvas
          role="img"
          aria-label="A three-dimensional formation of hardhat technicians connected to one ORJ project hub"
          camera={{ position: [0, 1.35, isPhone ? 7.8 : 7.25], fov: isPhone ? 43 : 39 }}
          dpr={isPhone ? 1 : [1, 1.5]}
          frameloop={isVisible && !reduceMotion ? 'always' : 'demand'}
          gl={{ antialias: !isPhone, alpha: true, powerPreference: 'high-performance' }}
          performance={{ min: 0.6 }}
        >
          <SceneContent isPhone={isPhone} reduceMotion={reduceMotion} />
        </Canvas>
      </Suspense>
      <img className="engineering-scene__mark" src="/brand/orj-emblem.svg" alt="" aria-hidden="true" />
      <div className="engineering-scene__legend" aria-hidden="true">
        <span>Skilled</span><span>Coordinated</span><span>Ready</span>
      </div>
    </div>
  );
}
