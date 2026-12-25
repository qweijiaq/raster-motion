"use client";
import React, { useState } from "react";

const MODES = [
  { id: "idle", zh: "静默", en: "Idle", w: 22, h: 7.4, r: 99 },
  { id: "timer", zh: "计时", en: "Timer", w: 46, h: 10.5, r: 99 },
  { id: "music", zh: "音乐", en: "Music", w: 58, h: 16, r: 4.8 },
];

export function DynamicIslandMorphDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 460,
  overshoot = 22,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  overshoot?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.max(100, Math.round(duration / speedScale));
  const [idx, setIdx] = useState(1);
  const m = MODES[idx];
  void sceneId;
  const [seconds, tick] = useState(258);
  React.useEffect(() => {
    if (m.id !== "timer" || !seconds) return;
    const id = window.setTimeout(() => tick((s) => s - 1), 1000);
    return () => window.clearTimeout(id);
  }, [m.id, seconds]);

  return (
    <div
      className="rm-dim"
      data-craft="dynamic-island-morph"
      data-wave=""
      data-still={reducedMotion}
      style={{ "--dim-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-dim{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:8cqw 5cqw 7cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Night Tram Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-dim{background:#111112;color:#F4F4F5}
        .rm-dim *{box-sizing:border-box}
        .dim-capsule{background:#09090B;color:#FFFFFF;display:flex;align-items:center;justify-content:space-between;padding:0 3.2cqw;box-shadow:0 2cqw 4.2cqw rgba(0,0,0,.28);overflow:hidden;transition:width var(--dim-ms) var(--spring),height var(--dim-ms) var(--spring),border-radius var(--dim-ms) ease}
        .dim-dot{width:2.6cqw;height:2.6cqw;border-radius:50%;background:#E0311F}
        .dim-row{display:flex;gap:1.4cqw}
        .dim-btn{min-height:8cqw;appearance:none;border:0;background:#FFFFFF;color:#18181B;font:inherit;font-size:2.7cqw;font-weight:620;padding:.85cqw 2.2cqw;border-radius:2.35cqw;cursor:pointer}
        [data-theme="dark"] .dim-btn{background:#27272A;color:#F4F4F5}
        .dim-btn.is-on{background:#18181B;color:#FFFFFF;border-color:#18181B}
        [data-theme="dark"] .dim-btn.is-on{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-dim *{transition:none!important}}
      .rm-dim .dim-btn{border:0}.rm-dim .dim-btn.is-on{background:var(--ink);color:var(--paper)}
.rm-dim{justify-content:center;gap:0}.dim-capsule{position:absolute;top:23%;white-space:nowrap;box-shadow:var(--lift-shadow)}.dim-row{position:absolute;bottom:20%}.dim-capsule>*{flex-shrink:0;animation:wave-step .3s var(--settle) both}.dim-capsule[data-mode=timer]{width:34cqw!important}.dim-dot{background:#ff765f}
`}</style>
      <div
        className="dim-capsule"
        data-mode={m.id}
        style={{
          transitionTimingFunction: `cubic-bezier(.24,.85,.26,${1 + overshoot / 200})`,
          width: `${m.w}cqw`,
          height: `${m.h}cqw`,
          borderRadius: m.r === 99 ? "99px" : `${m.r}cqw`,
        }}
      >
        {m.id === "idle" && (
          <span
            style={{
              margin: "0 auto",
              width: "2.4cqw",
              height: "2.4cqw",
              borderRadius: "50%",
              background: "#27272A",
            }}
          />
        )}
        {m.id === "timer" && (
          <>
            <span className="dim-dot" />
            <span
              style={{ fontSize: "2.96cqw", fontWeight: 700, color: "#ff775e" }}
            >
              {String(Math.floor(seconds / 60)).padStart(2, "0")}:
              {String(seconds % 60).padStart(2, "0")}
            </span>
          </>
        )}
        {m.id === "music" && (
          <>
            <div
              style={{ display: "flex", alignItems: "center", gap: "2.4cqw" }}
            >
              <span
                style={{
                  width: "8cqw",
                  height: "8cqw",
                  borderRadius: "1.6cqw",
                  background: "#E0311F",
                  display: "block",
                }}
              />
              <div>
                <div style={{ fontSize: "3.02cqw", fontWeight: 700 }}>
                  Night Tram
                </div>
                <div style={{ fontSize: "2.64cqw", color: "#A1A1AA" }}>
                  Zurich · Live
                </div>
              </div>
            </div>
            <span style={{ fontSize: "3.08cqw" }}>▂▅▃▆</span>
          </>
        )}
      </div>
      <div className="dim-row">
        {MODES.map((mode, i) => (
          <button
            key={mode.id}
            type="button"
            className={`dim-btn ${idx === i ? "is-on" : ""}`}
            aria-pressed={idx === i}
            onClick={() => {
              if (mode.id === "timer" && !seconds) tick(258);
              setIdx(i);
            }}
          >
            {cn ? mode.zh : mode.en}
          </button>
        ))}
      </div>
    </div>
  );
}
