"use client";
import React, { useState } from "react";

export function RadioDetentDemo({
  lang = "zh",
  sceneId = "light",
  duration = 300,
  overshoot = 16,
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
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const springY = (1 + overshoot / 32).toFixed(2);

  const items =
    lang === "zh"
      ? [
          { t: "轻盈阻尼", s: "280 ms · 快速响应" },
          { t: "标准弹簧", s: "420 ms · 自然落定" },
          { t: "沉稳纸感", s: "560 ms · 克制收尾" },
        ]
      : [
          { t: "Crisp Light", s: "280 ms · Quick settle" },
          { t: "Standard Spring", s: "420 ms · Balanced" },
          { t: "Editorial Weight", s: "560 ms · Calm stop" },
        ];

  const [selected, setSelected] = useState(1);

  return (
    <div
      className="rm-rd"
      data-craft="radio-detent"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        { "--rd-ms": `${ms}ms`, "--rd-sy": springY } as React.CSSProperties
      }
    >
      <style>{`
        .rm-rd{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-rd[data-dark="true"],[data-theme="dark"] .rm-rd{background:#111112;color:#F4F4F5}
        .rm-rd *{box-sizing:border-box}
        .rd-card{position:relative;width:60cqw;background:#FFFFFF;border-radius:3.4cqw;padding:1.8cqw;box-shadow:var(--lift-shadow)}
        .rm-rd[data-dark="true"] .rd-card,[data-theme="dark"] .rm-rd .rd-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:var(--lift-shadow)}
        .rd-list{position:relative;display:flex;flex-direction:column}
        .rd-bg{position:absolute;left:0;right:0;top:0;height:11.6cqw;border-radius:2.2cqw;background:rgba(128,128,128,.08);pointer-events:none;transition:transform var(--rd-ms) var(--settle)}
        .rd-opt{appearance:none;border:0;background:transparent;color:inherit;font:inherit;position:relative;z-index:1;height:11.6cqw;padding:0 2.8cqw;border-radius:2.2cqw;display:flex;align-items:center;gap:2.8cqw;cursor:pointer;text-align:left}
        .rd-ring{width:4.4cqw;height:4.4cqw;border-radius:50%;border:2px solid rgba(128,128,128,.36);display:grid;place-items:center;flex:none;transition:border-color 180ms ease}
        .rd-opt[aria-checked="true"] .rd-ring{border-color:#E0311F}
        .rd-dot{width:2.1cqw;height:2.1cqw;border-radius:50%;background:#E0311F;transform:scale(0);transition:transform var(--rd-ms) cubic-bezier(.34,var(--rd-sy),.64,1)}
        .rd-opt[aria-checked="true"] .rd-dot{transform:scale(1)}
        .rd-text strong{display:block;font-size:3.09cqw;font-weight:620}
        .rd-text span{display:block;font-size:2.6cqw;opacity:.68;margin-top:.3cqw}
        @media(prefers-reduced-motion:reduce){.rm-rd *{transition:none!important}}
      `}</style>

      <div
        className="rd-card"
        role="radiogroup"
        aria-label={lang === "zh" ? "动效手感" : "Motion feel"}
      >
        <div className="rd-list">
          <div
            className="rd-bg"
            style={{
              transform: `translateY(${(selected * 11.6).toFixed(2)}cqw)`,
            }}
            aria-hidden
          />
          {items.map((it, i) => (
            <button
              key={it.t}
              type="button"
              role="radio"
              aria-checked={selected === i}
              className="rd-opt"
              tabIndex={selected === i ? 0 : -1}
              onKeyDown={(e) => {
                if (
                  [
                    "ArrowLeft",
                    "ArrowRight",
                    "ArrowDown",
                    "ArrowUp",
                    "Home",
                    "End",
                  ].includes(e.key)
                ) {
                  e.preventDefault();
                  const opts =
                    e.currentTarget.parentElement!.querySelectorAll<HTMLButtonElement>(
                      ".rd-opt",
                    );
                  const n = opts.length;
                  const next =
                    e.key === "Home"
                      ? 0
                      : e.key === "End"
                        ? n - 1
                        : (i + (/Left|Up/.test(e.key) ? n - 1 : 1)) % n;
                  setSelected(next);
                  opts[next].focus({ preventScroll: true });
                }
              }}
              onClick={() => setSelected(i)}
            >
              <span className="rd-ring" aria-hidden>
                <i className="rd-dot" />
              </span>
              <span className="rd-text">
                <strong>{it.t}</strong>
                <span>{it.s}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
