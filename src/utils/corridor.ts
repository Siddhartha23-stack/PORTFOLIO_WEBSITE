import type { WallSide } from '../data/portfolio';
import { clamp, lerp } from './math';

export const CORRIDOR = {
  wallDistance: 5.5,
  wallHeight: 9,
  length: 440,
  floorStartZ: 40,
  floorEndZ: -400,
  startZ: 30,
  endZ: -360,
  cameraHeight: 1.8,
  fov: 55,
  chamberZ: -330,
  cardWidth: 6.4,
  cardHeight: 9.6,
} as const;

export const CORRIDOR_CENTER_Z = (CORRIDOR.floorStartZ + CORRIDOR.floorEndZ) / 2;

export const zToProgress = (z: number): number =>
  clamp((CORRIDOR.startZ - z) / (CORRIDOR.startZ - CORRIDOR.endZ), 0, 1);

export const progressToZ = (progress: number): number =>
  lerp(CORRIDOR.startZ, CORRIDOR.endZ, clamp(progress, 0, 1));

export const wallX = (wall: WallSide): number =>
  wall === 'left' ? -CORRIDOR.wallDistance : CORRIDOR.wallDistance;

/**
 * Cards are mounted on the walls like angled exhibition panels so they face the
 * visitor as the camera travels forward instead of being seen edge-on.
 */
export const CARD_ANGLE = 1.13;

export const cardX = (wall: WallSide): number =>
  (wall === 'left' ? -1 : 1) *
  (CORRIDOR.wallDistance - (CORRIDOR.cardWidth * Math.cos(CARD_ANGLE)) / 2);

export const wallRotationY = (wall: WallSide): number =>
  (wall === 'left' ? 1 : -1) * CARD_ANGLE;

export const cardCenterY = (): number => CORRIDOR.cardHeight / 2 + 0.8;

export const cameraLookAtZ = (cameraZ: number): number => cameraZ - 14;