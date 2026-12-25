"use client";
import React, { useRef, useState } from "react";

const INKS = [
  { id: "red", zh: "瑞士红", en: "Swiss Red", hex: "#E0311F" },
  { id: "blue", zh: "普鲁士蓝", en: "Prussian", hex: "#1D4ED8" },
  { id: "ink", zh: "炭黑墨", en: "Carbon", hex: "#18181B" },
] as const;

export function InkRollerCoatDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 520,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  sweep?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [pct, setPct] = useState(100);
  const [inkIdx, setInkIdx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const plateRef = useRef<HTMLDivElement>(null);
  const ms = reducedMotion ? 0 : Math.max(150, Math.round(duration / speedScale));
  const ink = INKS[inkIdx];

  function updateFromPointer(e: React.PointerEvent<HTMLDivElement>) {
    const el = plateRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    setPct(Math.round(ratio * 100));
  }

  return (
    <div
      className="rm-irc"
      data-craft="ink-roller-coat"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms", "--ink-c": ink.hex } as React.CSSProperties}
    >
      <style>{`
        .rm-irc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-irc,.rm-irc[data-dark='true']){background:#111113;color:#F4F4F5}
        .irc-top{width:66cqw;display:flex;justify-content:space-between;align-items:center;font:600 1.55cqw ui-monospace,monospace;letter-spacing:.08em;color:#71717A}
        .irc-top strong{color:var(--ink-c)}
        .irc-plate{position:relative;width:66cqw;height:25cqw;border-radius:1.8cqw;background:#fff;color:#18181B;display:grid;place-items:center;overflow:visible;cursor:ew-resize;touch-action:none;box-shadow:0 16px 32px -18px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08)}
        :is([data-theme='dark'] .rm-irc,.rm-irc[data-dark='true']) .irc-plate{background:#1A1A1E;color:#F4F4F5;box-shadow:0 18px 36px -18px rgba(0,0,0,.65),inset 0 0 0 1px rgba(255,255,255,.1)}
        .irc-base,.irc-over{position:absolute;inset:0;border-radius:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.4cqw;pointer-events:none}
        .irc-base b,.irc-over b{font-size:6.8cqw;font-weight:800;letter-spacing:.04em;line-height:1}
        .irc-base small,.irc-over small{font:600 1.45cqw ui-monospace,monospace;letter-spacing:.18em;opacity:.55}
        .irc-base{opacity:.22}
        .irc-over{background:var(--ink-c);color:#fff;transition:clip-path var(--ms) cubic-bezier(.22,1,.36,1)}
        .irc-over.is-drag{transition:none}
        .irc-roller{position:absolute;top:-2.8cqw;bottom:-2.8cqw;width:3.2cqw;transform:translateX(-50%);pointer-events:none;display:flex;flex-direction:column;align-items:center;transition:left var(--ms) cubic-bezier(.22,1,.36,1)}
        .irc-roller.is-drag{transition:none}
        .irc-roller i{width:100%;flex:1;border-radius:1.4cqw;background:linear-gradient(90deg,#18181B,#52525B 38%,#18181B 100%);box-shadow:0 8px 18px -4px rgba(0,0,0,.5),inset 0 0 0 1px rgba(255,255,255,.18)}
        .irc-roller b{width:1.1cqw;height:3.2cqw;background:#71717A;border-radius:0 0 99px 99px;margin-top:-.4cqw}
        .irc-controls{width:66cqw;display:flex;justify-content:space-between;align-items:center;gap:2cqw}
        .irc-inks{display:flex;gap:1.2cqw}
        .irc-swatch{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:.75cqw 1.8cqw;border-radius:99px;font-size:1.7cqw;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:.9cqw;transition:all 180ms ease}
        :is([data-theme='dark'] .rm-irc,.rm-irc[data-dark='true']) .irc-swatch{background:#1A1A1E;color:#F4F4F5;border-color:rgba(255,255,255,.14)}
        .irc-swatch i{width:1.5cqw;height:1.5cqw;border-radius:50%}
        .irc-swatch[aria-pressed='true']{border-color:var(--ink-c);box-shadow:0 0 0 1px var(--ink-c)}
        .irc-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1cqw 2.8cqw;border-radius:99px;font-size:1.85cqw;font-weight:620;cursor:pointer;transition:transform 160ms ease}
        :is([data-theme='dark'] .rm-irc,.rm-irc[data-dark='true']) .irc-btn{background:#F4F4F5;color:#111113}
        .irc-btn:active{transform:scale(.95)}
      `}</style>

      <div className="irc-top">
        <span>{lang === "zh" ? "拖拽印版或一键滚涂" : "Drag plate or roll"}</span>
        <strong>{pct}% COATED</strong>
      </div>

      <div
        ref={plateRef}
        className="irc-plate"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
          updateFromPointer(e);
        }}
        onPointerMove={(e) => {
          if (dragging) updateFromPointer(e);
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        <div className="irc-base">
          <b>SWISS</b>
          <small>LETTERPRESS PROOF</small>
        </div>
        <div
          className={"irc-over" + (dragging ? " is-drag" : "")}
          style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
        >
          <b>SWISS</b>
          <small>LETTERPRESS PROOF</small>
        </div>
        <div
          className={"irc-roller" + (dragging ? " is-drag" : "")}
          style={{ left: `${pct}%` }}
          aria-hidden
        >
          <i />
          <b />
        </div>
      </div>

      <div className="irc-controls">
        <div className="irc-inks" role="group" aria-label={lang === "zh" ? "油墨色票" : "Ink color"}>
          {INKS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              className="irc-swatch"
              aria-pressed={i === inkIdx}
              onClick={() => setInkIdx(i)}
            >
              <i style={{ background: item.hex }} />
              {lang === "zh" ? item.zh : item.en}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="irc-btn"
          onClick={() => setPct((v) => (v > 50 ? 0 : 100))}
        >
          {pct > 50
            ? lang === "zh"
              ? "擦除油墨"
              : "Clear"
            : lang === "zh"
              ? "滚涂显字"
              : "Roll ink"}
        </button>
      </div>
    </div>
  );
}
