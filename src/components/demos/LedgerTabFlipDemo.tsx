"use client";
import React, { useState } from "react";

const TABS = [
  { no: "01", key: "Q1", zh: "第一季度", en: "Quarter 1", amount: "¥ 42,800", items: ["印刷打样 · 12 单", "字库授权 · 4 项"] },
  { no: "02", key: "Q2", zh: "第二季度", en: "Quarter 2", amount: "¥ 58,420", items: ["展板制作 · 9 套", "摄影棚租 · 6 次"] },
  { no: "03", key: "Q3", zh: "第三季度", en: "Quarter 3", amount: "¥ 64,150", items: ["装帧精印 · 18 批", "纸样采购 · 11 项"] },
  { no: "04", key: "Q4", zh: "第四季度", en: "Quarter 4", amount: "¥ 79,600", items: ["年册出版 · 1 套", "巡展物流 · 5 线"] },
];

export function LedgerTabFlipDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 380,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const cur = TABS[idx];

  return (
    <div
      className="rm-ltf"
      data-craft="ledger-tab-flip"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        @keyframes ltf-turn{from{transform:rotateX(-14deg) translateY(3px);opacity:.4}to{transform:rotateX(0) translateY(0);opacity:1}}
        .rm-ltf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums;perspective:900px}
        :is([data-theme='dark'] .rm-ltf,.rm-ltf[data-dark='true']){background:#111113;color:#F4F4F5}
        .ltf-folder{width:68cqw;display:flex;flex-direction:column}
        .ltf-tabs{display:flex;gap:1cqw;padding-left:2.4cqw}
        .ltf-tab{appearance:none;border:0;border-radius:1.4cqw 1.4cqw 0 0;padding:1.2cqw 2.4cqw 1cqw;background:rgba(24,24,27,.08);color:#52525B;font:650 1.65cqw ui-monospace,monospace;cursor:pointer;transform:translateY(.5cqw);transition:transform var(--ms) cubic-bezier(.22,1,.36,1),background var(--ms) ease,color var(--ms) ease}
        :is([data-theme='dark'] .rm-ltf,.rm-ltf[data-dark='true']) .ltf-tab{background:rgba(255,255,255,.08);color:#A1A1AA}
        .ltf-tab[aria-pressed='true']{background:#fff;color:#E0311F;transform:translateY(0);box-shadow:0 -4px 12px -6px rgba(0,0,0,.16),inset 0 1px 0 rgba(24,24,27,.08)}
        :is([data-theme='dark'] .rm-ltf,.rm-ltf[data-dark='true']) .ltf-tab[aria-pressed='true']{background:#1A1A1E;color:#F4F4F5;box-shadow:0 -4px 12px -6px rgba(0,0,0,.6),inset 0 2px 0 #E0311F}
        .ltf-sheet-wrap{position:relative}
        .ltf-stack-1,.ltf-stack-2{position:absolute;left:1.2cqw;right:1.2cqw;bottom:-1.4cqw;height:4cqw;border-radius:0 0 1.6cqw 1.6cqw;background:#e7e5e0;box-shadow:0 6px 14px -10px rgba(0,0,0,.22);z-index:0}
        .ltf-stack-2{left:2.4cqw;right:2.4cqw;bottom:-2.6cqw;background:#dcdad3}
        :is([data-theme='dark'] .rm-ltf,.rm-ltf[data-dark='true']) .ltf-stack-1{background:#151518}
        :is([data-theme='dark'] .rm-ltf,.rm-ltf[data-dark='true']) .ltf-stack-2{background:#121215}
        .ltf-sheet{position:relative;z-index:2;background:#fff;border-radius:1.8cqw;padding:3.8cqw 4.2cqw;box-shadow:0 18px 34px -20px rgba(0,0,0,.24),inset 0 0 0 1px rgba(24,24,27,.08);transform-origin:50% 0%;animation:ltf-turn var(--ms) cubic-bezier(.22,1,.36,1) both;display:grid;gap:2.2cqw}
        :is([data-theme='dark'] .rm-ltf,.rm-ltf[data-dark='true']) .ltf-sheet{background:#1A1A1E;box-shadow:0 18px 36px -20px rgba(0,0,0,.7),inset 0 0 0 1px rgba(255,255,255,.1)}
        .ltf-head{display:flex;justify-content:space-between;align-items:baseline;border-bottom:1px solid rgba(24,24,27,.09);padding-bottom:1.6cqw}
        :is([data-theme='dark'] .rm-ltf,.rm-ltf[data-dark='true']) .ltf-head{border-color:rgba(255,255,255,.1)}
        .ltf-head small{font:650 1.45cqw ui-monospace,monospace;letter-spacing:.08em;color:#E0311F}
        .ltf-head h4{margin:0;font-size:2.8cqw;letter-spacing:-.025em}
        .ltf-head strong{font:700 2.7cqw ui-monospace,monospace}
        .ltf-list{display:grid;gap:1.2cqw}
        .ltf-item{display:flex;justify-content:space-between;align-items:center;padding:1.4cqw 2cqw;border-radius:1cqw;background:rgba(24,24,27,.035);font-size:1.95cqw}
        :is([data-theme='dark'] .rm-ltf,.rm-ltf[data-dark='true']) .ltf-item{background:rgba(255,255,255,.05)}
        .ltf-item small{font:600 1.4cqw ui-monospace,monospace;color:#71717A}
      `}</style>

      <div className="ltf-folder">
        <div className="ltf-tabs" role="tablist" aria-label={lang === "zh" ? "账本季度" : "Ledger quarter"}>
          {TABS.map((t, i) => (
            <button
              key={t.key}
              type="button"
              role="tab"
              className="ltf-tab"
              aria-selected={i === idx}
              aria-pressed={i === idx}
              onClick={() => setIdx(i)}
            >
              {t.key}
            </button>
          ))}
        </div>
        <div className="ltf-sheet-wrap">
          <div className="ltf-stack-2" aria-hidden />
          <div className="ltf-stack-1" aria-hidden />
          <article key={cur.key} className="ltf-sheet">
            <div className="ltf-head">
              <div>
                <small>LEDGER · {cur.no} / 04</small>
                <h4>{lang === "zh" ? cur.zh : cur.en}</h4>
              </div>
              <strong>{cur.amount}</strong>
            </div>
            <div className="ltf-list">
              {cur.items.map((item, k) => (
                <div key={item} className="ltf-item">
                  <span>{item}</span>
                  <small>#{cur.key}-0{k + 1}</small>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
