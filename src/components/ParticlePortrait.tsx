import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { useMemo, useRef } from 'react';
import type { FC } from 'react';
import * as THREE from 'three';
import { samplePortrait } from '../utils/texture';

interface ParticlePortraitProps {
  photo: string;
  onRevealed?: () => void;
  pointSize?: number;
}

const vertexShader = /* glsl */ `
attribute vec3 aTarget;
attribute float aSeed;
uniform float uProgress;
uniform float uTime;
uniform float uSize;
varying float vFade;

void main() {
  float eased = 1.0 - pow(1.0 - clamp(uProgress, 0.0, 1.0), 3.0);
  vec3 drift = vec3(
    sin(uTime * 1.3 + aSeed * 17.0),
    cos(uTime * 1.1 + aSeed * 11.0),
    sin(uTime * 0.7 + aSeed * 7.0)
  ) * 0.05;
  vec3 current = mix(position, aTarget + drift, eased);
  vec4 modelViewPosition = modelViewMatrix * vec4(current, 1.0);
  gl_Position = projectionMatrix * modelViewPosition;
  gl_PointSize = uSize * (1.25 - eased * 0.35) * (260.0 / max(0.001, -modelViewPosition.z));
  vFade = mix(0.4, 1.0, eased);
}
`;

const fragmentShader = /* glsl */ `
uniform vec3 uColor;
varying float vFade;

void main() {
  vec2 centered = gl_PointCoord - vec2(0.5);
  float distanceFromCenter = length(centered);
  if (distanceFromCenter > 0.5) discard;
  float alpha = smoothstep(0.5, 0.08, distanceFromCenter) * vFade;
  gl_FragColor = vec4(uColor, alpha);
}
`;

export const ParticlePortrait: FC<ParticlePortraitProps> = ({
  photo,
  onRevealed,
  pointSize = 0.04,
}) => {
  const texture = useTexture(photo);
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const revealedRef = useRef(false);
  const callbackRef = useRef(onRevealed);
  callbackRef.current = onRevealed;

  const sample = useMemo(
    () => samplePortrait(texture.image as CanvasImageSource, 104, 104, 0.2, 2.7),
    [texture],
  );
  const seeds = useMemo(() => {
    const values = new Float32Array(sample.count);
    for (let index = 0; index < sample.count; index += 1) {
      values[index] = Math.random();
    }
    return values;
  }, [sample.count]);

  const uniforms = useMemo(
    () => ({
      uProgress: { value: 0 },
      uTime: { value: 0 },
      uSize: { value: pointSize },
      uColor: { value: new THREE.Color('#8dfbff') },
    }),
    [pointSize],
  );

  useFrame((state, delta) => {
    const material = materialRef.current;
    if (!material) return;

    material.uniforms.uTime.value = state.clock.elapsedTime;

    if (material.uniforms.uProgress.value < 1) {
      material.uniforms.uProgress.value = Math.min(
        1,
        material.uniforms.uProgress.value + delta * 0.55,
      );

      if (material.uniforms.uProgress.value >= 1 && !revealedRef.current) {
        revealedRef.current = true;
        callbackRef.current?.();
      }
    }
  });

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[sample.scattered, 3]} />
        <bufferAttribute attach="attributes-aTarget" args={[sample.targets, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};