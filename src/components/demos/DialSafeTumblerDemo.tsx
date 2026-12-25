"use client";
import React, { useState } from "react";

const TARGET = [3, 7, 2];

export function DialSafeTumblerDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 320,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [dial, setDial] = useState(0);
  const [stage, setStage] = useState(0);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const unlocked = stage >= TARGET.length;

  function step(delta: number) {
    setDial((d) => (d + delta + 10) % 10);
  }

  function engage() {
    if (unlocked) {
      setStage(0);
      setDial(0);
      return;
    }
    if (dial === TARGET[stage]) {
      setStage((s) => s + 1);
    } else {
      setStage(0);
    }
  }

  return (
    <div
      className="rm-dst"
      data-craft="dial-safe-tumbler"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-dst{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-dst,.rm-dst[data-dark='true']){background:#111113;color:#F4F4F5}
        .dst-slots{display:flex;gap:1.8cqw;align-items:center}
        .dst-slot{width:9cqw;height:5.2cqw;border-radius:1cqw;background:#fff;border:1px solid rgba(24,24,27,.14);display:grid;place-items:center;font:700 2cqw ui-monospace,monospace;color:#71717A;transition:all var(--ms) ease}
        :is([data-theme='dark'] .rm-dst,.rm-dst[data-dark='true']) .dst-slot{background:#1A1A1E;border-color:rgba(255,255,255,.14)}
        .dst-slot.is-ok{background:#15803D;border-color:#15803D;color:#fff}
        .dst-slot.is-now{border-color:#E0311F;color:#E0311F}
        .dst-ring{position:relative;width:28cqw;height:28cqw;border-radius:50%;background:linear-gradient(145deg,#27272a,#111113);box-shadow:0 20px 38px -16px rgba(0,0,0,.55),inset 0 2px 3px rgba(255,255,255,.18);display:grid;place-items:center}
        .dst-pointer{position:absolute;top:-1.4cqw;left:50%;transform:translateX(-50%);width:0;height:0;border-left:1.3cqw solid transparent;border-right:1.3cqw solid transparent;border-top:2cqw solid #E0311F;z-index:3}
        .dst-wheel{position:absolute;inset:1.8cqw;border-radius:50%;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}
        .dst-num{position:absolute;left:50%;top:50%;font:650 1.8cqw ui-monospace,monospace;color:rgba(244,244,245,.72)}
        .dst-core{position:relative;z-index:2;width:13cqw;height:13cqw;border-radius:50%;background:#18181b;border:1px solid rgba(255,255,255,.18);display:grid;place-items:center;font:700 4.2cqw ui-monospace,monospace;color:#F4F4F5}
        .dst-acts{display:flex;gap:1.4cqw;align-items:center}
        .dst-acts button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:.9cqw 2.2cqw;border-radius:99px;font-size:1.8cqw;font-weight:620;cursor:pointer;transition:all 160ms ease}
        :is([data-theme='dark'] .rm-dst,.rm-dst[data-dark='true']) .dst-acts button{background:#1A1A1E;color:#F4F4F5;border-color:rgba(255,255,255,.15)}
        .dst-acts button.is-hot{background:#E0311F;border-color:#E0311F;color:#fff}
        .dst-acts button.is-ok{background:#15803D;border-color:#15803D;color:#fff}
        .dst-hint{font:600 1.55cqw ui-monospace,monospace;color:#71717A}
      `}</style>

      <div className="dst-slots">
        {TARGET.map((t, i) => (
          <div
            key={i}
            className={"dst-slot" + (i < stage ? " is-ok" : i === stage ? " is-now" : "")}
          >
            {i < stage ? t : i === stage ? dial : "•"}
          </div>
        ))}
      </div>

      <div className="dst-ring">
        <i className="dst-pointer" aria-hidden />
        <div
          className="dst-wheel"
          style={{ transform: `rotate(${-dial * 36}deg)` }}
        >
          {Array.from({ length: 10 }, (_, n) => (
            <span
              key={n}
              className="dst-num"
              style={{
                transform: `translate(-50%,-50%) rotate(${n * 36}deg) translateY(-10.4cqw)`,
                color: n === dial ? "#E0311F" : undefined,
              }}
            >
              {n}
            </span>
          ))}
        </div>
        <div className="dst-core" style={{ color: unlocked ? "#4ADE80" : "#F4F4F5" }}>
          {unlocked ? "✓" : dial}
        </div>
      </div>

      <div className="dst-acts">
        <button type="button" onClick={() => step(-1)}>←</button>
        <button
          type="button"
          className={unlocked ? "is-ok" : "is-hot"}
          onClick={engage}
        >
          {unlocked
            ? lang === "zh"
              ? "已解锁 · 重锁"
              : "Relock"
            : lang === "zh"
              ? "咬合槽位"
              : "Engage"}
        </button>
        <button type="button" onClick={() => step(1)}>→</button>
      </div>
      <span className="dst-hint">
        {lang === "zh" ? `提示密码：${TARGET.join(" - ")}` : `Code: ${TARGET.join(" - ")}`}
      </span>
    </div>
  );
}
