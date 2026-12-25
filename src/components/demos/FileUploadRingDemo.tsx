"use client";
import React, { useState } from "react";
export function FileUploadRingDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [pct, set] = useState(0),
    [running, run] = useState(false);
  React.useEffect(() => {
    if (!running) return;
    const start = performance.now(),
      base = pct;
    const id = window.setInterval(
      () => {
        const n = Math.min(
          100,
          base + Math.floor(((performance.now() - start) * speed) / 3600),
        );
        set(n);
        if (n === 100) run(false);
      },
      reducedMotion ? 200 : 50,
    );
    return () => clearInterval(id);
  }, [running, speed, reducedMotion]);
  function toggle() {
    if (pct === 100) set(0);
    run(!running);
  }
  return (
    <div
      data-craft="file-upload-ring"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.progressdemo{position:relative;width:40cqw}.progressdemo b{position:absolute;inset:0;display:grid;place-items:center;font-size:7cqw;letter-spacing:-.05em}`}</style>

      <div
        className="progressdemo"
        role="progressbar"
        aria-label={cn ? "上传演示" : "Upload demo"}
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <svg viewBox="0 0 100 100" width="100%">
          <circle
            cx="50"
            cy="50"
            r="43"
            strokeWidth="7"
            stroke="var(--surface)"
            fill="none"
          />
          <circle
            pathLength="100"
            cx="50"
            cy="50"
            r="43"
            strokeWidth="7"
            stroke="var(--accent)"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="100"
            strokeDashoffset={100 - pct}
            transform="rotate(-90 50 50)"
            style={{
              transition: running ? "stroke-dashoffset 60ms linear" : "none",
            }}
          />
        </svg>
        <b>{pct}%</b>
      </div>
      <div className="wave-row">
        <button
          type="button"
          className="wave-key primary"
          onClick={toggle}
          aria-pressed={running}
        >
          {running
            ? cn
              ? "暂停"
              : "Pause"
            : pct === 100
              ? cn
                ? "重新演示"
                : "Replay"
              : pct
                ? cn
                  ? "继续"
                  : "Resume"
                : cn
                  ? "模拟上传"
                  : "Upload demo"}
        </button>
        <button
          type="button"
          className="wave-key"
          disabled={!running && !pct}
          onClick={() => {
            run(false);
            set(0);
          }}
        >
          {cn ? "取消" : "Cancel"}
        </button>
      </div>
    </div>
  );
}
