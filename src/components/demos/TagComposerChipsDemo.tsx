"use client";
import React, { useState } from "react";

const ALL_TAGS = [
  { id: "grid", zh: "网格", en: "Grid" },
  { id: "motion", zh: "动效", en: "Motion" },
  { id: "type", zh: "排版", en: "Type" },
  { id: "color", zh: "色彩", en: "Color" },
  { id: "depth", zh: "景深", en: "Depth" },
  { id: "sound", zh: "声效", en: "Sound" },
];

export function TagComposerChipsDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 280,
  stagger = 24,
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
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const [picked, setPicked] = useState<string[]>(["grid", "motion", "type", "color"]);
  const [expanded, setExpanded] = useState(false);
  void sceneId;
  void stagger;

  function toggle(id: string) {
    setPicked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  const visible = expanded ? picked : picked.slice(0, 3);
  const rest = picked.length - visible.length;

  return (
    <div className="rm-tcc" style={{ "--tcc-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-tcc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-tcc{background:#111112;color:#F4F4F5}
        .rm-tcc *{box-sizing:border-box}
        .tcc-box{width:70cqw;background:#FFFFFF;border-radius:2.4cqw;border:1px solid rgba(0,0,0,.07);box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.09);padding:3.4cqw;display:flex;flex-wrap:wrap;gap:1.4cqw;align-items:center;min-height:14cqw}
        [data-theme="dark"] .tcc-box{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .tcc-chip{appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.1cqw;font-weight:620;padding:.9cqw 2.2cqw;border-radius:99px;cursor:pointer;transition:transform var(--tcc-ms) cubic-bezier(.34,1.4,.64,1)}
        [data-theme="dark"] .tcc-chip{background:#F4F4F5;color:#18181B}
        .tcc-chip.more{background:#E0311F;color:#FFFFFF}
        .tcc-pool{display:flex;flex-wrap:wrap;justify-content:center;gap:1.2cqw;width:70cqw}
        .tcc-add{appearance:none;border:1px solid rgba(128,128,128,.22);background:#FFFFFF;color:#18181B;font:inherit;font-size:2cqw;font-weight:600;padding:.8cqw 2cqw;border-radius:99px;cursor:pointer}
        [data-theme="dark"] .tcc-add{background:#27272A;color:#F4F4F5}
        .tcc-add.is-on{border-color:#E0311F;color:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-tcc *{transition:none!important}}
      `}</style>
      <div className="tcc-box">
        {visible.map((id) => {
          const t = ALL_TAGS.find((x) => x.id === id)!;
          return <button key={id} type="button" className="tcc-chip" onClick={() => toggle(id)}>{cn ? t.zh : t.en} ×</button>;
        })}
        {rest > 0 && <button type="button" className="tcc-chip more" onClick={() => setExpanded(true)}>+{rest}</button>}
        {expanded && picked.length > 3 && <button type="button" className="tcc-chip more" onClick={() => setExpanded(false)}>{cn ? "收起" : "Less"}</button>}
      </div>
      <div className="tcc-pool">
        {ALL_TAGS.map((t) => (
          <button key={t.id} type="button" className={`tcc-add ${picked.includes(t.id) ? "is-on" : ""}`} onClick={() => toggle(t.id)}>
            {cn ? t.zh : t.en}
          </button>
        ))}
      </div>
    </div>
  );
}
