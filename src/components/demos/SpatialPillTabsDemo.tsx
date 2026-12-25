"use client";
import React, { useEffect, useRef, useState } from "react";

const TABS = [
  {
    id: "overview",
    label: { zh: "概览", en: "Overview" },
    title: { zh: "瑞士排版系统", en: "Swiss System" },
    metric: "12 / 8",
    note: { zh: "模块化栏宽与基线韵律", en: "Modular columns & baseline" },
  },
  {
    id: "type",
    label: { zh: "字体", en: "Type" },
    title: { zh: "无衬线层级", en: "Sans Hierarchy" },
    metric: "1.45×",
    note: {
      zh: "克制字号，依靠字重拉开主次",
      en: "Weight contrast over size jumps",
    },
  },
  {
    id: "grid",
    label: { zh: "栅格", en: "Grid" },
    title: { zh: "比例与留白", en: "Ratio & Space" },
    metric: "4 : 3",
    note: { zh: "固定画幅容器，切换零抖动", en: "Stable frames, zero shift" },
  },
  {
    id: "export",
    label: { zh: "导出", en: "Export" },
    title: { zh: "源码直拷", en: "Clean Source" },
    metric: "0 deps",
    note: { zh: "纯 CSS 与 React 独立运行", en: "Pure CSS & React standalone" },
  },
] as const;

export function SpatialPillTabsDemo({
  lang = "zh",
  sceneId = "glass",
  duration = 360,
  stretch = 14,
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
  const dark = sceneId === "night";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const [active, setActive] = useState(0);
  const [pulse, setPulse] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  function select(i: number) {
    if (i === active) return;
    setActive(i);
    if (ms > 0 && stretch > 0) {
      setPulse(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(
        () => setPulse(false),
        Math.round(ms * 0.45),
      );
    }
  }

  const tab = TABS[active];
  const scaleX = pulse ? 1 + stretch / 100 : 1;
  const scaleY = pulse ? 1 - stretch / 300 : 1;

  return (
    <div
      className="rm-spt"
      data-craft="spatial-pill-tabs"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--spt-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-spt{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.4cqw;padding:6cqw 7cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-spt[data-dark="true"],[data-theme="dark"] .rm-spt{background:#111112;color:#F4F4F5}
        .rm-spt *{box-sizing:border-box}
        .spt-track{position:relative;display:grid;grid-template-columns:repeat(4,1fr);width:76cqw;padding:1cqw;border-radius:99px;background:rgba(0,0,0,.06)}
        .rm-spt[data-dark="true"] .spt-track,[data-theme="dark"] .rm-spt .spt-track{background:rgba(255,255,255,.1)}
        .spt-pill{position:absolute;top:1cqw;bottom:1cqw;left:1cqw;width:calc((100% - 2cqw) / 4);border-radius:99px;background:#FFFFFF;box-shadow:0 .7cqw 1.8cqw -0.4cqw rgba(0,0,0,.14),0 .2cqw .5cqw rgba(0,0,0,.05);pointer-events:none;transition:transform var(--spt-ms) cubic-bezier(.34,1.35,.64,1)}
        .rm-spt[data-dark="true"] .spt-pill,[data-theme="dark"] .rm-spt .spt-pill{background:#2C2C2E;box-shadow:0 .8cqw 2cqw -0.4cqw rgba(0,0,0,.5)}
        .spt-tab{appearance:none;border:0;background:none;position:relative;z-index:2;padding:1.8cqw 0;font:inherit;font-size:3cqw;font-weight:560;color:#71717A;cursor:pointer;text-align:center;transition:color 180ms ease}
        .rm-spt[data-dark="true"] .spt-tab,[data-theme="dark"] .rm-spt .spt-tab{color:#A1A1AA}
        .spt-tab[aria-selected="true"]{color:#18181B;font-weight:620}
        .rm-spt[data-dark="true"] .spt-tab[aria-selected="true"],[data-theme="dark"] .rm-spt .spt-tab[aria-selected="true"]{color:#FFFFFF}
        .spt-card{width:76cqw;background:#FFFFFF;border-radius:3.2cqw;padding:4.6cqw 5cqw;display:flex;align-items:center;justify-content:space-between;box-shadow:0 2cqw 4.2cqw -1.6cqw rgba(0,0,0,.1),0 .3cqw .8cqw rgba(0,0,0,.04)}
        .rm-spt[data-dark="true"] .spt-card,[data-theme="dark"] .rm-spt .spt-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.2cqw 4.8cqw -1.4cqw rgba(0,0,0,.5)}
        .spt-body{animation:spt-in calc(var(--spt-ms)*.85) var(--settle) both}
        @keyframes spt-in{from{opacity:0;transform:translateY(.9cqw)}to{opacity:1;transform:none}}
        .spt-card strong{font-size:3.6cqw;font-weight:650;letter-spacing:-.03em;display:block}
        .spt-card span{font-size:2.84cqw;color:var(--sub);margin-top:.8cqw;display:block}
        .spt-metric{font-size:4.4cqw;font-weight:650;letter-spacing:-.04em;color:#18181B}
        .rm-spt[data-dark="true"] .spt-metric,[data-theme="dark"] .rm-spt .spt-metric{color:#F4F4F5}
        @media(prefers-reduced-motion:reduce){.rm-spt *{animation:none!important;transition:none!important}}
      `}</style>

      <div
        className="spt-track"
        role="tablist"
        aria-label={lang === "zh" ? "视图切换" : "Views"}
      >
        <div
          className="spt-pill"
          style={{
            transform: `translateX(${active * 100}%) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`,
          }}
          aria-hidden
        />
        {TABS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            className="spt-tab"
            aria-selected={active === i}
            onClick={() => select(i)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") {
                e.preventDefault();
                select((i + 1) % TABS.length);
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                select((i + TABS.length - 1) % TABS.length);
              }
            }}
          >
            {t.label[lang]}
          </button>
        ))}
      </div>

      <div className="spt-card" role="tabpanel">
        <div key={tab.id} className="spt-body">
          <strong>{tab.title[lang]}</strong>
          <span>{tab.note[lang]}</span>
        </div>
        <div key={tab.id + "-m"} className="spt-metric spt-body">
          {tab.metric}
        </div>
      </div>
    </div>
  );
}
