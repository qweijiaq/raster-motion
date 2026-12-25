"use client";
import React, { useEffect, useRef, useState } from "react";

const LEVELS = [
  { color: "#A1A1AA", zh: "尚未升温", en: "Cold" },
  { color: "#D6B48C", zh: "初入正文", en: "Warming" },
  { color: "#E28743", zh: "渐入佳境", en: "Engaged" },
  { color: "#DC5A2C", zh: "读至文末", en: "Deep" },
  { color: "#E0311F", zh: "精读满温", en: "Immersed" },
];

const SECTIONS = [
  {
    n: "01",
    zh: "阅读不是匀速的滑动。如果一个人十秒滑到底，进度条虽然到了百分之百，理解其实还停留在第一段。",
    en: "Reading is not a uniform scroll. Reaching the bottom in ten seconds fills a progress bar, not attention.",
  },
  {
    n: "02",
    zh: "因此在 folio 的温度模型里，位置只贡献基础的三档热度：你走过多少行，最多只能证明你经过了这里。",
    en: "In folio's temperature model, scroll depth only earns the first three levels: position proves passage, not focus.",
  },
  {
    n: "03",
    zh: "第四档永远留给时间。只有当停留秒数跨过沉浸阈值，温度计才会在文末点亮那一格朱红。",
    en: "The fourth level belongs to time. Only after dwell passes the threshold does the meter ignite vermilion.",
  },
  {
    n: "04",
    zh: "一旦离开当前页面，计数器归零，热意随之退去。没有云端排行榜，也没有强迫打扰。",
    en: "Leave the page and the counter cools back to zero. No streaks, no pressure, no external storage.",
  },
  {
    n: "05",
    zh: "试试直接拉到底部——你会发现它停在 Lv.3；再点「+4s 模拟沉浸」，满温才会自然亮起。",
    en: "Jump straight to the bottom and it holds at Lv.3; add dwell seconds to unlock full warmth.",
  },
];

function computeTemperature(progress: number, dwell: number, target: number) {
  const p = Math.min(1, Math.max(0, progress));
  const base = p >= 0.95 ? 3 : Math.floor(p * 3 + 1e-9);
  const bonus = dwell >= target ? 1 : 0;
  return { base, bonus, level: Math.min(4, Math.max(0, base + bonus)) };
}

export function ReadingTemperatureBarDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 360,
  dwellTarget = 8,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  dwellTarget?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [progress, setProgress] = useState(0.38);
  const [dwell, setDwell] = useState(0);
  const [activeVis, setActiveVis] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));

  useEffect(() => {
    const el = rootRef.current;
    let inView = true;
    const sync = () => setActiveVis(inView && !document.hidden);
    let obs: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== "undefined") {
      obs = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          sync();
        },
        { threshold: 0.01 },
      );
      obs.observe(el);
    }
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      obs?.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  useEffect(() => {
    if (!activeVis) return;
    const id = window.setInterval(() => {
      setDwell((s) => Math.min(99, s + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeVis]);

  const { base, bonus, level } = computeTemperature(progress, dwell, dwellTarget);
  const info = LEVELS[level];

  function jumpTo(p: number) {
    setProgress(p);
    const el = scrollRef.current;
    if (!el) return;
    const max = Math.max(0, el.scrollHeight - el.clientHeight);
    el.scrollTo({ top: max * p, behavior: reducedMotion ? "auto" : "smooth" });
  }

  return (
    <div
      ref={rootRef}
      className="rm-rtb"
      data-craft="reading-temperature-bar"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--settle": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-rtb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F0;color:#18181B;display:flex;flex-direction:column;justify-content:space-between;padding:4cqw;gap:2.4cqw;overflow:hidden;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif}
        :is([data-theme='dark'] .rm-rtb,.rm-rtb[data-dark='true']){background:#111214;color:#F4F4F5}
        .rtb-head{display:grid;gap:1.5cqw}
        .rtb-row{display:flex;align-items:baseline;justify-content:space-between;gap:2cqw}
        .rtb-title{display:flex;align-items:center;gap:1.4cqw;font-size:2.1cqw;font-weight:700}
        .rtb-badge{padding:.4cqw 1.3cqw;border-radius:99px;color:#fff;font:700 1.6cqw/1.2 ui-monospace,SFMono-Regular,monospace;transition:background-color var(--settle) ease;font-variant-numeric:tabular-nums}
        .rtb-lv{font:700 2cqw/1 ui-monospace,SFMono-Regular,monospace;font-variant-numeric:tabular-nums}
        .rtb-cells{display:grid;grid-template-columns:repeat(5,1fr);gap:.9cqw;height:1.8cqw}
        .rtb-cell{border-radius:.6cqw;background:rgba(24,24,27,.1);transition:background-color var(--settle) ease,transform var(--settle) ease}
        :is([data-theme='dark'] .rm-rtb,.rm-rtb[data-dark='true']) .rtb-cell{background:rgba(255,255,255,.1)}
        .rtb-cell.is-on{transform:scaleY(1.08)}
        .rtb-rail{height:.6cqw;border-radius:99px;background:rgba(24,24,27,.08);overflow:hidden}
        :is([data-theme='dark'] .rm-rtb,.rm-rtb[data-dark='true']) .rtb-rail{background:rgba(255,255,255,.12)}
        .rtb-rail i{display:block;height:100%;transition:width 120ms linear,background-color var(--settle) ease}
        .rtb-body{flex:1;min-height:0;overflow-y:auto;padding:2.6cqw 3cqw;border-radius:1.8cqw;background:#fff;border:1px solid rgba(24,24,27,.1);display:grid;gap:2.6cqw;scrollbar-width:thin}
        :is([data-theme='dark'] .rm-rtb,.rm-rtb[data-dark='true']) .rtb-body{background:#18191D;border-color:rgba(255,255,255,.12)}
        .rtb-sec{display:grid;grid-template-columns:4.2cqw 1fr;gap:1.6cqw;align-items:start}
        .rtb-sec b{font:700 1.75cqw/1.5 ui-monospace,SFMono-Regular,monospace;color:#E0311F;font-variant-numeric:tabular-nums}
        .rtb-sec p{margin:0;font-size:2cqw;line-height:1.65;color:#27272A}
        :is([data-theme='dark'] .rm-rtb,.rm-rtb[data-dark='true']) .rtb-sec p{color:#E4E4E7}
        .rtb-foot{display:grid;gap:1.6cqw}
        .rtb-scrub{appearance:none;-webkit-appearance:none;width:100%;height:.65cqw;border-radius:99px;background:rgba(24,24,27,.12);cursor:pointer;outline:none;margin:1cqw 0}
        :is([data-theme='dark'] .rm-rtb,.rm-rtb[data-dark='true']) .rtb-scrub{background:rgba(255,255,255,.16)}
        .rtb-scrub::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:2.6cqw;height:2.6cqw;border-radius:50%;background:#E0311F;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.22);cursor:pointer}
        .rtb-scrub::-moz-range-thumb{width:2.6cqw;height:2.6cqw;border-radius:50%;background:#E0311F;border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.22);cursor:pointer}
        .rtb-bar{display:flex;align-items:center;justify-content:space-between;gap:1.6cqw;flex-wrap:nowrap}
        .rtb-actions{display:flex;gap:1cqw;flex-wrap:nowrap}
        .rtb-actions button{appearance:none;border:1px solid rgba(24,24,27,.16);background:rgba(255,255,255,.8);color:inherit;font-size:1.65cqw;font-weight:600;padding:.65cqw 1.6cqw;border-radius:99px;cursor:pointer;white-space:nowrap;transition:background 140ms ease,color 140ms ease}
        :is([data-theme='dark'] .rm-rtb,.rm-rtb[data-dark='true']) .rtb-actions button{border-color:rgba(255,255,255,.18);background:rgba(255,255,255,.06)}
        .rtb-actions button:hover{background:#18181B;color:#fff;border-color:#18181B}
        :is([data-theme='dark'] .rm-rtb,.rm-rtb[data-dark='true']) .rtb-actions button:hover{background:#F4F4F5;color:#111214}
        .rtb-formula{font:600 1.6cqw/1 ui-monospace,SFMono-Regular,monospace;opacity:.75;white-space:nowrap;font-variant-numeric:tabular-nums}
      `}</style>

      <div className="rtb-head">
        <div className="rtb-row">
          <div className="rtb-title">
            <span>{lang === "zh" ? "阅读温度" : "Reading Temperature"}</span>
            <span className="rtb-badge" style={{ backgroundColor: info.color }}>
              {lang === "zh" ? info.zh : info.en}
            </span>
          </div>
          <div className="rtb-lv" style={{ color: level === 4 ? "#E0311F" : undefined }}>
            Lv.{level} / 4
          </div>
        </div>
        <div className="rtb-cells" aria-label={lang === "zh" ? "五档温度刻度" : "5-tier temperature scale"}>
          {LEVELS.map((lv, i) => (
            <span
              key={i}
              className={"rtb-cell" + (i <= level ? " is-on" : "")}
              style={{ backgroundColor: i <= level ? lv.color : undefined }}
            />
          ))}
        </div>
        <div className="rtb-rail">
          <i style={{ width: `${Math.round(progress * 100)}%`, backgroundColor: info.color }} />
        </div>
      </div>

      <div
        ref={scrollRef}
        className="rtb-body"
        onScroll={(e) => {
          const el = e.currentTarget;
          const max = el.scrollHeight - el.clientHeight;
          setProgress(max <= 0 ? 1 : Math.min(1, Math.max(0, el.scrollTop / max)));
        }}
      >
        {SECTIONS.map((s) => (
          <div key={s.n} className="rtb-sec">
            <b>{s.n}</b>
            <p>{lang === "zh" ? s.zh : s.en}</p>
          </div>
        ))}
      </div>

      <div className="rtb-foot">
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round(progress * 100)}
          className="rtb-scrub"
          aria-label={lang === "zh" ? "阅读进度滑轨" : "Reading progress"}
          onChange={(e) => jumpTo(Number(e.target.value) / 100)}
        />
        <div className="rtb-bar">
          <div className="rtb-actions">
            <button type="button" onClick={() => jumpTo(0.96)}>
              {lang === "zh" ? "速览到底 96%" : "Skim 96%"}
            </button>
            <button type="button" onClick={() => setDwell((s) => Math.min(99, s + 4))}>
              {lang === "zh" ? "+4s 模拟沉浸" : "+4s Dwell"}
            </button>
            <button
              type="button"
              onClick={() => {
                setDwell(0);
                jumpTo(0);
              }}
            >
              {lang === "zh" ? "离开冷却" : "Cool Reset"}
            </button>
          </div>
          <span className="rtb-formula">
            {base} + {bonus} · {Math.round(progress * 100)}% · {dwell}s/{dwellTarget}s
          </span>
        </div>
      </div>
    </div>
  );
}
