"use client";
import React, { useState } from "react";

export function PageTurnNavDemo({
  lang = "zh",
  sceneId = "light",
  duration = 320,
  travel = 18,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  travel?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const [page, setPage] = useState(0);
  const [dir, setDir] = useState(1);

  const go = (next: number) => {
    const clamped = Math.max(0, Math.min(4, next));
    if (clamped === page) return;
    setDir(clamped > page ? 1 : -1);
    setPage(clamped);
  };

  return (
    <div
      className="rm-ptn"
      data-craft="page-turn-nav"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        {
          "--ptn-ms": `${ms}ms`,
          "--ptn-t": `${travel}px`,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-ptn{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.4cqw;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-ptn[data-dark="true"],[data-theme="dark"] .rm-ptn{background:#111112;color:#F4F4F5}
        .rm-ptn *{box-sizing:border-box}
        .ptn-hero{text-align:center;overflow:hidden}
        .ptn-num{animation:ptn-slide var(--ptn-ms) var(--settle)}
        @keyframes ptn-slide{from{opacity:0;transform:translateX(calc(var(--ptn-d, 1) * var(--ptn-t)))}to{opacity:1;transform:none}}
        .ptn-num strong{display:block;font-size:12cqw;font-weight:680;line-height:1;letter-spacing:-.04em}
        .ptn-num span{display:block;margin-top:1cqw;font-size:2.64cqw;opacity:.68;letter-spacing:.14em;font-weight:600}
        .ptn-bar{display:flex;align-items:center;gap:.8cqw;padding:1.1cqw;border-radius:99px;background:#FFFFFF;box-shadow:0 1.8cqw 3.8cqw -1.4cqw rgba(0,0,0,.11)}
        .rm-ptn[data-dark="true"] .ptn-bar,[data-theme="dark"] .rm-ptn .ptn-bar{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .ptn-arrow{appearance:none;border:0;width:6.8cqw;height:6.8cqw;border-radius:50%;background:transparent;color:inherit;font-size:3.13cqw;cursor:pointer;display:grid;place-items:center;opacity:.65}
        .ptn-arrow:disabled{opacity:.22;cursor:default}
        .ptn-nums{position:relative;display:flex}
        .ptn-ring{position:absolute;left:0;top:0;width:6.8cqw;height:6.8cqw;border-radius:50%;background:#E0311F;transition:transform var(--ptn-ms) var(--settle);pointer-events:none}
        .ptn-btn{appearance:none;border:0;width:6.8cqw;height:6.8cqw;border-radius:50%;background:transparent;color:inherit;font:inherit;font-size:2.92cqw;font-weight:600;cursor:pointer;position:relative;z-index:1;transition:color 180ms ease}
        .ptn-btn[aria-current="page"]{color:#FFFFFF}
        @media(prefers-reduced-motion:reduce){.rm-ptn *{animation:none!important;transition:none!important}}
      `}</style>

      <div className="ptn-hero">
        <div
          key={page}
          className="ptn-num"
          style={{ "--ptn-d": dir } as React.CSSProperties}
        >
          <strong>0{page + 1}</strong>
          <span>
            {lang === "zh"
              ? "第 " + (page + 1) + " / 5 页"
              : "PAGE " + (page + 1) + " OF 5"}
          </span>
        </div>
      </div>

      <nav
        className="ptn-bar"
        aria-label={lang === "zh" ? "分页" : "Pagination"}
      >
        <button
          type="button"
          className="ptn-arrow"
          disabled={page === 0}
          onClick={() => go(page - 1)}
          aria-label="Prev"
        >
          ‹
        </button>
        <div className="ptn-nums">
          <div
            className="ptn-ring"
            style={{ transform: `translateX(${(page * 6.8).toFixed(2)}cqw)` }}
            aria-hidden
          />
          {[0, 1, 2, 3, 4].map((n) => (
            <button
              key={n}
              type="button"
              className="ptn-btn"
              aria-current={page === n ? "page" : undefined}
              onClick={() => go(n)}
            >
              {n + 1}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="ptn-arrow"
          disabled={page === 4}
          onClick={() => go(page + 1)}
          aria-label="Next"
        >
          ›
        </button>
      </nav>
    </div>
  );
}
