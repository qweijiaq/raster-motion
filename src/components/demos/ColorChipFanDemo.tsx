"use client";
import React, { useState } from "react";

const CHIPS = [
  { name: "Swiss Red", hex: "#E0311F", code: "PMS 485", angle: -34 },
  { name: "Vermilion", hex: "#F25C3B", code: "PMS 1655", angle: -17 },
  { name: "Prussian", hex: "#1D4ED8", code: "PMS 2728", angle: 0 },
  { name: "Moss", hex: "#15803D", code: "PMS 348", angle: 17 },
  { name: "Carbon", hex: "#18181B", code: "BLACK 6", angle: 34 },
];

export function ColorChipFanDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 420,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [spread, setSpread] = useState(true);
  const [pick, setPick] = useState(0);
  const ms = reducedMotion ? 0 : Math.max(130, Math.round(duration / speedScale));
  const active = CHIPS[pick];

  return (
    <div
      className="rm-ccf"
      data-craft="color-chip-fan"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-ccf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3.2cqw;padding:4.6cqw 5cqw 5.4cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums;overflow:hidden}
        :is([data-theme='dark'] .rm-ccf,.rm-ccf[data-dark='true']){background:#111113;color:#F4F4F5}
        .ccf-head{width:100%;display:flex;justify-content:space-between;align-items:center;margin-bottom:auto;font:600 1.6cqw ui-monospace,monospace}
        .ccf-badge{display:inline-flex;align-items:center;gap:1cqw;padding:.55cqw 1.6cqw;border-radius:99px;background:#fff;box-shadow:inset 0 0 0 1px rgba(24,24,27,.08)}
        :is([data-theme='dark'] .rm-ccf,.rm-ccf[data-dark='true']) .ccf-badge{background:#1A1A1E;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}
        .ccf-badge i{width:1.6cqw;height:1.6cqw;border-radius:50%}
        .ccf-fan{position:relative;width:16cqw;height:32cqw;margin-bottom:1.2cqw}
        .ccf-chip{position:absolute;left:0;bottom:0;appearance:none;border:0;width:15.5cqw;height:31cqw;border-radius:1.4cqw;background:#fff;color:#18181B;padding:1cqw 1cqw 2cqw;display:flex;flex-direction:column;justify-content:space-between;transform-origin:50% 90%;cursor:pointer;box-shadow:0 16px 30px -16px rgba(0,0,0,.32),inset 0 0 0 1px rgba(24,24,27,.1);transition:transform var(--ms) cubic-bezier(.22,1,.36,1),box-shadow var(--ms) ease}
        :is([data-theme='dark'] .rm-ccf,.rm-ccf[data-dark='true']) .ccf-chip{background:#1A1A1E;color:#F4F4F5;box-shadow:0 16px 32px -16px rgba(0,0,0,.78),inset 0 0 0 1px rgba(255,255,255,.12)}
        .ccf-swatch{width:100%;flex:1;border-radius:.9cqw;margin-bottom:1.2cqw}
        .ccf-chip b{font:700 1.45cqw ui-monospace,monospace;letter-spacing:.02em;text-align:left}
        .ccf-chip small{font:550 1.2cqw ui-monospace,monospace;color:#71717A;text-align:left}
        .ccf-rivet{position:absolute;left:50%;bottom:2cqw;width:1.4cqw;height:1.4cqw;border-radius:50%;transform:translateX(-50%);background:#71717A;box-shadow:inset 0 1px 1px rgba(255,255,255,.6);z-index:10;pointer-events:none}
        .ccf-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1cqw 3cqw;border-radius:99px;font-size:1.85cqw;font-weight:620;cursor:pointer;transition:transform 160ms ease}
        :is([data-theme='dark'] .rm-ccf,.rm-ccf[data-dark='true']) .ccf-btn{background:#F4F4F5;color:#111113}
        .ccf-btn:active{transform:scale(.95)}
      `}</style>

      <div className="ccf-head">
        <span className="ccf-badge">
          <i style={{ background: active.hex }} />
          {active.name} · {active.hex}
        </span>
        <span style={{ color: "#71717A" }}>{active.code}</span>
      </div>

      <div className="ccf-fan">
        {CHIPS.map((c, i) => {
          const on = i === pick;
          const rot = spread ? c.angle : (i - 2) * 2.5;
          const lift = on && spread ? -3.2 : 0;
          return (
            <button
              key={c.code}
              type="button"
              className="ccf-chip"
              aria-pressed={on}
              onClick={() => setPick(i)}
              style={{
                zIndex: on ? 8 : i + 1,
                transform: `rotate(${rot}deg) translateY(${lift}cqw)`,
              }}
            >
              <div className="ccf-swatch" style={{ background: c.hex }} />
              <b>{c.hex}</b>
              <small>{c.code}</small>
            </button>
          );
        })}
        <i className="ccf-rivet" aria-hidden />
      </div>

      <button type="button" className="ccf-btn" onClick={() => setSpread((v) => !v)}>
        {spread
          ? lang === "zh"
            ? "收拢色扇"
            : "Fold fan"
          : lang === "zh"
            ? "展开色卡扇面"
            : "Spread fan"}
      </button>
    </div>
  );
}
