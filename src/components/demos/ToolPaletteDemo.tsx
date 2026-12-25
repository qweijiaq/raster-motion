"use client";
import React, { useState } from "react";

export function ToolPaletteDemo({
  lang = "zh",
  sceneId = "light",
  duration = 300,
  stretch = 12,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  stretch?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const tools =
    lang === "zh"
      ? [
          { id: "select", glyph: "↖", name: "选择工具" },
          { id: "pen", glyph: "✎", name: "钢笔路径" },
          { id: "frame", glyph: "▢", name: "画框容器" },
          { id: "grid", glyph: "⊞", name: "网格对齐" },
        ]
      : [
          { id: "select", glyph: "↖", name: "Select" },
          { id: "pen", glyph: "✎", name: "Pen Path" },
          { id: "frame", glyph: "▢", name: "Frame" },
          { id: "grid", glyph: "⊞", name: "Grid Snap" },
        ];

  const [active, setActive] = useState(0);
  const [pulse, setPulse] = useState(false);

  const pick = (i: number) => {
    if (i === active) return;
    setActive(i);
    setPulse(true);
    window.setTimeout(() => setPulse(false), 160);
  };

  return (
    <div
      className="rm-tp"
      data-craft="tool-palette"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--tp-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-tp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-tp[data-dark="true"],[data-theme="dark"] .rm-tp{background:#111112;color:#F4F4F5}
        .rm-tp *{box-sizing:border-box}
        .tp-bar{position:relative;display:flex;padding:1.4cqw;border-radius:3cqw;background:#FFFFFF;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.12),0 .4cqw 1cqw rgba(0,0,0,.04)}
        .rm-tp[data-dark="true"] .tp-bar,[data-theme="dark"] .rm-tp .tp-bar{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .tp-inner{position:relative;display:flex}
        .tp-pill{position:absolute;left:0;top:0;width:11.6cqw;height:11.6cqw;border-radius:2cqw;background:#18181B;pointer-events:none;transition:transform var(--tp-ms) var(--settle)}
        .rm-tp[data-dark="true"] .tp-pill,[data-theme="dark"] .rm-tp .tp-pill{background:#E0311F}
        .tp-btn{appearance:none;border:0;width:11.6cqw;height:11.6cqw;border-radius:2cqw;background:transparent;color:inherit;font-size:4.2cqw;cursor:pointer;position:relative;z-index:1;display:grid;place-items:center;transition:color 180ms ease}
        .tp-btn[aria-pressed="true"]{color:#FFFFFF}
        .tp-cap{font-size:2.84cqw;font-weight:580;opacity:.58;letter-spacing:.04em}
        @media(prefers-reduced-motion:reduce){.rm-tp *{transition:none!important}}
      `}</style>

      <div className="tp-bar">
        <div className="tp-inner">
          <div
            className="tp-pill"
            style={{
              transform: `translateX(${(active * 11.6).toFixed(2)}cqw) scaleX(${pulse ? 1 + stretch / 100 : 1})`,
            }}
            aria-hidden
          />
          {tools.map((t, i) => (
            <button
              key={t.id}
              type="button"
              className="tp-btn"
              aria-pressed={active === i}
              aria-label={t.name}
              onClick={() => pick(i)}
            >
              {t.glyph}
            </button>
          ))}
        </div>
      </div>

      <span className="tp-cap" aria-live="polite">
        {tools[active].name}
      </span>
    </div>
  );
}
