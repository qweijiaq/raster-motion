export type ClockMode = "sbb" | "sweep" | "quartz";

/**
 * Authentic SBB Mondaine station clock angle.
 * Sweeps 0 -> 360 deg in `60 - dwellSec` seconds, then pauses cleanly at 12 o'clock.
 */
export function sbbSecondAngle(elapsedSec: number, dwellSec = 1.5): number {
  const sec = ((elapsedSec % 60) + 60) % 60;
  const runSec = Math.max(10, 60 - dwellSec);
  if (sec >= runSec) return 360;
  return (sec / runSec) * 360;
}

export function secondHandAngle(elapsedSec: number, mode: ClockMode): number {
  const sec = ((elapsedSec % 60) + 60) % 60;
  if (mode === "sbb") return sbbSecondAngle(sec, 1.5);
  if (mode === "quartz") return Math.floor(sec) * 6;
  return (sec / 60) * 360;
}

export type StaggerCurve = "linear" | "ease-out" | "center";

export function computeStaggerDelays(
  count: number,
  stepMs: number,
  curve: StaggerCurve,
  maxTotalMs = 360,
): number[] {
  if (count <= 1) return [0];
  const mid = (count - 1) / 2;
  const raw = Array.from({ length: count }, (_, i) => {
    if (curve === "center") {
      return Math.abs(i - mid) * stepMs;
    }
    const t = i / (count - 1);
    if (curve === "ease-out") {
      return (1 - Math.pow(1 - t, 2)) * stepMs * (count - 1);
    }
    return i * stepMs;
  });
  const maxRaw = Math.max(...raw, 1);
  const scale = maxRaw > maxTotalMs ? maxTotalMs / maxRaw : 1;
  return raw.map((d) => Math.round(d * scale));
}

export type DurationBand = {
  id: string;
  name: string;
  ms: number;
  use: string;
};

export const DURATION_BANDS: readonly DurationBand[] = [
  { id: "micro", name: "微反馈", ms: 120, use: "按压、焦点环、勾选" },
  { id: "ui", name: "常规切换", ms: 240, use: "标签滑移、气泡、悬停" },
  { id: "panel", name: "展开转场", ms: 360, use: "抽屉、弹窗、卡片展开" },
  { id: "story", name: "宏观叙事", ms: 540, use: "封面揭示、页面切换" },
] as const;

export function formatRelativeTime(secondsAgo: number): string {
  if (secondsAgo < 60) return "刚刚";
  if (secondsAgo < 3600) return `${Math.floor(secondsAgo / 60)} 分钟前`;
  if (secondsAgo < 86400) return `${Math.floor(secondsAgo / 3600)} 小时前`;
  return `${Math.floor(secondsAgo / 86400)} 天前`;
}
