import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  Line as ThreeLine,
  LineDashedMaterial,
  MathUtils,
  Vector3,
  type Group,
} from 'three';

/* ---------------------------------------------------------------------------
   ORJ — DEPLOYMENT FIELD
   The hero scene states what ORJ does: skilled technical manpower is pooled at
   an ORJ dispatch hub and supplied continuously to construction structures
   across the UAE, where the technical service work is carried out.

   Brand rules observed (02 Colour):
   - six values only, no seventh
   - Copper is the worker only
   - flat matte: Lambert shading, no gloss, no shadow casting, no gradients
------------------------------------------------------------------------------ */

const C = {
  graphite: '#0F1315',
  cypress: '#14453A',
  zinc: '#8C979B',
  copper: '#B7794E',
  mist: '#D9DEDB',
  bone: '#F4F2EE',
} as const;

type SceneProps = {
  isPhone: boolean;
  reduceMotion: boolean;
};

const HUB = new Vector3(-2.85, 0, 2.15);

type Site = {
  position: [number, number, number];
  floors: number;
  width: number;
  depth: number;
  crane?: boolean;
  trade: string;
};

const SITES: Site[] = [
  { position: [-0.15, 0, -0.55], floors: 5, width: 1.45, depth: 1.3, crane: true, trade: 'MEP' },
  { position: [1.95, 0, 1.45], floors: 3, width: 1.25, depth: 1.15, trade: 'HVAC' },
  { position: [2.75, 0, -2.35], floors: 8, width: 1.2, depth: 1.2, trade: 'ELEC' },
];

// A phone band is short and narrow, so the field is re-staged rather than scaled:
// two structures, pulled close, read at size instead of three read small.
const PHONE_SITES: Site[] = [
  { position: [-0.05, 0, -0.35], floors: 5, width: 1.4, depth: 1.25, crane: true, trade: 'MEP' },
  { position: [2.1, 0, -1.5], floors: 7, width: 1.15, depth: 1.15, trade: 'ELEC' },
];

const PHONE_HUB = new Vector3(-2.15, 0, 1.7);

/* --- The worker: hard hat, head, torso. Echoes the emblem figure. --------- */

function Worker({
  position,
  rotation = 0,
  scale = 1,
  solid = false,
}: {
  position: [number, number, number];
  rotation?: number;
  scale?: number;
  solid?: boolean;
}) {
  const body = solid ? C.copper : C.zinc;
  return (
    <group position={position} rotation={[0, rotation, 0]} scale={scale}>
      {/* hard hat — copper, always */}
      <mesh position={[0, 0.625, 0]}>
        <sphereGeometry args={[0.098, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshLambertMaterial color={C.copper} />
      </mesh>
      <mesh position={[0, 0.618, 0]}>
        <cylinderGeometry args={[0.128, 0.128, 0.018, 16]} />
        <meshLambertMaterial color={C.copper} />
      </mesh>
      {/* head */}
      <mesh position={[0, 0.552, 0]}>
        <sphereGeometry args={[0.072, 12, 9]} />
        <meshLambertMaterial color={body} />
      </mesh>
      {/* shoulders */}
      <mesh position={[0, 0.44, 0]}>
        <boxGeometry args={[0.27, 0.085, 0.135]} />
        <meshLambertMaterial color={body} />
      </mesh>
      {/* torso */}
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.098, 0.118, 0.26, 10]} />
        <meshLambertMaterial color={body} />
      </mesh>
      {/* legs */}
      <mesh position={[0, 0.075, 0]}>
        <boxGeometry args={[0.16, 0.19, 0.105]} />
        <meshLambertMaterial color={solid ? C.copper : C.graphite} />
      </mesh>
    </group>
  );
}

/* --- The construction structure: frame, slabs, crane ---------------------- */

function Structure({ site }: { site: Site }) {
  const { position, floors, width, depth, crane } = site;
  const storey = 0.46;
  const half = { x: width / 2, z: depth / 2 };
  const columns: [number, number][] = [
    [-half.x, -half.z],
    [half.x, -half.z],
    [-half.x, half.z],
    [half.x, half.z],
  ];
  const height = floors * storey;

  return (
    <group position={position}>
      {/* columns */}
      {columns.map(([x, z], i) => (
        <mesh key={'col' + i} position={[x, height / 2, z]}>
          <boxGeometry args={[0.075, height, 0.075]} />
          <meshLambertMaterial color={C.zinc} />
        </mesh>
      ))}

      {/* floor slabs — the topmost is still open steel */}
      {Array.from({ length: floors }).map((_, i) => {
        const y = (i + 1) * storey;
        const topmost = i === floors - 1;
        // Upper levels are still open steel — the build is in progress.
        const decked = !topmost && i < floors - 2;
        return (
          <mesh key={'slab' + i} position={[0, y, 0]}>
            <boxGeometry args={[width * 0.97, decked ? 0.045 : 0.03, depth * 0.97]} />
            <meshLambertMaterial
              color={decked ? C.cypress : C.zinc}
              transparent
              opacity={decked ? 1 : 0.7}
            />
          </mesh>
        );
      })}

      {/* facade mullions on the completed lower levels */}
      {[-0.34, 0, 0.34].map((f, i) => (
        <mesh key={'mul' + i} position={[f * width, height * 0.3, half.z * 0.99]}>
          <boxGeometry args={[0.03, height * 0.6, 0.03]} />
          <meshLambertMaterial color={C.zinc} transparent opacity={0.45} />
        </mesh>
      ))}

      {/* diagonal brace on the front face */}
      <mesh position={[0, height * 0.5, half.z]} rotation={[0, 0, Math.atan2(width, height)]}>
        <boxGeometry args={[0.035, Math.hypot(width, height), 0.035]} />
        <meshLambertMaterial color={C.zinc} transparent opacity={0.55} />
      </mesh>

      {/* base pad */}
      <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width + 0.7, depth + 0.7]} />
        <meshLambertMaterial color={C.graphite} transparent opacity={0.55} />
      </mesh>

      {crane && (
        <group position={[half.x + 0.55, 0, -half.z - 0.35]}>
          <mesh position={[0, (height + 1.3) / 2, 0]}>
            <boxGeometry args={[0.085, height + 1.3, 0.085]} />
            <meshLambertMaterial color={C.zinc} />
          </mesh>
          <mesh position={[-0.95, height + 1.25, 0]}>
            <boxGeometry args={[2.6, 0.075, 0.075]} />
            <meshLambertMaterial color={C.zinc} />
          </mesh>
          <mesh position={[-1.75, height + 0.86, 0]}>
            <boxGeometry args={[0.02, 0.72, 0.02]} />
            <meshLambertMaterial color={C.mist} />
          </mesh>
          <mesh position={[-1.75, height + 0.46, 0]}>
            <boxGeometry args={[0.17, 0.13, 0.17]} />
            <meshLambertMaterial color={C.zinc} />
          </mesh>
        </group>
      )}
    </group>
  );
}

/* --- The ORJ dispatch hub: the pool of skilled people -------------------- */

function DispatchHub({ isPhone }: { isPhone: boolean }) {
  const origin = isPhone ? PHONE_HUB : HUB;
  const pool: Array<[number, number, number]> = [
    [-0.5, 0, 0.4],
    [0.0, 0, 0.56],
    [0.52, 0, 0.34],
    [-0.3, 0, -0.2],
    [0.34, 0, -0.26],
    [-0.7, 0, -0.04],
  ];
  const visible = isPhone ? pool.slice(0, 4) : pool;

  return (
    <group position={origin.toArray()}>
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[1.12, 1.12, 0.06, 40]} />
        <meshLambertMaterial color={C.cypress} />
      </mesh>
      {/* one copper ring — the accent on this surface */}
      <mesh position={[0, 0.068, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.13, 1.19, 48]} />
        <meshBasicMaterial color={C.copper} />
      </mesh>
      {visible.map((p, i) => (
        <Worker key={i} position={[p[0], 0.06, p[2]]} rotation={-0.5 + i * 0.34} scale={0.92} />
      ))}
    </group>
  );
}

/* --- Supply routes with workers travelling hub -> site ------------------- */

function SupplyRoute({
  site,
  index,
  isPhone,
  reduceMotion,
}: {
  site: Site;
  index: number;
  isPhone: boolean;
  reduceMotion: boolean;
}) {
  const origin = isPhone ? PHONE_HUB : HUB;
  const target = useMemo(
    () => new Vector3(site.position[0], 0, site.position[2] + site.depth / 2 + 0.62),
    [site],
  );

  const curve = useMemo(() => {
    const mid = origin.clone().lerp(target, 0.5);
    mid.z += index === 1 ? 1.15 : -0.85;
    mid.y = 0;
    return new CatmullRomCurve3([origin.clone(), mid, target.clone()]);
  }, [target, index, origin]);

  const route = useMemo(() => {
    const pts = curve.getPoints(64).map((p) => new Vector3(p.x, 0.035, p.z));
    const geometry = new BufferGeometry().setFromPoints(pts);
    const material = new LineDashedMaterial({
      color: new Color(C.zinc),
      dashSize: 0.16,
      gapSize: 0.12,
      transparent: true,
      opacity: 0.45,
    });
    const line = new ThreeLine(geometry, material);
    line.computeLineDistances();
    return line;
  }, [curve]);

  useEffect(
    () => () => {
      route.geometry.dispose();
      (route.material as LineDashedMaterial).dispose();
    },
    [route],
  );

  const travellers = isPhone ? 1 : 2;
  const refs = useRef<Array<Group | null>>([]);

  useFrame((state) => {
    const t = reduceMotion ? 0.55 : state.clock.elapsedTime;
    for (let i = 0; i < travellers; i += 1) {
      const group = refs.current[i];
      if (!group) continue;
      const offset = index * 0.21 + i / travellers;
      const progress = reduceMotion ? (offset + 0.35) % 1 : (t / 7 + offset) % 1;
      const point = curve.getPointAt(progress);
      const ahead = curve.getPointAt(Math.min(progress + 0.02, 1));
      group.position.set(point.x, 0.04, point.z);
      group.rotation.y = Math.atan2(ahead.x - point.x, ahead.z - point.z);
      // fade in at the hub, fade out at the site
      const edge = Math.min(progress, 1 - progress);
      group.scale.setScalar(MathUtils.clamp(edge * 12, 0, 1) * 0.86);
    }
  });

  return (
    <group>
      <primitive object={route} />
      <mesh position={[target.x, 0.02, target.z]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.15, 0.19, 24]} />
        <meshBasicMaterial color={C.copper} />
      </mesh>
      {Array.from({ length: travellers }).map((_, i) => (
        <group
          key={i}
          ref={(node) => {
            refs.current[i] = node;
          }}
        >
          <Worker position={[0, 0, 0]} scale={0.86} solid />
        </group>
      ))}
    </group>
  );
}

/* --- Field --------------------------------------------------------------- */

function DeploymentField({ isPhone, reduceMotion }: SceneProps) {
  const field = useRef<Group>(null);
  const sites = isPhone ? PHONE_SITES : SITES;

  useFrame((state, delta) => {
    if (!field.current || reduceMotion) return;
    const targetY = isPhone ? 0.12 : 0.12 + state.pointer.x * 0.1;
    const targetX = isPhone ? 0 : state.pointer.y * 0.04;
    field.current.rotation.y = MathUtils.damp(field.current.rotation.y, targetY, 3.2, delta);
    field.current.rotation.x = MathUtils.damp(field.current.rotation.x, targetX, 3.2, delta);
  });

  return (
    <group
      ref={field}
      position={isPhone ? [0.05, -0.62, 0.6] : [0.1, -1.15, 0.4]}
      scale={isPhone ? 0.94 : 0.93}
      rotation={[0, isPhone ? 0.3 : 0.16, 0]}
    >
      <gridHelper args={isPhone ? [12, 12, C.zinc, C.zinc] : [26, 26, C.zinc, C.zinc]} position={[0, 0, 0]}>
        <lineBasicMaterial attach="material" color={C.zinc} transparent opacity={0.16} />
      </gridHelper>
      <DispatchHub isPhone={isPhone} />
      {sites.map((site, index) => (
        <Structure key={'s' + index} site={site} />
      ))}
      {sites.map((site, index) => (
        <SupplyRoute key={'r' + index} site={site} index={index} isPhone={isPhone} reduceMotion={reduceMotion} />
      ))}
    </group>
  );
}

function SceneContent(props: SceneProps) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <hemisphereLight color={C.bone} groundColor={C.graphite} intensity={0.45} />
      <directionalLight position={[-4, 8, 6]} intensity={0.8} color={C.bone} />
      <directionalLight position={[6, 4, -5]} intensity={0.3} color={C.mist} />
      <DeploymentField {...props} />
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
  const [isPhone, setIsPhone] = useState(() => window.matchMedia('(max-width: 760px)').matches);
  const [reduceMotion, setReduceMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const phoneMedia = window.matchMedia('(max-width: 760px)');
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
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), {
      threshold: 0.02,
    });
    observer.observe(scene);
    return () => observer.disconnect();
  }, []);

  if (!supported) {
    return (
      <div className="scene-fallback" role="img" aria-label="ORJ technical workforce">
        <img src="/brand/emblem-bone.svg" alt="" />
      </div>
    );
  }

  return (
    <div
      ref={sceneRef}
      className="engineering-scene"
      aria-label="ORJ deployment field: skilled technicians dispatched to construction sites"
    >
      <Suspense fallback={null}>
        <Canvas
          role="img"
          aria-label="A three-dimensional field in which hard-hatted ORJ technicians move from a central dispatch hub out to construction structures under build"
          camera={{ position: isPhone ? [0.9, 2.5, 7.4] : [0.15, 4.3, 13.4], fov: isPhone ? 46 : 33 }}
          dpr={isPhone ? 1 : [1, 1.6]}
          frameloop={isVisible && !reduceMotion ? 'always' : 'demand'}
          gl={{ antialias: !isPhone, alpha: true, powerPreference: 'high-performance' }}
          performance={{ min: 0.5 }}
        >
          <SceneContent isPhone={isPhone} reduceMotion={reduceMotion} />
        </Canvas>
      </Suspense>
    </div>
  );
}
