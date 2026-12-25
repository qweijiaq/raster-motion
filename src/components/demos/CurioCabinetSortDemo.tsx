"use client";
import React, { useState } from "react";

const CARDS = [
  { t: "网格与比例", g: "type" },
  { t: "橡皮筋阻尼", g: "phys" },
  { t: "字阶节奏", g: "type" },
  { t: "抛投投影", g: "phys" },
];
const TABS = [
  { k: "all", n: "全部" },
  { k: "type", n: "排版" },
  { k: "phys", n: "物理" },
];

export function CurioCabinetSortDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 300,
  pad = 8,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  pad?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [f, setF] = useState("all");
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const vis = CARDS.filter((c) => f === "all" || c.g === f);

  return (
    <div
      className="rm-curio"
      data-craft="curio-cabinet-sort"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms", "--gap": pad * 0.28 + "cqw" } as React.CSSProperties}
    >
      <style>
        {`.rm-curio{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-curio,.rm-curio[data-dark='true']){background:#111112;color:#F4F4F5}.curio-bar{width:64cqw;display:flex;justify-content:space-between;align-items:center}.curio-tabs{display:flex;gap:1.6cqw}.curio-tabs button{appearance:none;border:1px solid rgba(24,24,27,.14);background:#fff;color:#18181B;padding:.9cqw 2.6cqw;border-radius:99px;font-size:2cqw;font-weight:600;cursor:pointer}.curio-tabs button[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}.curio-pill{font:700 2cqw ui-monospace,monospace;color:#E0311F}.curio-grid{width:64cqw;display:grid;grid-template-columns:1fr 1fr;gap:var(--gap);min-height:24cqw;align-content:start}.curio-card{background:#fff;color:#18181B;padding:3cqw 3.2cqw;border-radius:1.4cqw;box-shadow:0 8px 18px -12px rgba(0,0,0,.18);display:grid;gap:.8cqw;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}.curio-card small{font:600 1.5cqw ui-monospace,monospace;color:#E0311F}.curio-card b{font-size:2.3cqw;white-space:nowrap}`}
      </style>
      <div className="curio-bar">
        <div className="curio-tabs">
          {TABS.map((t) => (
            <button key={t.k} type="button" aria-pressed={f === t.k} onClick={() => setF(t.k)}>
              {t.n}
            </button>
          ))}
        </div>
        <span className="curio-pill">{vis.length} / 4</span>
      </div>
      <div className="curio-grid">
        {vis.map((c) => (
          <div key={c.t} className="curio-card">
            <small>{c.g === "type" ? "TYPOGRAPHY" : "PHYSICS"}</small>
            <b>{c.t}</b>
          </div>
        ))}
      </div>
    </div>
  );
}
