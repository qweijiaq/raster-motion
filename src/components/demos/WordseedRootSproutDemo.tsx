"use client";
import React, { useState } from "react";

const WORDS = [
  {
    key: "insp",
    parts: [
      { t: "in", m: "进入", core: false },
      { t: "spira", m: "呼吸", core: true },
      { t: "tion", m: "名词", core: false },
    ],
    zh: "把新鲜空气与灵感吸进心里",
  },
  {
    key: "photo",
    parts: [
      { t: "photo", m: "光", core: true },
      { t: "graph", m: "书写", core: false },
      { t: "y", m: "技艺", core: false },
    ],
    zh: "用光线在底片上书写记忆",
  },
  {
    key: "arch",
    parts: [
      { t: "arch", m: "首要", core: false },
      { t: "tect", m: "建造", core: true },
      { t: "ure", m: "体系", core: false },
    ],
    zh: "以比例和结构统领空间秩序",
  },
];

export function WordseedRootSproutDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 380,
  gap = 14,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  gap?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [wIdx, setWIdx] = useState(0);
  const [split, setSplit] = useState(true);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const word = WORDS[wIdx];

  return (
    <div
      className="rm-wrs"
      data-craft="wordseed-root-sprout"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-wrs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;padding:5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;color:#18181B}
        :is([data-theme='dark'] .rm-wrs,.rm-wrs[data-dark='true']){background:#111113;color:#F4F4F5}
        .wrs-switch{display:flex;gap:1.4cqw}
        .wrs-switch button{appearance:none;border:1px solid rgba(24,24,27,.12);background:transparent;color:#71717A;padding:.55cqw 1.8cqw;border-radius:99px;font:600 1.6cqw ui-monospace,monospace;cursor:pointer;transition:all var(--ms) ease}
        :is([data-theme='dark'] .rm-wrs,.rm-wrs[data-dark='true']) .wrs-switch button{border-color:rgba(255,255,255,.14);color:#A1A1AA}
        .wrs-switch button[aria-pressed='true']{color:#18181B;background:#fff;border-color:rgba(24,24,27,.24)}
        :is([data-theme='dark'] .rm-wrs,.rm-wrs[data-dark='true']) .wrs-switch button[aria-pressed='true']{color:#111113;background:#F4F4F5;border-color:transparent}
        .wrs-word{display:flex;align-items:center;justify-content:center;transition:gap var(--ms) cubic-bezier(.34,1.3,.64,1)}
        .wrs-chip{display:flex;flex-direction:column;align-items:center;gap:.5cqw;padding:1.5cqw 2.8cqw;border-radius:1.4cqw;background:#fff;color:#18181B;box-shadow:0 10px 22px -14px rgba(0,0,0,.22),inset 0 0 0 1px rgba(24,24,27,.08);transition:transform var(--ms) cubic-bezier(.22,1,.36,1),border-radius var(--ms) ease}
        :is([data-theme='dark'] .rm-wrs,.rm-wrs[data-dark='true']) .wrs-chip{background:#1A1A1E;color:#F4F4F5;box-shadow:0 10px 24px -14px rgba(0,0,0,.65),inset 0 0 0 1px rgba(255,255,255,.1)}
        .wrs-chip b{font:700 3.6cqw ui-monospace,monospace;letter-spacing:-.02em}
        .wrs-chip small{font-size:1.5cqw;color:#71717A;max-height:var(--mh,3cqw);opacity:var(--mo,1);overflow:hidden;transition:max-height var(--ms) ease,opacity var(--ms) ease}
        .wrs-chip.is-core{background:#E0311F;color:#fff;box-shadow:0 12px 26px -14px rgba(224,49,31,.55)}
        .wrs-chip.is-core small{color:rgba(255,255,255,.85)}
        .wrs-branches{width:54cqw;height:4.2cqw;overflow:visible}
        .wrs-branches path{transition:stroke-dashoffset var(--ms) cubic-bezier(.22,1,.36,1),opacity var(--ms) ease}
        .wrs-story{width:62cqw;text-align:center;font-size:2.05cqw;line-height:1.55;font-weight:520;padding:1.4cqw 2.4cqw;border-radius:1.2cqw;background:rgba(24,24,27,.045);transition:opacity var(--ms) ease,transform var(--ms) cubic-bezier(.22,1,.36,1)}
        :is([data-theme='dark'] .rm-wrs,.rm-wrs[data-dark='true']) .wrs-story{background:rgba(255,255,255,.06)}
        .wrs-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1cqw 3cqw;border-radius:99px;font-size:1.95cqw;font-weight:620;cursor:pointer;transition:transform 160ms ease}
        :is([data-theme='dark'] .rm-wrs,.rm-wrs[data-dark='true']) .wrs-btn{background:#F4F4F5;color:#111113}
        .wrs-btn:active{transform:scale(.95)}
      `}</style>

      <div className="wrs-switch" role="group" aria-label={lang === "zh" ? "示例词" : "Word"}>
        {WORDS.map((w, i) => (
          <button
            key={w.key}
            type="button"
            aria-pressed={i === wIdx}
            onClick={() => {
              setWIdx(i);
              setSplit(true);
            }}
          >
            {w.parts.map((p) => p.t).join("")}
          </button>
        ))}
      </div>

      <div
        className="wrs-word"
        style={{ gap: split ? `${Math.max(1.8, gap * 0.19)}cqw` : "0cqw" }}
      >
        {word.parts.map((p, i) => (
          <div
            key={p.t}
            className={"wrs-chip" + (p.core ? " is-core" : "")}
            style={
              {
                "--mh": split ? "3cqw" : "0cqw",
                "--mo": split ? 1 : 0,
                borderRadius: split
                  ? "1.4cqw"
                  : i === 0
                    ? "1.4cqw 0 0 1.4cqw"
                    : i === word.parts.length - 1
                      ? "0 1.4cqw 1.4cqw 0"
                      : "0",
                transform: split && p.core ? "translateY(-.8cqw)" : "none",
              } as React.CSSProperties
            }
          >
            <b>{p.t}</b>
            <small>{p.m}</small>
          </div>
        ))}
      </div>

      <svg viewBox="0 0 120 20" className="wrs-branches" aria-hidden>
        {[20, 60, 100].map((x) => (
          <path
            key={x}
            d={`M ${x} 0 C ${x} 11, 60 9, 60 20`}
            fill="none"
            stroke="#E0311F"
            strokeWidth="1.2"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={split ? 0 : 1}
            opacity={split ? 0.6 : 0}
          />
        ))}
      </svg>

      <div
        className="wrs-story"
        style={{
          opacity: split ? 1 : 0.25,
          transform: split ? "translateY(0)" : "translateY(1.2cqw)",
        }}
      >
        {word.zh}
      </div>

      <button type="button" className="wrs-btn" onClick={() => setSplit((v) => !v)}>
        {split ? (lang === "zh" ? "合拢单词" : "Merge") : lang === "zh" ? "拆分词根" : "Split"}
      </button>
    </div>
  );
}
