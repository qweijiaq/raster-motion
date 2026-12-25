"use client";
import { usePull, useAfter } from "./wave-input";
import React, { useState } from "react";

const PAGES = [
  {
    no: "01",
    zh: "留白与秩序",
    en: "Margin & Order",
    noteZh: "每页保留宽阔边距，视线先落到标题再落到正文。",
    noteEn: "Generous margins let the eye settle on title before prose.",
  },
  {
    no: "02",
    zh: "节奏与比例",
    en: "Rhythm & Scale",
    noteZh: "行距与字号成倍关系，让长文翻阅依然轻松。",
    noteEn: "Proportional leading keeps long reading effortless.",
  },
  {
    no: "03",
    zh: "触感与回弹",
    en: "Weight & Return",
    noteZh: "装订环作为真实支点，每页翻转带轻微纸张阴影。",
    noteEn: "Coil rings anchor the hinge with subtle paper shading.",
  },
  {
    no: "04",
    zh: "克制与聚焦",
    en: "Restraint & Focus",
    noteZh: "只留一处朱红标记，提醒你当前翻到的章节。",
    noteEn: "A single vermilion mark anchors your place in the book.",
  },
];

export function SpiralNotebookFlipDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 560,
  depth = 18,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  depth?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const dark = sceneId === "night";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const [page, setPage] = useState(0);
  const [turn, setTurn] = useState<{ from: number; dir: number } | null>(null);
  const after = useAfter();
  function go(dir: number) {
    setTurn(reducedMotion ? null : { from: page, dir });
    setPage((v) => (v + dir + PAGES.length) % PAGES.length);
    after(() => setTurn(null), ms);
  }
  const current = PAGES[page];
  const gesture = usePull(
    (x) => {
      if (Math.abs(x) > 9) go(x < 0 ? 1 : -1);
    },
    () => go(1),
  );
  function sheet(leaf: typeof current) {
    return (
      <>
        <div>
          <div className="snf-k">
            <span>
              <b>{leaf.no}</b> / 04
            </span>
            <span>{cn ? "装订笔记" : "NOTEBOOK"}</span>
          </div>
          <div className="snf-title">{cn ? leaf.zh : leaf.en}</div>
          <div className="snf-note">{cn ? leaf.noteZh : leaf.noteEn}</div>
        </div>
        <div className="snf-lines">
          <div className="snf-bar" style={{ width: "92%" }} />
          <div className="snf-bar" style={{ width: "68%" }} />
        </div>
      </>
    );
  }

  return (
    <div
      className="rm-snf"
      data-craft="spiral-notebook-flip"
      data-wave=""
      data-still={reducedMotion}
      data-night={dark ? "true" : undefined}
      style={
        {
          "--snf-ms": ms + "ms",
          "--snf-p": `${depth * 4}cqw`,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-snf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-snf[data-night="true"],[data-theme="dark"] .rm-snf{background:#111112;color:#F4F4F5}
        .rm-snf *{box-sizing:border-box}
        .snf-book{position:relative;width:62cqw;height:44cqw;perspective:var(--snf-p)}
        .snf-stack{position:absolute;inset:0;transform:translate(1.4cqw,1.4cqw);background:#E4E4E7;border-radius:1.4cqw 2.6cqw 2.6cqw 1.4cqw;box-shadow:0 2cqw 4cqw rgba(0,0,0,.09)}
        .rm-snf[data-night="true"] .snf-stack,[data-theme="dark"] .rm-snf .snf-stack{background:#27272A;box-shadow:0 2.4cqw 4.5cqw rgba(0,0,0,.5)}
        .snf-page{position:absolute;inset:0;background:#FFFFFF;border-radius:1.2cqw 2.6cqw 2.6cqw 1.2cqw;border:0;padding:4.6cqw 5cqw 4.4cqw 9cqw;display:flex;flex-direction:column;justify-content:space-between;transform-origin:4% 50%;backface-visibility:hidden;box-shadow:0 .8cqw 2.4cqw rgba(0,0,0,.07)}
        .rm-snf[data-night="true"] .snf-page,[data-theme="dark"] .rm-snf .snf-page{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .snf-book{cursor:grab;perspective:calc(78cqw + var(--snf-p));touch-action:pan-y}
        .snf-turn{animation:snf-turn var(--snf-ms) cubic-bezier(.37,.03,.25,1) both}
        .snf-turn.back{animation-direction:reverse}
        @keyframes snf-turn{0%{transform:rotateY(0);filter:brightness(1)}45%{transform:rotateY(-51deg);filter:brightness(.91);box-shadow:2cqw 2cqw 4cqw #0002}100%{transform:rotateY(-107deg);filter:brightness(.77)}}
        .snf-rings{position:absolute;left:-2.2cqw;top:4.2cqw;bottom:4.2cqw;width:6.6cqw;display:flex;flex-direction:column;justify-content:space-between;z-index:5;pointer-events:none}
        .snf-ring{height:2.4cqw;border-radius:99px;border:.65cqw solid #3F3F46;background:linear-gradient(90deg,#71717A,#18181B);box-shadow:0 .25cqw .5cqw rgba(0,0,0,.25)}
        .snf-k{display:flex;justify-content:space-between;align-items:center;font-size:2.64cqw;color:var(--sub);letter-spacing:.08em}
        .snf-k b{color:#E0311F;font-weight:700}
        .snf-title{font-size:5.2cqw;font-weight:680;letter-spacing:-.04em;line-height:1.1;margin-top:1.4cqw}
        .snf-note{font-size:2.92cqw;line-height:1.6;color:#52525B;margin-top:1.8cqw}
        .rm-snf[data-night="true"] .snf-note,[data-theme="dark"] .rm-snf .snf-note{color:#A1A1AA}
        .snf-lines{display:flex;flex-direction:column;gap:1.1cqw;border-top:1px solid rgba(128,128,128,.16);padding-top:2cqw}
        .snf-bar{height:.5cqw;border-radius:99px;background:rgba(128,128,128,.18)}
        .snf-ctrl{display:flex;align-items:center;gap:2.2cqw}
        .snf-btn{min-height:8cqw;appearance:none;border:0;background:#FFFFFF;color:#18181B;font:inherit;font-size:2.76cqw;font-weight:600;padding:1cqw 2.4cqw;border-radius:2.35cqw;cursor:pointer;transition:transform 150ms var(--spring),background-color 150ms ease}
        .rm-snf[data-night="true"] .snf-btn,[data-theme="dark"] .rm-snf .snf-btn{background:#262629;color:#F4F4F5}
        .snf-btn:hover{background:#18181B;color:#FFFFFF}
        .rm-snf[data-night="true"] .snf-btn:hover,[data-theme="dark"] .rm-snf .snf-btn:hover{background:#F4F4F5;color:#18181B}
        .snf-btn:active{transform:scale(.94)}
        .snf-idx{font-size:2.76cqw;color:var(--sub);min-width:8cqw;text-align:center}
        @media(prefers-reduced-motion:reduce){.rm-snf *{transition:none!important}}
      .snf-btn{background:var(--paper);color:var(--ink);min-height:8cqw;padding-inline:3cqw}.snf-note{line-height:1.47}.snf-lines{margin-top:1cqw}
`}</style>
      <div className="snf-book" {...gesture.handlers}>
        <div className="snf-stack" aria-hidden />
        <div className="snf-page">
          {sheet(turn && turn.dir < 0 ? PAGES[turn.from] : current)}
        </div>
        {turn && (
          <div
            key={page}
            className={"snf-page snf-turn" + (turn.dir < 0 ? " back" : "")}
            aria-hidden
          >
            {sheet(turn.dir < 0 ? current : PAGES[turn.from])}
          </div>
        )}
        <div className="snf-rings" aria-hidden>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span key={i} className="snf-ring" />
          ))}
        </div>
      </div>
      <div className="snf-ctrl">
        <button
          type="button"
          className="snf-btn snf-prev"
          onClick={() => go(-1)}
        >
          {cn ? "← 上页" : "← Prev"}
        </button>
        <span className="snf-idx" aria-live="polite">
          {current.no} / 04
        </span>
        <button
          type="button"
          className="snf-btn snf-next"
          onClick={() => go(1)}
        >
          {cn ? "下页 →" : "Next →"}
        </button>
      </div>
    </div>
  );
}
