"use client";
import React, { useState } from "react";

const GAPS = [
  { key: "base", zh: "基线", en: "Baseline", descZh: "让多列文字稳落同一条水平线", descEn: "locks text onto one horizon" },
  { key: "space", zh: "留白", en: "Space", descZh: "拉开组间亲密关系与呼吸感", descEn: "separates groups with calm air" },
  { key: "contrast", zh: "对比", en: "Contrast", descZh: "靠字重和色阶拉出主次层级", descEn: "builds hierarchy without clutter" },
];

export function ClozeRecallGapsDemo({
  lang = "zh",
  sceneId = "light",
  duration = 360,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [mask, setMask] = useState(1);
  const ms = reducedMotion
    ? 0
    : Math.round(
        (duration * 100) / Math.max(1, speed) / Math.max(0.1, speedScale),
      );
  const revealed = GAPS.filter((_, i) => !!(mask & (1 << i))).length;
  const allOpen = mask === 7;

  return (
    <div
      className="rm-crg"
      data-craft="cloze-recall-gaps"
      data-dark={sceneId === "dark" || undefined}
      data-still={reducedMotion}
      data-state={mask}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-crg{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        :is([data-theme='dark'] .rm-crg,.rm-crg[data-dark='true']){background:#111113;color:#F4F4F5}
        .crg-card{width:70cqw;padding:3.4cqw 3.8cqw;border-radius:2cqw;background:#fff;box-shadow:0 16px 34px -20px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08);display:grid;gap:2cqw}
        :is([data-theme='dark'] .rm-crg,.rm-crg[data-dark='true']) .crg-card{background:#1A1A1E;box-shadow:0 18px 36px -20px rgba(0,0,0,.68),inset 0 0 0 1px rgba(255,255,255,.1)}
        .crg-head{display:flex;justify-content:space-between;align-items:center;font:650 1.45cqw ui-monospace,monospace;color:#71717A}
        .crg-head strong{color:#E0311F}
        .crg-bar{height:.9cqw;border-radius:99px;background:rgba(24,24,27,.08);overflow:hidden}
        :is([data-theme='dark'] .rm-crg,.rm-crg[data-dark='true']) .crg-bar{background:rgba(255,255,255,.1)}
        .crg-bar i{display:block;height:100%;background:#E0311F;transition:width var(--ms) cubic-bezier(.22,1,.36,1)}
        .crg-row{display:grid;grid-template-columns:16cqw 1fr;gap:2.2cqw;align-items:center;font-size:1.95cqw}
        .crg-blank{appearance:none;border:1px dashed rgba(24,24,27,.26);background:rgba(24,24,27,.04);color:inherit;height:5.6cqw;border-radius:1.1cqw;font:700 1.95cqw inherit;cursor:pointer;transition:all var(--ms) cubic-bezier(.22,1,.36,1)}
        :is([data-theme='dark'] .rm-crg,.rm-crg[data-dark='true']) .crg-blank{border-color:rgba(255,255,255,.22);background:rgba(255,255,255,.06)}
        .crg-blank[aria-pressed='true']{background:#E0311F;border-color:#E0311F;border-style:solid;color:#fff}
        .crg-desc{color:#52525B;line-height:1.45}
        :is([data-theme='dark'] .rm-crg,.rm-crg[data-dark='true']) .crg-desc{color:#D4D4D8}
        .crg-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1cqw 3cqw;border-radius:99px;font-size:1.85cqw;font-weight:620;cursor:pointer;transition:transform 160ms ease}
        :is([data-theme='dark'] .rm-crg,.rm-crg[data-dark='true']) .crg-btn{background:#F4F4F5;color:#111113}
        .crg-btn:active{transform:scale(.95)}
      `}</style>

      <div className="crg-card">
        <div className="crg-head">
          <span>CLOZE RECALL · ACTIVE STUDY</span>
          <strong>{revealed} / {GAPS.length}</strong>
        </div>
        <div className="crg-bar" aria-hidden>
          <i style={{ width: `${(revealed / GAPS.length) * 100}%` }} />
        </div>
        {GAPS.map((g, i) => {
          const open = !!(mask & (1 << i));
          return (
            <div key={g.key} className="crg-row">
              <button
                type="button"
                className="crg-blank"
                aria-pressed={open}
                onClick={() => setMask((m) => m ^ (1 << i))}
              >
                {open ? (lang === "zh" ? g.zh : g.en) : "· · ·"}
              </button>
              <span className="crg-desc">{lang === "zh" ? g.descZh : g.descEn}</span>
            </div>
          );
        })}
      </div>

      <button type="button" className="crg-btn" onClick={() => setMask(allOpen ? 0 : 7)}>
        {allOpen ? (lang === "zh" ? "全部遮盖重练" : "Hide all") : lang === "zh" ? "全部揭晓" : "Reveal all"}
      </button>
    </div>
  );
}
