"use client";
import React, { useState } from "react";

export function SortOrderReorderDemo({
  lang = "zh",
  sceneId = "light",
  duration = 400,
  stagger = 20,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  stagger?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));
  const stg = reducedMotion ? 0 : Math.round(stagger / speedScale);
  const rows =
    lang === "zh"
      ? [
          { id: "a", name: "网格系统", score: 94, rank: 1 },
          { id: "b", name: "排版秩序", score: 88, rank: 2 },
          { id: "c", name: "弹性物理", score: 98, rank: 3 },
          { id: "d", name: "色彩克制", score: 82, rank: 4 },
        ]
      : [
          { id: "a", name: "Grid System", score: 94, rank: 1 },
          { id: "b", name: "Type Order", score: 88, rank: 2 },
          { id: "c", name: "Spring Physics", score: 98, rank: 3 },
          { id: "d", name: "Color Restraint", score: 82, rank: 4 },
        ];
  const [mode, setMode] = useState<"rank" | "score" | "name">("rank");
  const sorted = [...rows].sort((x, y) =>
    mode === "rank"
      ? x.rank - y.rank
      : mode === "score"
        ? y.score - x.score
        : x.name.localeCompare(y.name),
  );
  const slotOf = (id: string) => sorted.findIndex((r) => r.id === id);
  return (
    <div
      className="rm-sor"
      data-craft="sort-order-reorder"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--sor-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-sor{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.8cqw;padding:4cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-sor[data-dark="true"],[data-theme="dark"] .rm-sor{background:#111112;color:#F4F4F5}
        .rm-sor *{box-sizing:border-box}
        .sor-tabs{display:flex;gap:.8cqw;padding:.6cqw;border-radius:99px;background:rgba(128,128,128,.12)}
        .sor-tabs button{appearance:none;border:0;background:transparent;color:inherit;font:inherit;font-size:2.64cqw;font-weight:580;padding:1.48cqw 2.1cqw;border-radius:99px;cursor:pointer;transition:background-color 180ms ease,color 180ms ease}
        .sor-tabs button[aria-pressed="true"]{background:#18181B;color:#FFFFFF}
        .rm-sor[data-dark="true"] .sor-tabs button[aria-pressed="true"],[data-theme="dark"] .rm-sor .sor-tabs button[aria-pressed="true"]{background:#E0311F;color:#FFFFFF}
        .sor-box{position:relative;width:62cqw;height:34cqw}
        .sor-row{position:absolute;left:0;right:0;top:0;height:7.2cqw;border-radius:2cqw;padding:0 3cqw;background:#FFFFFF;box-shadow:0 .8cqw 2cqw -0.8cqw rgba(0,0,0,.08);display:flex;align-items:center;justify-content:space-between;font-size:2.88cqw;font-weight:580;transition:transform var(--sor-ms) var(--settle)}
        .rm-sor[data-dark="true"] .sor-row,[data-theme="dark"] .rm-sor .sor-row{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .sor-row span{opacity:.5;font-size:2.64cqw;font-weight:620}
        @media(prefers-reduced-motion:reduce){.rm-sor *{transition:none!important}}
      `}</style>
      <div className="sor-tabs">
        {(
          [
            ["rank", lang === "zh" ? "序号" : "Rank"],
            ["score", lang === "zh" ? "评分" : "Score"],
            ["name", lang === "zh" ? "名称" : "Name"],
          ] as const
        ).map(([id, lbl]) => (
          <button
            key={id}
            type="button"
            aria-pressed={mode === id}
            onClick={() => setMode(id)}
          >
            {lbl}
          </button>
        ))}
      </div>
      <div className="sor-box">
        {rows.map((r, i) => (
          <div
            key={r.id}
            className="sor-row"
            style={{
              transform: `translateY(${(slotOf(r.id) * 8.6).toFixed(2)}cqw)`,
              transitionDelay: `${i * stg}ms`,
            }}
          >
            <strong>{r.name}</strong>
            <span>{r.score}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
