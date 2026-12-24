export type SpringConfig = {
  stiffness: number;
  damping: number;
  mass?: number;
  deceleration?: number;
};

export type PhysicsPreset = SpringConfig & {
  id: string;
  name: string;
  mass: number;
  deceleration: number;
};

export const PHYSICS_PRESETS: readonly PhysicsPreset[] = [
  {
    id: "ios",
    name: "流畅 iOS",
    stiffness: 260,
    damping: 28,
    mass: 1,
    deceleration: 0.994,
  },
  {
    id: "crisp",
    name: "清脆机械",
    stiffness: 420,
    damping: 26,
    mass: 1,
    deceleration: 0.99,
  },
  {
    id: "bouncy",
    name: "果冻弹性",
    stiffness: 190,
    damping: 12,
    mass: 1,
    deceleration: 0.996,
  },
  {
    id: "calm",
    name: "沉稳过阻尼",
    stiffness: 220,
    damping: 38,
    mass: 1,
    deceleration: 0.986,
  },
] as const;

/**
 * iOS-style asymptotic rubber-band resistance beyond `limit`.
 */
export function rubberBand(
  offset: number,
  limit: number,
  dimension = 280,
  coeff = 0.55,
): number {
  if (Math.abs(offset) <= limit) return offset;
  const over = Math.abs(offset) - limit;
  const damp = (coeff * over * dimension) / (dimension + coeff * over);
  return Math.sign(offset) * (limit + damp);
}

/**
 * Linear resistance past `limit` for side-by-side comparison.
 */
export function linearClamp(
  offset: number,
  limit: number,
  factor = 0.32,
): number {
  if (Math.abs(offset) <= limit) return offset;
  const over = Math.abs(offset) - limit;
  return Math.sign(offset) * (limit + over * factor);
}

/**
 * Hard clamp with zero give beyond `limit`.
 */
export function hardClamp(offset: number, limit: number): number {
  return Math.max(-limit, Math.min(limit, offset));
}

/**
 * WWDC Fluid Interfaces projection formula.
 * Predicts where a coasting element will settle given its velocity (px/s).
 */
export function projectPosition(
  position: number,
  velocityPxPerSec: number,
  decelerationRate = 0.994,
): number {
  const rate = Math.max(0.9, Math.min(0.999, decelerationRate));
  return position + ((velocityPxPerSec / 1000) * rate) / (1 - rate);
}

export function nearestDetent(
  projected: number,
  detents: readonly number[],
): number {
  if (detents.length === 0) return projected;
  return detents.reduce((best, cur) =>
    Math.abs(cur - projected) < Math.abs(best - projected) ? cur : best,
  );
}

/**
 * Sub-stepped semi-implicit Euler spring integrator.
 * Numerically stable even at high stiffness or slow-motion playback.
 */
export function stepSpring(
  state: { x: number; v: number },
  target: number,
  cfg: SpringConfig,
  dtSec: number,
): { x: number; v: number; settled: boolean } {
  const mass = Math.max(0.2, cfg.mass ?? 1);
  const clampedDt = Math.max(0, Math.min(0.05, dtSec));
  const maxStep = 1 / 240;
  const steps = Math.max(1, Math.ceil(clampedDt / maxStep));
  const h = clampedDt / steps;

  let { x, v } = state;
  for (let i = 0; i < steps; i++) {
    const a = (-cfg.stiffness * (x - target) - cfg.damping * v) / mass;
    v += a * h;
    x += v * h;
  }

  const settled = Math.abs(x - target) < 0.15 && Math.abs(v) < 0.8;
  if (settled) {
    return { x: target, v: 0, settled: true };
  }
  return { x, v, settled: false };
}

export function computeZeta(
  stiffness: number,
  damping: number,
  mass = 1,
): number {
  return damping / (2 * Math.sqrt(Math.max(1, stiffness) * Math.max(0.2, mass)));
}

export function describeDamping(zeta: number): string {
  if (zeta < 0.9) return "欠阻尼弹性";
  if (zeta <= 1.1) return "临界最优";
  return "过阻尼沉稳";
}

/**
 * Simulates the real `stepSpring` integrator from 0 -> 1 so any chart
 * matches the animated element 100% faithfully.
 */
export function sampleImpulseCurve(
  cfg: SpringConfig,
  samples = 72,
  durationSec = 1.4,
): { x: number; y: number }[] {
  const dt = durationSec / Math.max(1, samples);
  let state = { x: 0, v: 0 };
  const pts: { x: number; y: number }[] = [{ x: 0, y: 0 }];
  for (let i = 1; i <= samples; i++) {
    const next = stepSpring(state, 1, cfg, dt);
    state = { x: next.x, v: next.v };
    pts.push({ x: i / samples, y: state.x });
  }
  return pts;
}

type VelocitySample = { t: number; x: number; y: number };

/**
 * Sliding 85ms pointer velocity tracker (returns px/s).
 */
export class VelocityTracker {
  private samples: VelocitySample[] = [];
  private readonly windowMs: number;

  constructor(windowMs = 85) {
    this.windowMs = windowMs;
  }

  reset() {
    this.samples = [];
  }

  add(x: number, y: number, t = performance.now()) {
    this.samples.push({ t, x, y });
    const cutoff = t - this.windowMs;
    while (this.samples.length > 2 && this.samples[0].t < cutoff) {
      this.samples.shift();
    }
  }

  velocity(): { vx: number; vy: number } {
    const n = this.samples.length;
    if (n < 2) return { vx: 0, vy: 0 };
    const first = this.samples[0];
    const last = this.samples[n - 1];
    const dt = last.t - first.t;
    if (dt < 4) return { vx: 0, vy: 0 };
    return {
      vx: ((last.x - first.x) / dt) * 1000,
      vy: ((last.y - first.y) / dt) * 1000,
    };
  }
}

/**
 * 2D gesture axis lock with configurable slop threshold.
 */
export function detectAxisLock(
  dx: number,
  dy: number,
  slop = 8,
): { axis: "x" | "y" | null; angleDeg: number } {
  const dist = Math.hypot(dx, dy);
  const angleDeg =
    dist < 0.5 ? 0 : Math.round((Math.atan2(Math.abs(dy), Math.abs(dx)) * 180) / Math.PI);
  if (dist < slop) return { axis: null, angleDeg };
  return { axis: Math.abs(dx) >= Math.abs(dy) ? "x" : "y", angleDeg };
}
