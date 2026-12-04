export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max);

export const lerp = (from: number, to: number, t: number): number => from + (to - from) * t;

export const inverseLerp = (from: number, to: number, value: number): number =>
  from === to ? 0 : (value - from) / (to - from);

export const mapRange = (
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
): number => lerp(outMin, outMax, inverseLerp(inMin, inMax, value));

export const damp = (current: number, target: number, smoothing: number, delta: number): number =>
  lerp(current, target, 1 - Math.exp(-smoothing * Math.max(delta, 0)));

export const smoothstep = (t: number): number => {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
};

export const easeOutCubic = (t: number): number => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
