"use client";
import React, { useEffect, useRef, useState } from "react";

const BPMS = [
  { bpm: 60, name: "Largo", y: 24 },
  { bpm: 92, name: "Andante", y: 44 },
  { bpm: 128, name: "Allegro", y: 66 },
] as const;

export function MetronomeArmTickDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 500,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [bpmIdx, setBpmIdx] = useState(1);
  const [running, setRunning] = useState(false);
  const [side, setSide] = useState<1 | -1>(1);
  const [inView, setInView] = useState(true);
  const cur = BPMS[bpmIdx];
  const intervalMs = Math.max(240, Math.round((60000 / cur.bpm) / Math.max(0.25, speedScale)));

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? true),
      { threshold: 0.05 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!running || reducedMotion || !inView) return;
    const id = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setSide((s) => (s === 1 ? -1 : 1));
      }
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [running, reducedMotion, inView, intervalMs]);

  const deg = reducedMotion ? 0 : running ? side * 24 : 0;

  return (
    <div
      ref={rootRef}
      className="rm-mat"
      data-craft="metronome-arm-tick"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--beat": `${intervalMs}ms`, "--dur": `${duration}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-mat{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-mat,.rm-mat[data-dark='true']){background:#111113;color:#F4F4F5}
        .mat-top{width:64cqw;display:flex;justify-content:space-between;align-items:center;font:650 1.6cqw ui-monospace,monospace;letter-spacing:.08em}
        .mat-lamp{display:inline-flex;align-items:center;gap:1cqw;color:#71717A}
        .mat-lamp i{width:1.4cqw;height:1.4cqw;border-radius:50%;background:#A1A1AA;transition:background 140ms ease,box-shadow 140ms ease}
        .mat-lamp.is-on i{background:#E0311F;box-shadow:0 0 12px rgba(224,49,31,.75)}
        .mat-body{position:relative;width:30cqw;height:38cqw;display:flex;flex-direction:column;align-items:center;justify-content:flex-end}
        .mat-case{position:relative;width:100%;height:100%;background:linear-gradient(180deg,#27272a 0%,#18181b 100%);clip-path:polygon(24% 0,76% 0,100% 100%,0 100%);border-radius:2cqw 2cqw 1.4cqw 1.4cqw;box-shadow:0 22px 36px -20px rgba(0,0,0,.55);display:flex;justify-content:center}
        .mat-scale{position:absolute;top:14%;bottom:18%;width:5cqw;border-left:1px solid rgba(255,255,255,.16);border-right:1px solid rgba(255,255,255,.16);background:repeating-linear-gradient(180deg,rgba(255,255,255,.22) 0 1px,transparent 1px 12%)}
        .mat-rod{position:absolute;bottom:5.5cqw;left:50%;width:.9cqw;height:30cqw;margin-left:-.45cqw;border-radius:99px;background:linear-gradient(90deg,#a1a1aa,#f4f4f5 50%,#71717a);transform-origin:50% 100%;transition:transform var(--beat) cubic-bezier(.45,0,.55,1);box-shadow:0 4px 10px rgba(0,0,0,.4)}
        .mat-weight{position:absolute;left:50%;transform:translateX(-50%);width:4.8cqw;height:3.6cqw;border-radius:.7cqw;background:linear-gradient(180deg,#f59e0b 0%,#b45309 100%);box-shadow:0 3px 8px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.5);transition:bottom 280ms cubic-bezier(.22,1,.36,1)}
        .mat-pivot{position:absolute;bottom:3.8cqw;left:50%;transform:translateX(-50%);width:3.4cqw;height:3.4cqw;border-radius:50%;background:#E0311F;box-shadow:0 2px 8px rgba(224,49,31,.6)}
        .mat-ctrl{display:flex;align-items:center;gap:1.8cqw;flex-wrap:wrap;justify-content:center}
        .mat-bpm{display:flex;gap:1.1cqw}
        .mat-bpm button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:.8cqw 1.9cqw;border-radius:99px;font:600 1.65cqw ui-monospace,monospace;cursor:pointer;transition:all 180ms ease}
        :is([data-theme='dark'] .rm-mat,.rm-mat[data-dark='true']) .mat-bpm button{background:#1A1A1E;color:#F4F4F5;border-color:rgba(255,255,255,.15)}
        .mat-bpm button[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}
        :is([data-theme='dark'] .rm-mat,.rm-mat[data-dark='true']) .mat-bpm button[aria-pressed='true']{background:#F4F4F5;color:#111113}
        .mat-play{appearance:none;border:0;background:#E0311F;color:#fff;padding:.9cqw 2.6cqw;border-radius:99px;font-size:1.8cqw;font-weight:620;cursor:pointer;transition:transform 160ms ease}
        .mat-play:active{transform:scale(.95)}
      `}</style>

      <div className="mat-top">
        <span>{cur.bpm} BPM · {cur.name.toUpperCase()}</span>
        <span className={"mat-lamp" + (running && side === 1 ? " is-on" : "")}>
          <i /> {running ? (lang === "zh" ? "打拍中" : "TICKING") : lang === "zh" ? "静止" : "IDLE"}
        </span>
      </div>

      <div className="mat-body">
        <div className="mat-case">
          <div className="mat-scale" aria-hidden />
        </div>
        <div className="mat-rod" style={{ transform: `rotate(${deg}deg)` }}>
          <i className="mat-weight" style={{ bottom: `${cur.y}%` }} />
        </div>
        <i className="mat-pivot" aria-hidden />
      </div>

      <div className="mat-ctrl">
        <div className="mat-bpm">
          {BPMS.map((b, i) => (
            <button
              key={b.bpm}
              type="button"
              aria-pressed={i === bpmIdx}
              onClick={() => setBpmIdx(i)}
            >
              {b.bpm}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="mat-play"
          onClick={() => {
            if (!running) setSide(1);
            setRunning((v) => !v);
          }}
        >
          {running ? (lang === "zh" ? "暂停" : "Pause") : lang === "zh" ? "启动节拍" : "Start"}
        </button>
      </div>
    </div>
  );
}
