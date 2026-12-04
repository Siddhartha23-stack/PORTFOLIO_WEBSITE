import { useFrame } from '@react-three/fiber';
import { useMemo, useRef, useState } from 'react';
import type { FC } from 'react';
import * as THREE from 'three';
import type { PortfolioCard } from '../data/portfolio';
import { CORRIDOR, cardCenterY, cardX, wallRotationY } from '../utils/corridor';
import { createLabelTexture } from '../utils/texture';
import { damp } from '../utils/math';

interface WallCardProps {
  card: PortfolioCard;
  texture: THREE.Texture;
  isActive: boolean;
  onOpen: (id: string) => void;
}

export const WallCard: FC<WallCardProps> = ({ card, texture, isActive, onOpen }) => {
  const groupRef = useRef<THREE.Group>(null);
  const sweepRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  const labelTexture = useMemo(
    () => createLabelTexture(card.title, card.subtitle, card.index),
    [card.title, card.subtitle, card.index],
  );

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (group) {
      const targetScale = hovered ? 1.035 : 1;
      const next = damp(group.scale.x, targetScale, 7, delta);
      group.scale.setScalar(next);
    }

    const sweep = sweepRef.current;
    if (sweep) {
      const cycle = (state.clock.elapsedTime * 0.28) % 1;
      sweep.position.y = THREE.MathUtils.lerp(
        -CORRIDOR.cardHeight / 2,
        CORRIDOR.cardHeight / 2,
        cycle,
      );
      const material = sweep.material as THREE.MeshBasicMaterial;
      material.opacity = Math.sin(cycle * Math.PI) * 0.22;
    }
  });

  const emissiveIntensity = isActive ? 1.45 : hovered ? 1.25 : 0.95;

  return (
    <group
      ref={groupRef}
      position={[cardX(card.wall), cardCenterY(), card.positionZ]}
      rotation={[0, wallRotationY(card.wall), 0]}
      onClick={(event) => {
        event.stopPropagation();
        onOpen(card.id);
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = '';
      }}
    >
      <mesh>
        <planeGeometry args={[CORRIDOR.cardWidth, CORRIDOR.cardHeight]} />
        <meshStandardMaterial
          map={texture}
          emissiveMap={texture}
          emissive="#1b7fa3"
          emissiveIntensity={emissiveIntensity}
          roughness={0.3}
          metalness={0.2}
          toneMapped={false}
        />
      </mesh>

      <mesh position={[0, 0, 0.03]}>
        <planeGeometry args={[CORRIDOR.cardWidth + 0.5, CORRIDOR.cardHeight + 0.5]} />
        <meshBasicMaterial color="#0b1b2c" transparent opacity={0.5} />
      </mesh>

      {[
        { position: [0, CORRIDOR.cardHeight / 2 + 0.16, 0.08] as const, size: [CORRIDOR.cardWidth + 0.7, 0.16] as const },
        { position: [0, -CORRIDOR.cardHeight / 2 - 0.16, 0.08] as const, size: [CORRIDOR.cardWidth + 0.7, 0.16] as const },
        { position: [-CORRIDOR.cardWidth / 2 - 0.16, 0, 0.08] as const, size: [0.16, CORRIDOR.cardHeight + 0.7] as const },
        { position: [CORRIDOR.cardWidth / 2 + 0.16, 0, 0.08] as const, size: [0.16, CORRIDOR.cardHeight + 0.7] as const },
      ].map((frame) => (
        <mesh key={frame.position.join('-')} position={frame.position}>
          <planeGeometry args={[frame.size[0], frame.size[1]]} />
          <meshBasicMaterial color={isActive ? '#8dfbff' : '#2ad4ff'} toneMapped={false} />
        </mesh>
      ))}

      <mesh position={[0, -CORRIDOR.cardHeight / 2 + 0.62, 0.12]}>
        <planeGeometry args={[CORRIDOR.cardWidth - 0.2, 1.28]} />
        <meshBasicMaterial map={labelTexture} transparent toneMapped={false} />
      </mesh>

      <mesh ref={sweepRef} position={[0, 0, 0.14]}>
        <planeGeometry args={[CORRIDOR.cardWidth, 0.9]} />
        <meshBasicMaterial color="#bff8ff" transparent opacity={0} toneMapped={false} />
      </mesh>
    </group>
  );
};