"use client";
import React, { useState } from "react";
const PAGES = [
  { k: "01", t: "一月 · 收支总表", n: "¥12,480" },
  { k: "02", t: "二月 · 印刷清单", n: "¥8,920" },
  { k: "03", t: "三月 · 展览结算", n: "¥15,300" },
];
export function LedgerTabFlipDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  rise?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const cur = PAGES[idx];
  return (
    <div
      className="rm-ltf"
      data-craft="ledger-tab-flip"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          ".rm-ltf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:grid;place-items:center;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-ltf,.rm-ltf[data-dark='true']){background:#111112}.ltf-book{display:flex;align-items:stretch;width:54cqw;height:28cqw}.ltf-page{flex:1;background:#fff;color:#18181B;border-radius:1.6cqw 0 0 1.6cqw;padding:4cqw;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 10px 24px -14px rgba(0,0,0,.18)}.ltf-page small{font:600 2cqw ui-monospace,monospace;color:#E0311F}.ltf-page strong{font-size:3.2cqw}.ltf-page b{font:700 4.8cqw ui-monospace,monospace}.ltf-tabs{display:flex;flex-direction:column;gap:1cqw}.ltf-tabs button{appearance:none;border:0;flex:1;width:9cqw;border-radius:0 1.2cqw 1.2cqw 0;background:#E4E4E7;color:#52525B;font:700 2.1cqw ui-monospace,monospace;cursor:pointer;transition:background var(--ms),color var(--ms),transform var(--ms)}.ltf-tabs button[aria-pressed='true']{background:#E0311F;color:#fff;transform:translateX(.8cqw)}"
        }
      </style>
      <div className="ltf-book">
        <div className="ltf-page">
          <small>LEDGER {cur.k}</small>
          <strong>{cur.t}</strong>
          <b>{cur.n}</b>
        </div>
        <div className="ltf-tabs">
          {PAGES.map((p, i) => (
            <button
              key={p.k}
              type="button"
              aria-pressed={i === idx}
              onClick={() => setIdx(i)}
            >
              {p.k}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
