import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { Suspense, useMemo, useRef } from 'react';
import type { FC, RefObject } from 'react';
import * as THREE from 'three';
import type { PortfolioCard } from '../data/portfolio';
import { CORRIDOR, CORRIDOR_CENTER_Z, cameraLookAtZ } from '../utils/corridor';
import { damp } from '../utils/math';
import type { JourneyState } from '../types';
import { WallCard } from './WallCard';
import { ContactChamber } from './ContactChamber';

export type RenderQuality = 'high' | 'medium' | 'low';

interface CorridorSceneProps {
  cards: PortfolioCard[];
  stateRef: RefObject<JourneyState | null>;
  activeCardId: string | null;
  onOpenCard: (id: string) => void;
  quality: RenderQuality;
}

const CameraRig: FC<{ stateRef: RefObject<JourneyState | null> }> = ({ stateRef }) => {
  const { camera } = useThree();

  useFrame((_, delta) => {
    const state = stateRef.current;
    if (!state) return;

    const nextZ = damp(camera.position.z, state.targetZ, 3.4, delta);
    state.velocity = nextZ - camera.position.z;
    camera.position.z = nextZ;
    camera.position.x = Math.sin(nextZ * 0.03) * 0.16;
    camera.position.y = CORRIDOR.cameraHeight + Math.cos(nextZ * 0.021) * 0.07;
    camera.lookAt(0, 2.4, cameraLookAtZ(nextZ));
  });

  return null;
};

const DustField: FC<{ count: number }> = ({ count }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const array = new Float32Array(count * 3);
    for (let index = 0; index < count; index += 1) {
      array[index * 3] = (Math.random() - 0.5) * 10;
      array[index * 3 + 1] = Math.random() * 7.5 + 0.3;
      array[index * 3 + 2] = CORRIDOR.floorEndZ + Math.random() * CORRIDOR.length;
    }
    return array;
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.012;
    pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.25;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.055}
        color="#79ecff"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

const floorTraces = [
  { x: -3.6, color: '#ffd700', opacity: 0.32 },
  { x: -1.8, color: '#2ad4ff', opacity: 0.26 },
  { x: 0, color: '#ffd700', opacity: 0.22 },
  { x: 1.8, color: '#2ad4ff', opacity: 0.26 },
  { x: 3.6, color: '#ffd700', opacity: 0.32 },
];

const crossTraces = [-260, -190, -120, -50, 10];

const CorridorShell: FC = () => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, CORRIDOR_CENTER_Z]}>
      <planeGeometry args={[11, CORRIDOR.length]} />
      <meshStandardMaterial color="#0a1120" roughness={0.24} metalness={0.8} />
    </mesh>

    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, CORRIDOR.wallHeight, CORRIDOR_CENTER_Z]}>
      <planeGeometry args={[11, CORRIDOR.length]} />
      <meshStandardMaterial color="#0b1224" roughness={0.6} metalness={0.35} />
    </mesh>

    <mesh
      position={[-CORRIDOR.wallDistance, CORRIDOR.wallHeight / 2, CORRIDOR_CENTER_Z]}
      rotation={[0, Math.PI / 2, 0]}
    >
      <planeGeometry args={[CORRIDOR.length, CORRIDOR.wallHeight]} />
      <meshStandardMaterial
        color="#141f38"
        emissive="#0a2740"
        emissiveIntensity={0.4}
        roughness={0.68}
        metalness={0.18}
        side={THREE.DoubleSide}
      />
    </mesh>

    <mesh
      position={[CORRIDOR.wallDistance, CORRIDOR.wallHeight / 2, CORRIDOR_CENTER_Z]}
      rotation={[0, -Math.PI / 2, 0]}
    >
      <planeGeometry args={[CORRIDOR.length, CORRIDOR.wallHeight]} />
      <meshStandardMaterial
        color="#141f38"
        emissive="#0a2740"
        emissiveIntensity={0.4}
        roughness={0.68}
        metalness={0.18}
        side={THREE.DoubleSide}
      />
    </mesh>

    {[-1, 1].map((side) =>
      [-330, -270, -210, -150, -90, -30, 20].map((z) => (
        <mesh
          key={`rib-${side}-${z}`}
          position={[side * (CORRIDOR.wallDistance - 0.06), CORRIDOR.wallHeight / 2, z]}
          rotation={[0, side === -1 ? Math.PI / 2 : -Math.PI / 2, 0]}
        >
          <planeGeometry args={[0.42, CORRIDOR.wallHeight]} />
          <meshBasicMaterial color="#1d3a63" transparent opacity={0.75} toneMapped={false} />
        </mesh>
      )),
    )}

    {floorTraces.map((trace) => (
      <mesh key={`trace-${trace.x}`} rotation={[-Math.PI / 2, 0, 0]} position={[trace.x, 0.015, CORRIDOR_CENTER_Z]}>
        <planeGeometry args={[0.09, CORRIDOR.length]} />
        <meshBasicMaterial color={trace.color} transparent opacity={trace.opacity} toneMapped={false} />
      </mesh>
    ))}

    {crossTraces.map((z) => (
      <mesh key={`cross-${z}`} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, z]}>
        <planeGeometry args={[10, 0.07]} />
        <meshBasicMaterial color="#2ad4ff" transparent opacity={0.18} toneMapped={false} />
      </mesh>
    ))}

    {[-1, 1].map((side) => (
      <group key={`edge-${side}`}>
        <mesh position={[side * (CORRIDOR.wallDistance - 0.12), 0.22, CORRIDOR_CENTER_Z]}>
          <boxGeometry args={[0.05, 0.08, CORRIDOR.length]} />
          <meshBasicMaterial color="#2ad4ff" toneMapped={false} />
        </mesh>
        <mesh position={[side * (CORRIDOR.wallDistance - 0.12), CORRIDOR.wallHeight - 0.22, CORRIDOR_CENTER_Z]}>
          <boxGeometry args={[0.05, 0.08, CORRIDOR.length]} />
          <meshBasicMaterial color="#2ad4ff" toneMapped={false} />
        </mesh>
      </group>
    ))}

    {[-300, -240, -180, -120, -60, 0, 30].map((z) => (
      <group key={`lamp-${z}`}>
        <mesh position={[0, CORRIDOR.wallHeight - 0.12, z]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[4.6, 0.42]} />
          <meshBasicMaterial color="#bff8ff" transparent opacity={0.45} toneMapped={false} />
        </mesh>
        <pointLight
          position={[0, CORRIDOR.wallHeight - 1.8, z]}
          color="#5df6ff"
          intensity={120}
          distance={44}
          decay={2}
        />
      </group>
    ))}
  </group>
);

const CorridorContents: FC<CorridorSceneProps> = ({
  cards,
  stateRef,
  activeCardId,
  onOpenCard,
  quality,
}) => {
  const visualUrls = useMemo(() => cards.map((card) => card.visual), [cards]);
  const textures = useTexture(visualUrls) as THREE.Texture[];
  const dustCount = quality === 'high' ? 900 : quality === 'medium' ? 420 : 220;

  return (
    <>
      <CameraRig stateRef={stateRef} />
      <CorridorShell />
      <DustField count={dustCount} />
      {cards.map((card, index) => (
        <WallCard
          key={card.id}
          card={card}
          texture={textures[index]}
          isActive={activeCardId === card.id}
          onOpen={onOpenCard}
        />
      ))}
      <ContactChamber />
    </>
  );
};

export const CorridorScene: FC<CorridorSceneProps> = (props) => {
  const { quality } = props;

  return (
    <Canvas
      dpr={quality === 'high' ? [1, 2] : [1, 1.5]}
      gl={{ antialias: quality === 'high', powerPreference: 'high-performance' }}
      camera={{
        fov: CORRIDOR.fov,
        near: 0.1,
        far: 700,
        position: [0, CORRIDOR.cameraHeight, CORRIDOR.startZ],
      }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
    >
      <color attach="background" args={['#04060f']} />
      <fog attach="fog" args={['#04060f', 26, 230]} />

      <ambientLight intensity={0.55} color="#33477d" />
      <hemisphereLight args={['#4a7bff', '#070b16', 0.7]} />
      <pointLight position={[0, 3.2, CORRIDOR.startZ - 18]} color="#8dfbff" intensity={70} distance={60} decay={2} />

      <Suspense fallback={null}>
        <CorridorContents {...props} />
      </Suspense>
    </Canvas>
  );
};