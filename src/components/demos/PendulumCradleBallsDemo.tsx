"use client";
import React, { useState } from "react";
export function PendulumCradleBallsDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 360,
  angle = 28,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  angle?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [sides, set] = useState([angle, 0]);
  const [run, play] = useState(0);
  React.useEffect(() => {
    if (!run) return;
    if (reducedMotion) {
      set(run % 2 ? [0, -angle] : [angle, 0]);
      return;
    }
    const start = performance.now(),
      period = Math.max(240, ms);
    // A half swing ends at contact. Energy passes to the opposite end there.
    let id: number;
    function tick(now: number) {
      const t = (now - start) / period;
      if (t >= 6.5) {
        set([0, 0]);
        return;
      }
      const n = Math.floor(t + 0.5);
      const degrees =
        Math.max(0, Math.cos((t - n) * Math.PI)) * angle * Math.pow(0.78, n);
      set(n % 2 ? [0, -degrees] : [degrees, 0]);
      id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [run, reducedMotion, angle, ms]);
  return (
    <div
      data-craft="pendulum-cradle-balls"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.impactset{width:60cqw;height:37cqw;display:flex;justify-content:center;position:relative}.impactset:before{content:"";position:absolute;height:1.3cqw;left:0;right:0;background:var(--ink);border-radius:2cqw}.impactset span{position:relative;display:flex;justify-content:center;width:10cqw;height:31cqw;transform-origin:50% 0}.impactset span:before{content:"";background:var(--sub);width:.46cqw;height:28cqw}.impactset i{position:absolute;bottom:0;width:10cqw;height:10cqw;border-radius:50%;background:radial-gradient(circle at 32% 28%,#65656c,#222225 58%,#111114);box-shadow:inset 0 -.7cqw 1cqw #fff1}.impactset span:first-child i,.impactset span:last-child i{background:radial-gradient(circle at 32% 28%,#ff785e,#d63620 58%,#b02b1c)}`}</style>

      <button
        type="button"
        className="impactset"
        aria-label={cn ? "释放摆球" : "Release pendulum"}
        onClick={() => play((n) => n + 1)}
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            style={{
              transform: `rotate(${i === 0 ? sides[0] : i === 4 ? sides[1] : 0}deg)`,
            }}
          >
            <i />
          </span>
        ))}
      </button>
      <button
        type="button"
        className="wave-key primary"
        onClick={() => play((n) => n + 1)}
      >
        {run
          ? cn
            ? "再释放一次"
            : "Release again"
          : cn
            ? "松开摆球"
            : "Release"}
      </button>
    </div>
  );
}
