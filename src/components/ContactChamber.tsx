import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { FC } from 'react';
import * as THREE from 'three';
import { CORRIDOR } from '../utils/corridor';

export const ContactChamber: FC = () => {
  const ringRef = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.18;
    }
    if (innerRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.4) * 0.04;
      innerRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group position={[0, 0, CORRIDOR.chamberZ]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -4]}>
        <planeGeometry args={[46, 48]} />
        <meshStandardMaterial color="#080b16" roughness={0.22} metalness={0.82} />
      </mesh>

      <mesh position={[0, 6, -26]}>
        <planeGeometry args={[46, 18]} />
        <meshStandardMaterial
          color="#070c1a"
          emissive="#062033"
          emissiveIntensity={0.8}
          roughness={0.7}
          metalness={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      <mesh ref={ringRef} position={[0, 5.2, -25.6]}>
        <ringGeometry args={[4.6, 5, 72]} />
        <meshBasicMaterial color="#5df6ff" transparent opacity={0.85} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>

      <mesh ref={innerRef} position={[0, 5.2, -25.4]}>
        <circleGeometry args={[4.2, 64]} />
        <meshBasicMaterial color="#0b2c46" transparent opacity={0.92} toneMapped={false} />
      </mesh>

      <mesh position={[0, 5.2, -25.2]}>
        <ringGeometry args={[2.6, 2.9, 64]} />
        <meshBasicMaterial color="#ffd700" transparent opacity={0.7} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>

      {[-13, 13].map((x) => (
        <group key={x}>
          <mesh position={[x, 5.5, -14]}>
            <boxGeometry args={[1.1, 11, 1.1]} />
            <meshStandardMaterial color="#0a1120" emissive="#07304a" emissiveIntensity={0.9} roughness={0.5} metalness={0.6} />
          </mesh>
          <mesh position={[x, 5.5, -13.4]}>
            <boxGeometry args={[0.16, 11, 0.16]} />
            <meshBasicMaterial color="#5df6ff" toneMapped={false} />
          </mesh>
        </group>
      ))}

      <mesh position={[0, 13, -8]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[46, 36]} />
        <meshStandardMaterial color="#060812" roughness={0.6} metalness={0.4} />
      </mesh>

      <pointLight position={[0, 6, -18]} color="#5df6ff" intensity={160} distance={70} decay={2} />
      <pointLight position={[0, 6, -4]} color="#2f7bff" intensity={90} distance={50} decay={2} />
    </group>
  );
};