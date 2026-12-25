"use client";
import React, { useLayoutEffect, useRef, useState } from "react";

const CARDS = [
  { id: "c1", t: "网格与比例", g: "type", tag: "TYPOGRAPHY", meta: "12 COLS" },
  { id: "c2", t: "橡皮筋阻尼", g: "phys", tag: "PHYSICS", meta: "IOS 0.55" },
  { id: "c3", t: "字阶节奏", g: "type", tag: "TYPOGRAPHY", meta: "1.25×" },
  { id: "c4", t: "抛投投影", g: "phys", tag: "PHYSICS", meta: "WWDC" },
];

const TABS = [
  { k: "all", n: "全部" },
  { k: "type", n: "排版" },
  { k: "phys", n: "物理" },
];

export function CurioCabinetSortDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 340,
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
  const gridRef = useRef<HTMLDivElement>(null);
  const prevRects = useRef<Map<string, DOMRect>>(new Map());
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const vis = CARDS.filter((c) => f === "all" || c.g === f);

  function switchFilter(next: string) {
    if (next === f) return;
    const grid = gridRef.current;
    if (grid) {
      const m = new Map<string, DOMRect>();
      grid.querySelectorAll<HTMLElement>("[data-card-id]").forEach((el) => {
        m.set(el.dataset.cardId!, el.getBoundingClientRect());
      });
      prevRects.current = m;
    }
    setF(next);
  }

  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid || reducedMotion) return;
    const old = prevRects.current;
    prevRects.current = new Map();
    if (!old.size) return;

    grid.querySelectorAll<HTMLElement>("[data-card-id]").forEach((el) => {
      const before = old.get(el.dataset.cardId!);
      const after = el.getBoundingClientRect();
      if (!before) {
        el.animate(
          [
            { opacity: 0, transform: "scale(0.92) translateY(8px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: ms, easing: "cubic-bezier(.22,1,.36,1)" },
        );
        return;
      }
      const dx = before.left - after.left;
      const dy = before.top - after.top;
      if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;
      el.animate(
        [
          { transform: `translate(${dx}px, ${dy}px)` },
          { transform: "translate(0, 0)" },
        ],
        { duration: ms, easing: "cubic-bezier(.22,1,.36,1)" },
      );
    });
  }, [f, ms, reducedMotion]);

  const activeIdx = Math.max(0, TABS.findIndex((t) => t.k === f));

  return (
    <div
      className="rm-curio"
      data-craft="curio-cabinet-sort"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms", "--gap": Math.max(1.8, pad * 0.28) + "cqw" } as React.CSSProperties}
    >
      <style>{`
        .rm-curio{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums;color:#18181B}
        :is([data-theme='dark'] .rm-curio,.rm-curio[data-dark='true']){background:#111113;color:#F4F4F5}
        .curio-bar{width:68cqw;display:flex;justify-content:space-between;align-items:center}
        .curio-tabs{position:relative;display:grid;grid-template-columns:repeat(3,1fr);width:36cqw;padding:.55cqw;border-radius:99px;background:rgba(24,24,27,.07);box-shadow:inset 0 0 0 1px rgba(24,24,27,.07)}
        :is([data-theme='dark'] .rm-curio,.rm-curio[data-dark='true']) .curio-tabs{background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(255,255,255,.1)}
        .curio-thumb{position:absolute;top:.55cqw;bottom:.55cqw;left:.55cqw;width:calc((100% - 1.1cqw)/3);border-radius:99px;background:#18181B;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}
        :is([data-theme='dark'] .rm-curio,.rm-curio[data-dark='true']) .curio-thumb{background:#F4F4F5}
        .curio-tabs button{position:relative;z-index:1;appearance:none;border:0;background:transparent;color:#52525B;padding:.85cqw 0;font-size:1.85cqw;font-weight:600;cursor:pointer;transition:color var(--ms) ease}
        :is([data-theme='dark'] .rm-curio,.rm-curio[data-dark='true']) .curio-tabs button{color:#A1A1AA}
        .curio-tabs button[aria-pressed='true']{color:#fff}
        :is([data-theme='dark'] .rm-curio,.rm-curio[data-dark='true']) .curio-tabs button[aria-pressed='true']{color:#111113}
        .curio-pill{font:700 1.85cqw ui-monospace,monospace;color:#E0311F}
        .curio-grid{width:68cqw;display:grid;grid-template-columns:1fr 1fr;gap:var(--gap);min-height:26cqw;align-content:start}
        .curio-card{background:#fff;color:#18181B;padding:2.8cqw 3.2cqw;border-radius:1.6cqw;box-shadow:0 12px 24px -16px rgba(0,0,0,.2),inset 0 0 0 1px rgba(24,24,27,.07);display:grid;gap:1cqw}
        :is([data-theme='dark'] .rm-curio,.rm-curio[data-dark='true']) .curio-card{background:#1A1A1E;color:#F4F4F5;box-shadow:0 12px 24px -16px rgba(0,0,0,.6),inset 0 0 0 1px rgba(255,255,255,.1)}
        .curio-card-top{display:flex;justify-content:space-between;align-items:center}
        .curio-card small{font:700 1.35cqw ui-monospace,monospace;color:#E0311F;letter-spacing:.06em}
        .curio-card span{font:550 1.3cqw ui-monospace,monospace;color:#71717A}
        .curio-card b{font-size:2.35cqw;white-space:nowrap;letter-spacing:-.02em}
      `}</style>

      <div className="curio-bar">
        <div className="curio-tabs" role="group" aria-label={lang === "zh" ? "筛选分类" : "Filter"}>
          <i
            className="curio-thumb"
            style={{ transform: `translateX(${activeIdx * 100}%)` }}
            aria-hidden
          />
          {TABS.map((t) => (
            <button
              key={t.k}
              type="button"
              aria-pressed={f === t.k}
              onClick={() => switchFilter(t.k)}
            >
              {t.n}
            </button>
          ))}
        </div>
        <span className="curio-pill">FLIP · {vis.length} / 4</span>
      </div>

      <div className="curio-grid" ref={gridRef}>
        {vis.map((c) => (
          <div key={c.id} data-card-id={c.id} className="curio-card">
            <div className="curio-card-top">
              <small>{c.tag}</small>
              <span>{c.meta}</span>
            </div>
            <b>{c.t}</b>
          </div>
        ))}
      </div>
    </div>
  );
}
