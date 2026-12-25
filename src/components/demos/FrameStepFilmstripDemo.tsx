"use client";
import React, { useEffect, useRef, useState } from "react";

const TOTAL_FRAMES = 24;

/** 确定性含过冲弹簧曲线（0..1 -> 带 ~9% 过冲） */
function springEval(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return 1 - Math.exp(-6.2 * t) * Math.cos(10.8 * t);
}

function phaseLabel(frame: number, lang: "en" | "zh"): string {
  const t = frame / TOTAL_FRAMES;
  if (t < 0.22) return lang === "zh" ? "起步加速" : "Launch";
  if (t < 0.45) return lang === "zh" ? "过冲峰值" : "Overshoot";
  if (t < 0.72) return lang === "zh" ? "阻尼回落" : "Damping";
  return lang === "zh" ? "落位稳定" : "Settled";
}

export function FrameStepFilmstripDemo({
  sceneId = "dark",
  lang = "zh",
  duration = 360,
  fps = 24,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  fps?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [frame, setFrame] = useState(8); // 默认停在过冲最精彩的 F08，零后台空转
  const [playing, setPlaying] = useState(false);
  const [saved, setSaved] = useState<number[]>([8]);
  const [activeVis, setActiveVis] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const safeFps = Math.max(12, Math.min(60, fps));
  const t = frame / TOTAL_FRAMES;
  const pos = springEval(t);
  const timeSec = (frame / safeFps).toFixed(3);

  useEffect(() => {
    const el = rootRef.current;
    let inView = true;
    const sync = () => setActiveVis(inView && !document.hidden);
    let obs: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== "undefined") {
      obs = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          sync();
        },
        { threshold: 0.01 },
      );
      obs.observe(el);
    }
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      obs?.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  useEffect(() => {
    if (!playing || reducedMotion || !activeVis) return;
    let raf = 0;
    let last = performance.now();
    const interval = 1000 / (safeFps * speedScale);
    let acc = 0;
    const tick = (now: number) => {
      acc += now - last;
      last = now;
      if (acc >= interval) {
        const steps = Math.floor(acc / interval);
        acc -= steps * interval;
        setFrame((f) => (f + steps) % (TOTAL_FRAMES + 1));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, reducedMotion, activeVis, safeFps, speedScale]);

  function stepBy(delta: number) {
    setPlaying(false);
    setFrame((f) => Math.max(0, Math.min(TOTAL_FRAMES, f + delta)));
  }

  function toggleSave() {
    setSaved((prev) => {
      if (prev.includes(frame)) return prev.filter((x) => x !== frame);
      return [...prev, frame].slice(-4);
    });
  }

  function scrubStrip(e: React.PointerEvent<HTMLDivElement>) {
    const el = stripRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    setPlaying(false);
    setFrame(Math.round(ratio * TOTAL_FRAMES));
  }

  const curvePts = Array.from({ length: TOTAL_FRAMES + 1 }, (_, i) => {
    const x = 16 + (i / TOTAL_FRAMES) * 288;
    const y = 104 - springEval(i / TOTAL_FRAMES) * 62;
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");

  const dotX = 16 + t * 288;
  const dotY = 104 - pos * 62;

  return (
    <div
      ref={rootRef}
      className="rm-fsf"
      data-craft="frame-step-filmstrip"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--settle": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-fsf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F0;color:#18181B;display:flex;flex-direction:column;justify-content:space-between;padding:4cqw;gap:2.2cqw;overflow:hidden;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif}
        :is([data-theme='dark'] .rm-fsf,.rm-fsf[data-dark='true']){background:#0E0F12;color:#F4F4F5}
        .fsf-head{display:flex;align-items:center;justify-content:space-between;gap:2cqw;font:600 1.7cqw/1 ui-monospace,SFMono-Regular,monospace;font-variant-numeric:tabular-nums}
        .fsf-head b{color:#E0311F}
        .fsf-stage{position:relative;flex:1;min-height:0;border-radius:1.8cqw;border:1px solid rgba(24,24,27,.12);background:#FFFFFF;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;padding:2.2cqw}
        :is([data-theme='dark'] .rm-fsf,.rm-fsf[data-dark='true']) .fsf-stage{border-color:rgba(255,255,255,.14);background:#15171C}
        .fsf-phase{display:flex;justify-content:space-between;font:600 1.5cqw/1 ui-monospace,SFMono-Regular,monospace;opacity:.68}
        .fsf-track{position:relative;height:4.4cqw;margin:0 2cqw;border-radius:99px;background:rgba(24,24,27,.07)}
        :is([data-theme='dark'] .rm-fsf,.rm-fsf[data-dark='true']) .fsf-track{background:rgba(255,255,255,.09)}
        .fsf-puck{position:absolute;top:50%;width:4.4cqw;height:4.4cqw;border-radius:50%;background:#E0311F;transform:translate(-50%,-50%);box-shadow:0 4px 14px rgba(224,49,31,.42)}
        .fsf-ctrl{display:flex;align-items:center;justify-content:space-between;gap:1.2cqw}
        .fsf-btns{display:flex;gap:.9cqw}
        .fsf-btns button,.fsf-save{appearance:none;border:1px solid rgba(24,24,27,.18);background:rgba(255,255,255,.78);color:inherit;font-size:1.65cqw;font-weight:600;padding:.65cqw 1.5cqw;border-radius:99px;cursor:pointer;white-space:nowrap;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-fsf,.rm-fsf[data-dark='true']) .fsf-btns button,:is([data-theme='dark'] .rm-fsf,.rm-fsf[data-dark='true']) .fsf-save{border-color:rgba(255,255,255,.2);background:rgba(255,255,255,.07)}
        .fsf-btns button[aria-pressed='true'],.fsf-save[aria-pressed='true']{background:#E0311F;color:#fff;border-color:#E0311F}
        .fsf-saved{display:flex;gap:.7cqw;overflow-x:auto;scrollbar-width:none}
        .fsf-saved button{appearance:none;border:0;background:rgba(224,49,31,.14);color:#E0311F;font:700 1.4cqw/1 ui-monospace,SFMono-Regular,monospace;padding:.5cqw 1cqw;border-radius:6px;cursor:pointer;font-variant-numeric:tabular-nums;white-space:nowrap}
        .fsf-strip{display:grid;grid-template-columns:repeat(12,1fr);gap:.6cqw;height:5.6cqw;cursor:ew-resize;touch-action:none}
        .fsf-cell{position:relative;border-radius:.7cqw;background:rgba(24,24,27,.08);overflow:hidden;border:1px solid transparent;display:grid;place-items:end center;padding-bottom:.6cqw}
        :is([data-theme='dark'] .rm-fsf,.rm-fsf[data-dark='true']) .fsf-cell{background:rgba(255,255,255,.09)}
        .fsf-cell.is-now{border-color:#E0311F;background:rgba(224,49,31,.14)}
        .fsf-cell.is-saved::before{content:"";position:absolute;top:.45cqw;right:.45cqw;width:.85cqw;height:.85cqw;border-radius:50%;background:#E0311F}
        .fsf-cell i{display:block;width:68%;border-radius:2px;background:currentColor;opacity:.52}
        .fsf-cell.is-now i{background:#E0311F;opacity:1}
      `}</style>

      <div className="fsf-head">
        <span>
          F<b>{String(frame).padStart(2, "0")}</b> / {TOTAL_FRAMES} · {timeSec}s
        </span>
        <span>
          {safeFps} fps · {phaseLabel(frame, lang)}
        </span>
      </div>

      <div className="fsf-stage">
        <div className="fsf-phase">
          <span>y = 1 − e⁻⁶·²ᵗ cos(10.8t)</span>
          <span>{(pos * 100).toFixed(0)}%</span>
        </div>
        <svg viewBox="0 0 320 120" width="100%" height="60%" preserveAspectRatio="none" aria-hidden="true">
          {/* 1.0 目标基准线 */}
          <line x1="16" y1="42" x2="304" y2="42" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 3" />
          {/* 弹簧曲线 */}
          <path d={curvePts} fill="none" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.6" />
          {/* 当前帧游标 */}
          <line x1={dotX} y1="16" x2={dotX} y2="110" stroke="#E0311F" strokeWidth="1.4" />
          <circle cx={dotX} cy={dotY} r="4.5" fill="#E0311F" />
        </svg>
        <div className="fsf-track">
          <span
            className="fsf-puck"
            style={{ left: `${10 + pos * 76}%` }}
          />
        </div>
      </div>

      <div className="fsf-ctrl">
        <div className="fsf-btns">
          <button
            type="button"
            aria-pressed={playing}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? (lang === "zh" ? "暂停" : "Pause") : lang === "zh" ? "播放" : "Play"}
          </button>
          <button type="button" onClick={() => stepBy(-1)} aria-label={lang === "zh" ? "上一帧" : "Prev frame"}>
            ←
          </button>
          <button type="button" onClick={() => stepBy(1)} aria-label={lang === "zh" ? "下一帧" : "Next frame"}>
            →
          </button>
          <button
            type="button"
            className="fsf-save"
            aria-pressed={saved.includes(frame)}
            onClick={toggleSave}
          >
            {saved.includes(frame)
              ? lang === "zh"
                ? "★ 已收藏"
                : "★ Saved"
              : lang === "zh"
                ? "☆ 收藏帧"
                : "☆ Save"}
          </button>
        </div>
        <div className="fsf-saved">
          {saved.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => {
                setPlaying(false);
                setFrame(f);
              }}
            >
              {(f / safeFps).toFixed(3)}s
            </button>
          ))}
        </div>
      </div>

      <div
        ref={stripRef}
        className="fsf-strip"
        aria-label={lang === "zh" ? "采样胶片带" : "Sample filmstrip"}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          scrubStrip(e);
        }}
        onPointerMove={(e) => {
          if (e.buttons !== 1) return;
          scrubStrip(e);
        }}
      >
        {Array.from({ length: 12 }, (_, i) => {
          const f = i * 2;
          const isNow = Math.abs(frame - f) <= 1;
          const isSaved = saved.some((s) => Math.abs(s - f) <= 1);
          const h = Math.max(12, Math.min(82, springEval(f / TOTAL_FRAMES) * 68));
          return (
            <div
              key={i}
              className={
                "fsf-cell" + (isNow ? " is-now" : "") + (isSaved ? " is-saved" : "")
              }
            >
              <i style={{ height: `${h}%` }} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
