"use client";
import React, { useEffect, useState } from "react";

export function ChronographStopwatchDemo({
  lang = "zh",
  sceneId = "silver",
  duration = 340,
  recoil = 18,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  recoil?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const dark = sceneId === "black";
  const ms = reducedMotion
    ? 0
    : Math.max(90, Math.round(duration / speedScale));
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(12.4);

  const start = React.useRef(0);
  const origin = React.useRef(0);
  function toggle() {
    if (running)
      setElapsed(origin.current + (performance.now() - start.current) / 1000);
    else {
      start.current = performance.now();
      origin.current = elapsed;
    }
    setRunning((v) => !v);
  }
  useEffect(() => {
    if (!running) return;
    const handle = window.setInterval(
      () =>
        setElapsed(origin.current + (performance.now() - start.current) / 1000),
      100,
    );
    return () => window.clearInterval(handle);
  }, [running]);
  const deg = elapsed * 6;

  return (
    <div
      className="rm-chs"
      data-craft="chronograph-stopwatch"
      data-wave=""
      data-still={reducedMotion}
      data-dark={dark ? "true" : undefined}
      style={{ "--chs-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-chs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-chs[data-dark="true"],[data-theme="dark"] .rm-chs{background:#111112;color:#F4F4F5}
        .rm-chs *{box-sizing:border-box}
        .chs-dial{position:relative;width:40cqw;height:40cqw;border-radius:50%;background:#FFFFFF;border:1.2cqw solid #18181B;box-shadow:0 2cqw 4cqw rgba(0,0,0,.14);display:grid;place-items:center}
        .rm-chs[data-dark="true"] .chs-dial,[data-theme="dark"] .rm-chs .chs-dial{background:#1E1E20;border-color:#F4F4F5}
        .chs-read{position:absolute;bottom:10cqw;font-size:3.2cqw;font-weight:700;letter-spacing:-.02em}
        .chs-row{display:flex;gap:1.8cqw}
        .chs-btn{appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.76cqw;font-weight:620;padding:.95cqw 2.4cqw;border-radius:99px;cursor:pointer;transition:transform 140ms cubic-bezier(.3,${1 + recoil / 60},.55,1)}
        .rm-chs[data-dark="true"] .chs-btn,[data-theme="dark"] .rm-chs .chs-btn{background:#F4F4F5;color:#18181B}
        .chs-btn.rst{background:rgba(128,128,128,.18);color:inherit}
        .chs-btn:active{transform:scale(.94)}
        @media(prefers-reduced-motion:reduce){.rm-chs *{transition:none!important}}
      .chs-read{font-variant-numeric:tabular-nums}.chs-btn{min-width:15cqw}.chs-dial{box-shadow:var(--lift-shadow)}
.chs-btn{min-height:8.5cqw;border-radius:2.3cqw}.rm-chs .chs-btn.rst:enabled{background:var(--tone);color:var(--ink)}
`}</style>
      <div className="chs-dial">
        <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden>
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="50"
              y1="8"
              x2="50"
              y2={i % 3 === 0 ? "16" : "13"}
              stroke="currentColor"
              strokeWidth={i % 3 === 0 ? "2.4" : "1.2"}
              transform={`rotate(${i * 30} 50 50)`}
            />
          ))}
          <g
            style={{
              transformOrigin: "50px 50px",
              transform: `rotate(${deg}deg)`,
              transition: running
                ? "transform 100ms linear"
                : `transform var(--chs-ms) cubic-bezier(.3,${1 + recoil / 60},.55,1)`,
            }}
          >
            <line
              x1="50"
              y1="56"
              x2="50"
              y2="14"
              stroke="#E0311F"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="50" cy="50" r="3.4" fill="#E0311F" />
          </g>
        </svg>
        <div className="chs-read">{elapsed.toFixed(1)}s</div>
      </div>
      <div className="chs-row">
        <button
          type="button"
          className="chs-btn"
          onClick={toggle}
          aria-pressed={running}
        >
          {running ? (cn ? "暂停" : "Stop") : cn ? "计时" : "Start"}
        </button>
        <button
          type="button"
          className="chs-btn rst"
          disabled={!running && elapsed === 0}
          onClick={() => {
            setRunning(false);
            setElapsed(0);
          }}
        >
          {cn ? "飞返归零" : "Flyback"}
        </button>
      </div>
    </div>
  );
}
