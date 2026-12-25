export type SubmitPhase = "idle" | "loading" | "success" | "error";

export type SubmitEvent = "submit" | "ok" | "fail" | "reset";

export function nextSubmitPhase(phase: SubmitPhase, event: SubmitEvent): SubmitPhase {
  if (event === "reset") return "idle";
  if (phase === "idle" || phase === "error") {
    return event === "submit" ? "loading" : phase;
  }
  if (phase === "loading") {
    if (event === "ok") return "success";
    if (event === "fail") return "error";
  }
  return phase;
}

export const SUBMIT_STATES: readonly {
  id: SubmitPhase;
  label: string;
  copy: string;
  x: number;
  y: number;
}[] = [
  { id: "idle", label: "空闲", copy: "提交保存", x: 52, y: 74 },
  { id: "loading", label: "提交中", copy: "保存中…", x: 162, y: 74 },
  { id: "success", label: "已成功", copy: "已保存 ✓", x: 278, y: 38 },
  { id: "error", label: "可重试", copy: "重试 ×", x: 278, y: 112 },
] as const;

export const HOLD_DURATION_MS = 900;

export function stepHoldProgress(
  progress: number,
  holding: boolean,
  dtSec: number,
): number {
  const clampedDt = Math.max(0, Math.min(0.05, dtSec));
  if (holding) {
    return Math.min(1, progress + (clampedDt * 1000) / HOLD_DURATION_MS);
  }
  return Math.max(0, progress - clampedDt * 2.4);
}

/**
 * Keeps subtle opacity/color feedback while dropping large spatial motion
 * when reduced motion is active.
 */
export function resolveAccessibleDuration(
  normalMs: number,
  reducedMotion: boolean,
): number {
  return reducedMotion ? Math.min(120, normalMs) : normalMs;
}
