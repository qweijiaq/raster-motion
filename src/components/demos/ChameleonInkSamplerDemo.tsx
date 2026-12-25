"use client";
import React, { useMemo, useRef, useState } from "react";

type RGB = [number, number, number];
type Zone = {
  id: string;
  zh: string;
  en: string;
  bg: string;
  seedFg: string;
  lines: string[];
  x: number;
  y: number;
};

const ZONES: Zone[] = [
  {
    id: "ide",
    zh: "IDE 暗灰",
    en: "IDE Dark",
    bg: "#1E1E24",
    seedFg: "#8B95A5",
    lines: ["const k = clamp(v, 0.7, 2.4)", "return { tx, ty, k }", "if (ratio >= floor) break"],
    x: 0.25,
    y: 0.26,
  },
  {
    id: "paper",
    zh: "暖纸文档",
    en: "Warm Paper",
    bg: "#F3EFE6",
    seedFg: "#7A7265",
    lines: ["第一章 · 静默的窗边", "光从东侧斜落纸背，", "字行间保留恰当呼吸。"],
    x: 0.75,
    y: 0.26,
  },
  {
    id: "term",
    zh: "终端墨绿",
    en: "Terminal",
    bg: "#14211C",
    seedFg: "#4C856B",
    lines: ["$ pnpm check:exports", "ok 373/373 strict TSX", "done in 2.41s"],
    x: 0.25,
    y: 0.74,
  },
  {
    id: "sheet",
    zh: "表格冷蓝",
    en: "Ledger",
    bg: "#EAF0F6",
    seedFg: "#6F88A0",
    lines: ["Q4  128.4  +4.2%", "AVG  96.8  +1.1%", "IDX   7.1  AAA"],
    x: 0.75,
    y: 0.74,
  },
];

function channels(hex: string): RGB {
  const rgb = parseInt(hex.slice(1), 16);
  return [rgb >> 16, (rgb >> 8) & 255, rgb & 255];
}

function hexCode(values: number[]): string {
  return (
    "#" +
    [0, 1, 2]
      .map((i) => Math.max(0, Math.min(255, Math.round(values[i]))).toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

function lum(hex: string): number {
  const [r, g, b] = channels(hex)
    .map((c) => c / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a: string, b: string): number {
  const x = lum(a);
  const y = lum(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** 精确复刻 moyu-desk/src/core/colors.ts 的 20 步线性插值收敛算法 */
function solveInk(bg: string, seedFg: string, floor: number) {
  const dark = contrastRatio(bg, "#FFFFFF") > contrastRatio(bg, "#000000");
  const end = dark ? 255 : 0;
  const seed = channels(seedFg);
  const rawRatio = contrastRatio(bg, seedFg);
  let steps = 0;
  let color = seedFg;
  for (let i = 0; i <= 20; i++) {
    steps = i;
    const candidate = hexCode(seed.map((c) => c + ((end - c) * i) / 20));
    color = candidate;
    if (contrastRatio(candidate, bg) >= floor) break;
  }
  const finalRatio = contrastRatio(bg, color);
  const accent = dark ? "#A7CBF0" : "#254965";
  const muted = hexCode(channels(color).map((c, idx) => c * 0.68 + channels(bg)[idx] * 0.32));
  return { dark, color, rawRatio, finalRatio, steps, accent, muted };
}

function sampleAt(nx: number, ny: number): Zone {
  if (nx < 0.5 && ny < 0.5) return ZONES[0];
  if (nx >= 0.5 && ny < 0.5) return ZONES[1];
  if (nx < 0.5 && ny >= 0.5) return ZONES[2];
  return ZONES[3];
}

export function ChameleonInkSamplerDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 360,
  contrastFloor = 7,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  contrastFloor?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [pos, setPos] = useState({ x: 0.25, y: 0.26 });
  const [dragging, setDragging] = useState(false);
  const [docked, setDocked] = useState(false);
  const padRef = useRef<HTMLDivElement>(null);

  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const zone = sampleAt(pos.x, pos.y);
  const solved = useMemo(
    () => solveInk(zone.bg, zone.seedFg, contrastFloor),
    [zone.bg, zone.seedFg, contrastFloor],
  );
  const grade = solved.finalRatio >= 7 ? "AAA" : solved.finalRatio >= 4.5 ? "AA" : "LOW";

  function movePointer(e: React.PointerEvent<HTMLDivElement>) {
    const el = padRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = Math.max(0.04, Math.min(0.96, (e.clientX - r.left) / r.width));
    const y = Math.max(0.06, Math.min(0.94, (e.clientY - r.top) / r.height));
    setPos({ x, y });
  }

  function onKey(e: React.KeyboardEvent<HTMLDivElement>) {
    const step = e.shiftKey ? 0.08 : 0.02;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPos((p) => ({ ...p, x: Math.max(0.04, p.x - step) }));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setPos((p) => ({ ...p, x: Math.min(0.96, p.x + step) }));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setPos((p) => ({ ...p, y: Math.max(0.06, p.y - step) }));
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setPos((p) => ({ ...p, y: Math.min(0.94, p.y + step) }));
    }
  }

  return (
    <div
      className="rm-cis"
      data-craft="chameleon-ink-sampler"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--settle": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-cis{container-type:inline-size;position:relative;width:100%;aspect-ratio:4/3;background:#EFEFEA;color:#18181B;display:flex;flex-direction:column;justify-content:space-between;padding:4cqw;gap:2.6cqw;overflow:hidden;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif}
        :is([data-theme='dark'] .rm-cis,.rm-cis[data-dark='true']){background:#111214;color:#F4F4F5}
        .cis-head{display:flex;align-items:center;justify-content:space-between;gap:2cqw}
        .cis-presets{display:flex;gap:1cqw;flex-wrap:nowrap}
        .cis-presets button{appearance:none;border:1px solid rgba(24,24,27,.14);background:rgba(255,255,255,.72);color:#18181B;font-size:1.75cqw;font-weight:600;padding:.7cqw 1.6cqw;border-radius:99px;cursor:pointer;display:inline-flex;align-items:center;gap:.8cqw;transition:background var(--settle) ease,border-color var(--settle) ease,color var(--settle) ease}
        :is([data-theme='dark'] .rm-cis,.rm-cis[data-dark='true']) .cis-presets button{border-color:rgba(255,255,255,.16);background:rgba(255,255,255,.06);color:#E4E4E7}
        .cis-presets button[aria-pressed='true']{background:#18181B;color:#fff;border-color:#18181B}
        :is([data-theme='dark'] .rm-cis,.rm-cis[data-dark='true']) .cis-presets button[aria-pressed='true']{background:#F4F4F5;color:#111214;border-color:#F4F4F5}
        .cis-sw{width:1.4cqw;height:1.4cqw;border-radius:50%;border:1px solid rgba(0,0,0,.18);flex:none}
        .cis-hide-btn{appearance:none;border:0;background:#E0311F;color:#fff;font-size:1.75cqw;font-weight:650;padding:.75cqw 2cqw;border-radius:99px;cursor:pointer;white-space:nowrap;transition:transform 140ms ease,opacity 140ms ease}
        .cis-hide-btn:hover{opacity:.9}
        .cis-hide-btn:active{transform:scale(.96)}
        .cis-stage{position:relative;flex:1;min-height:0;display:grid;grid-template-columns:1.12fr .88fr;gap:2.8cqw;align-items:stretch}
        .cis-pad{position:relative;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;border-radius:1.8cqw;overflow:hidden;border:1px solid rgba(24,24,27,.14);cursor:crosshair;touch-action:none;outline:none}
        :is([data-theme='dark'] .rm-cis,.rm-cis[data-dark='true']) .cis-pad{border-color:rgba(255,255,255,.16)}
        .cis-pad:focus-visible{box-shadow:0 0 0 2px #E0311F}
        .cis-tile{position:relative;padding:2.4cqw;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
        .cis-tile-label{font:600 1.6cqw/1.2 ui-monospace,SFMono-Regular,monospace;opacity:.62;letter-spacing:.04em}
        .cis-tile-lines{display:grid;gap:.8cqw;font:500 1.6cqw/1.3 ui-monospace,SFMono-Regular,monospace}
        .cis-reticle{position:absolute;width:6.8cqw;height:6.8cqw;border-radius:50%;transform:translate(-50%,-50%);pointer-events:none;border:2px solid #fff;box-shadow:0 0 0 1.5px rgba(0,0,0,.65),0 6px 16px -6px rgba(0,0,0,.45);display:grid;place-items:center;transition:transform 120ms ease}
        .cis-reticle.is-drag{transform:translate(-50%,-50%) scale(1.16)}
        .cis-reticle::before,.cis-reticle::after{content:"";position:absolute;background:rgba(255,255,255,.9);box-shadow:0 0 0 .5px rgba(0,0,0,.4)}
        .cis-reticle::before{width:1.8cqw;height:1px}
        .cis-reticle::after{width:1px;height:1.8cqw}
        .cis-reader-slot{position:relative;overflow:hidden;border-radius:1.8cqw;border:1px dashed rgba(24,24,27,.16)}
        :is([data-theme='dark'] .rm-cis,.rm-cis[data-dark='true']) .cis-reader-slot{border-color:rgba(255,255,255,.16)}
        .cis-reader{position:absolute;inset:0;padding:3cqw;display:flex;flex-direction:column;justify-content:space-between;border-radius:1.6cqw;transform:translateX(0);opacity:1;transition:transform var(--settle) cubic-bezier(.2,.82,.24,1),opacity var(--settle) ease,background-color var(--settle) ease,color var(--settle) ease}
        .cis-reader.is-docked{transform:translateX(-104%);opacity:0;pointer-events:none}
        .cis-r-top{display:flex;align-items:center;justify-content:space-between;font:600 1.6cqw/1 ui-monospace,SFMono-Regular,monospace;letter-spacing:.04em}
        .cis-r-body{display:grid;gap:1.2cqw}
        .cis-r-title{font-size:2.7cqw;font-weight:700;line-height:1.25}
        .cis-r-text{font-size:2.05cqw;line-height:1.6;margin:0}
        .cis-r-bar{height:1cqw;border-radius:99px;overflow:hidden;background:currentColor;opacity:.18}
        .cis-r-bar i{display:block;height:100%;width:62%;background:currentColor;opacity:1}
        .cis-anchor{position:absolute;left:0;top:50%;transform:translate(-66%,-50%);width:5.4cqw;height:11.6cqw;border:0;border-radius:0 3cqw 3cqw 0;background:#162B40;color:#F9FBFF;display:grid;place-items:center;padding:0;cursor:pointer;box-shadow:2px 4px 12px rgba(17,40,61,.26);opacity:0;pointer-events:none;transition:transform 180ms cubic-bezier(.2,.82,.24,1),background 160ms ease,opacity var(--settle) ease}
        .cis-anchor svg{opacity:0;width:2.4cqw;height:2.4cqw;transition:opacity 140ms ease}
        .cis-anchor.is-visible{opacity:1;pointer-events:auto}
        .cis-anchor.is-visible:hover,.cis-anchor.is-visible:focus-visible{transform:translate(0,-50%);background:#E0311F;outline:none}
        .cis-anchor.is-visible:hover svg,.cis-anchor.is-visible:focus-visible svg{opacity:1}
        .cis-dock-hint{position:absolute;inset:0;display:grid;place-items:center;font:600 1.75cqw/1.4 ui-monospace,SFMono-Regular,monospace;color:#71717A;opacity:0;pointer-events:none;text-align:center;padding:0 5cqw;transition:opacity var(--settle) ease}
        :is([data-theme='dark'] .rm-cis,.rm-cis[data-dark='true']) .cis-dock-hint{color:#A1A1AA}
        .cis-dock-hint.is-visible{opacity:1}
        .cis-foot{display:flex;align-items:center;justify-content:space-between;gap:2cqw;padding-top:1.8cqw;border-top:1px solid rgba(24,24,27,.1);font:600 1.75cqw/1.2 ui-monospace,SFMono-Regular,monospace;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-cis,.rm-cis[data-dark='true']) .cis-foot{border-color:rgba(255,255,255,.12)}
        .cis-metrics{display:flex;align-items:center;gap:2.2cqw;flex-wrap:nowrap}
        .cis-kv{display:inline-flex;align-items:center;gap:.8cqw;white-space:nowrap}
        .cis-chip{width:1.8cqw;height:1.8cqw;border-radius:.4cqw;border:1px solid rgba(0,0,0,.18);display:inline-block}
        .cis-grade{padding:.4cqw 1.2cqw;border-radius:99px;font-size:1.55cqw;font-weight:700;background:#18181B;color:#fff}
        .cis-grade.is-aaa{background:#15803D}
        .cis-grade.is-low{background:#E0311F}
        .cis-step{opacity:.72}
      `}</style>

      <div className="cis-head">
        <div className="cis-presets" role="group" aria-label={lang === "zh" ? "宿主采样区域" : "Host regions"}>
          {ZONES.map((z) => (
            <button
              key={z.id}
              type="button"
              aria-pressed={zone.id === z.id}
              onClick={() => setPos({ x: z.x, y: z.y })}
            >
              <span className="cis-sw" style={{ background: z.bg }} />
              {lang === "zh" ? z.zh : z.en}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="cis-hide-btn"
          aria-pressed={docked}
          onClick={() => setDocked((v) => !v)}
        >
          {docked ? (lang === "zh" ? "恢复窗口" : "Restore") : lang === "zh" ? "贴边潜伏" : "Dock Left"}
        </button>
      </div>

      <div className="cis-stage">
        <div
          ref={padRef}
          className="cis-pad"
          tabIndex={0}
          role="slider"
          aria-label={lang === "zh" ? "拖动十字准星取色" : "Drag reticle to sample"}
          aria-valuetext={`${lang === "zh" ? zone.zh : zone.en} ${zone.bg}`}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setDragging(true);
            movePointer(e);
          }}
          onPointerMove={(e) => {
            if (!dragging) return;
            movePointer(e);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          onKeyDown={onKey}
        >
          {ZONES.map((z) => (
            <div key={z.id} className="cis-tile" style={{ background: z.bg, color: z.seedFg }}>
              <span className="cis-tile-label">{z.bg}</span>
              <div className="cis-tile-lines">
                {z.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </div>
            </div>
          ))}
          <div
            className={"cis-reticle" + (dragging ? " is-drag" : "")}
            style={{ left: `${pos.x * 100}%`, top: `${pos.y * 100}%`, background: zone.bg }}
          />
        </div>

        <div className="cis-reader-slot">
          <div className={"cis-dock-hint" + (docked ? " is-visible" : "")}>
            {lang === "zh" ? "悬停左缘耳标\n点击瞬间还原" : "Hover left tab\nto restore card"}
          </div>
          <div
            className={"cis-reader" + (docked ? " is-docked" : "")}
            style={{ backgroundColor: zone.bg, color: solved.color }}
          >
            <div className="cis-r-top">
              <span>MOYU · {zone.id.toUpperCase()}</span>
              <span style={{ color: solved.muted }}>62.4%</span>
            </div>
            <div className="cis-r-body">
              <div className="cis-r-title">
                {lang === "zh" ? "风停了，湖面慢慢静下来" : "The wind rests on the lake"}
              </div>
              <p className="cis-r-text" style={{ color: solved.color }}>
                {lang === "zh"
                  ? "阅读窗不换皮，只采样宿主底色，再用 20 步收敛算出可读墨水。"
                  : "Sample host background, then converge ink in 20 linear steps."}
              </p>
            </div>
            <div className="cis-r-bar" style={{ color: solved.accent }}>
              <i />
            </div>
          </div>

          <button
            type="button"
            className={"cis-anchor" + (docked ? " is-visible" : "")}
            aria-label={lang === "zh" ? "从左缘恢复阅读窗" : "Restore docked reader"}
            onClick={() => setDocked(false)}
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 3l5 5-5 5" />
            </svg>
          </button>
        </div>
      </div>

      <div className="cis-foot">
        <div className="cis-metrics">
          <span className="cis-kv">
            <span className="cis-chip" style={{ background: zone.bg }} />
            {zone.bg}
          </span>
          <span className="cis-kv">
            <span className="cis-chip" style={{ background: solved.color }} />
            {solved.color}
          </span>
          <span className="cis-kv">
            {solved.rawRatio.toFixed(1)} → {solved.finalRatio.toFixed(1)}:1
          </span>
        </div>
        <div className="cis-metrics">
          <span className="cis-step">
            {solved.steps}/20 {lang === "zh" ? "步" : "st"} · ≥{contrastFloor}
          </span>
          <span
            className={
              "cis-grade" +
              (grade === "AAA" ? " is-aaa" : grade === "LOW" ? " is-low" : "")
            }
          >
            {grade}
          </span>
        </div>
      </div>
    </div>
  );
}
