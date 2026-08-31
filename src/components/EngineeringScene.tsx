import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Edges, Line } from '@react-three/drei';
import type { Group } from 'three';

type AssemblyProps = {
  isPhone: boolean;
  reduceMotion: boolean;
};

function Fan({ reduceMotion }: { reduceMotion: boolean }) {
  const fan = useRef<Group>(null);

  useFrame((_, delta) => {
    if (!fan.current || reduceMotion) return;
    fan.current.rotation.z -= delta * 0.75;
  });

  return (
    <group position={[0, 0.08, 0.76]}>
      <mesh>
        <torusGeometry args={[0.48, 0.055, 12, 56]} />
        <meshStandardMaterial color="#176b4c" metalness={0.72} roughness={0.24} />
      </mesh>
      <group ref={fan}>
        {[0, 1, 2, 3, 4, 5].map((blade) => (
          <mesh key={blade} rotation={[0, 0, (blade * Math.PI) / 3]} position={[0, 0, 0.015]}>
            <boxGeometry args={[0.12, 0.7, 0.055]} />
            <meshStandardMaterial color="#28b7ac" metalness={0.52} roughness={0.32} />
          </mesh>
        ))}
      </group>
      <mesh position={[0, 0, 0.07]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.105, 0.105, 0.16, 24]} />
        <meshStandardMaterial color="#f28b4b" metalness={0.5} roughness={0.3} />
      </mesh>
    </group>
  );
}

function DuctSection({ position, length }: { position: [number, number, number]; length: number }) {
  return (
    <group position={position} rotation={[0, 0, Math.PI / 2]}>
      <mesh>
        <cylinderGeometry args={[0.46, 0.46, length, 24, 1, true]} />
        <meshStandardMaterial color="#d9e2de" metalness={0.72} roughness={0.28} side={2} />
      </mesh>
      {[-length / 2 + 0.08, length / 2 - 0.08].map((offset) => (
        <mesh key={offset} position={[0, offset, 0]}>
          <torusGeometry args={[0.47, 0.035, 8, 30]} />
          <meshStandardMaterial color="#78958a" metalness={0.64} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}

function PipeRun() {
  return (
    <group position={[1.48, -0.02, 0.1]}>
      <mesh position={[0, -0.48, 0]}>
        <cylinderGeometry args={[0.075, 0.075, 1.88, 16]} />
        <meshStandardMaterial color="#2c9fd4" metalness={0.38} roughness={0.3} />
      </mesh>
      <mesh position={[0.32, 0.42, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.075, 0.075, 0.64, 16]} />
        <meshStandardMaterial color="#2c9fd4" metalness={0.38} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.22, 0.038, 10, 32]} />
        <meshStandardMaterial color="#f28b4b" metalness={0.52} roughness={0.27} />
      </mesh>
      <mesh position={[0, 0.18, 0.03]} rotation={[0, 0, Math.PI / 4]}>
        <boxGeometry args={[0.56, 0.055, 0.055]} />
        <meshStandardMaterial color="#f28b4b" metalness={0.45} roughness={0.3} />
      </mesh>
    </group>
  );
}

function ControlPanel() {
  return (
    <group position={[1.72, -0.84, 0.18]} rotation={[0, -0.18, 0]}>
      <mesh>
        <boxGeometry args={[0.78, 1.1, 0.32]} />
        <meshStandardMaterial color="#173d31" metalness={0.48} roughness={0.3} />
        <Edges color="#7aa092" threshold={18} />
      </mesh>
      <mesh position={[0, 0, 0.175]}>
        <boxGeometry args={[0.58, 0.68, 0.025]} />
        <meshStandardMaterial color="#e9f2ee" metalness={0.12} roughness={0.48} />
      </mesh>
      {[-0.18, 0, 0.18].map((x, index) => (
        <mesh key={x} position={[x, 0.18, 0.205]}>
          <sphereGeometry args={[0.045, 14, 14]} />
          <meshStandardMaterial
            color={index === 1 ? '#e5f46d' : '#28b7ac'}
            emissive={index === 1 ? '#e5f46d' : '#28b7ac'}
            emissiveIntensity={0.7}
          />
        </mesh>
      ))}
      <mesh position={[0, -0.18, 0.205]}>
        <boxGeometry args={[0.34, 0.12, 0.035]} />
        <meshStandardMaterial color="#f28b4b" roughness={0.35} />
      </mesh>
    </group>
  );
}

function MepAssembly({ isPhone, reduceMotion }: AssemblyProps) {
  const group = useRef<Group>(null);
  const circuitPath = useMemo(
    () => [
      [-2.7, -1.25, -0.45],
      [-1.65, -1.25, -0.45],
      [-1.65, -0.82, -0.45],
      [0.85, -0.82, -0.45],
      [0.85, -1.25, -0.45],
      [1.72, -1.25, -0.45],
    ] as [number, number, number][],
    [],
  );

  useFrame((state, delta) => {
    if (!group.current || reduceMotion) return;
    group.current.rotation.y += delta * 0.065;
    if (!isPhone) {
      group.current.rotation.x = state.pointer.y * 0.035;
      group.current.position.x = state.pointer.x * 0.1;
    }
  });

  return (
    <group ref={group} position={isPhone ? [0, -0.1, 0] : [0.35, 0.05, 0]} scale={isPhone ? 0.73 : 0.82} rotation={[0.08, -0.2, 0]}>
      <group>
        <DuctSection position={[-1.75, 0.34, 0]} length={1.55} />
        <DuctSection position={[1.76, 0.34, 0]} length={1.35} />
        <mesh>
          <boxGeometry args={[2.35, 1.45, 1.46]} />
          <meshPhysicalMaterial color="#edf4f0" metalness={0.48} roughness={0.27} clearcoat={0.3} />
          <Edges color="#176b4c" threshold={14} />
        </mesh>
        <mesh position={[-0.78, 0.55, 0.745]}>
          <boxGeometry args={[0.5, 0.1, 0.035]} />
          <meshStandardMaterial color="#176b4c" roughness={0.35} />
        </mesh>
        <Fan reduceMotion={reduceMotion} />
      </group>
      <PipeRun />
      <ControlPanel />
      <mesh position={[0, -1.48, -0.2]}>
        <boxGeometry args={[5.7, 0.12, 2.25]} />
        <meshStandardMaterial color="#dce9e3" metalness={0.18} roughness={0.6} transparent opacity={0.7} />
        <Edges color="#9db8ac" threshold={15} />
      </mesh>
      <Line points={circuitPath} color="#f28b4b" lineWidth={1.15} transparent opacity={0.72} />
      {circuitPath.filter((_, index) => index !== 2).map((position, index) => (
        <mesh key={index} position={position}>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshStandardMaterial color="#e5f46d" emissive="#e5f46d" emissiveIntensity={0.75} />
        </mesh>
      ))}
    </group>
  );
}

function SceneContent({ isPhone, reduceMotion }: AssemblyProps) {
  return (
    <>
      <ambientLight intensity={1.55} />
      <hemisphereLight color="#ffffff" groundColor="#b9d8ca" intensity={1.5} />
      <directionalLight position={[4, 6, 5]} intensity={2.6} color="#ffffff" />
      <pointLight position={[-4, 1, 3]} intensity={11} color="#28b7ac" distance={9} />
      <pointLight position={[4, -1, 3]} intensity={8} color="#f28b4b" distance={8} />
      <MepAssembly isPhone={isPhone} reduceMotion={reduceMotion} />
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
      <div className="scene-fallback" role="img" aria-label="ORJ HVAC and MEP engineering assembly">
        <img src="/brand/emblem.png" alt="" />
      </div>
    );
  }

  return (
    <div ref={sceneRef} className="engineering-scene" aria-label="Animated HVAC and MEP engineering assembly">
      <Suspense fallback={<div className="scene-loader">Loading MEP systems</div>}>
        <Canvas
          role="img"
          aria-label="A three-dimensional HVAC air handling unit connected to ductwork, pipework and an electrical control panel"
          camera={{ position: [0, 0.05, 6.5], fov: isPhone ? 44 : 40 }}
          dpr={isPhone ? 1 : [1, 1.5]}
          frameloop={isVisible && !reduceMotion ? 'always' : 'demand'}
          gl={{ antialias: !isPhone, alpha: true, powerPreference: 'high-performance' }}
          performance={{ min: 0.55 }}
        >
          <SceneContent isPhone={isPhone} reduceMotion={reduceMotion} />
        </Canvas>
      </Suspense>
      <div className="engineering-scene__legend" aria-hidden="true">
        <span>HVAC</span><span>MEP</span><span>Controls</span>
      </div>
    </div>
  );
}
