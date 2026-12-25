"use client";
import React, { useState } from "react";
export function WordseedRootSproutDemo({ sceneId="studio", lang="zh", duration=360, gap=14, speedScale=1, reducedMotion=false }: { lang?: "en"|"zh"; sceneId?: string; duration?: number; gap?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const [split, setSplit] = useState(true);
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  return (<div className="rm-wrs" data-craft="wordseed-root-sprout" data-still={reducedMotion} data-dark={sceneId==="dark"||undefined} lang={lang} style={{ "--ms": ms+"ms" } as React.CSSProperties}>
    <style>{".rm-wrs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.6cqw;padding:5cqw;user-select:none;font-family:-apple-system,sans-serif}:is([data-theme='dark'] .rm-wrs,.rm-wrs[data-dark='true']){background:#111112;color:#F4F4F5}.wrs-word{display:flex;align-items:center;transition:gap var(--ms) cubic-bezier(.22,1,.36,1)}.wrs-word span{padding:1.4cqw 2.4cqw;border-radius:1.2cqw;font:700 3.4cqw ui-monospace,monospace;background:#fff;color:#18181B;box-shadow:0 8px 18px -12px rgba(0,0,0,.18)}.wrs-word .is-core{background:#E0311F;color:#fff}.wrs-story{width:54cqw;text-align:center;font-size:2cqw;line-height:1.55;opacity:.8;transition:opacity var(--ms) ease,transform var(--ms) ease}.wrs-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1cqw 3cqw;border-radius:99px;font-size:2cqw;font-weight:620;cursor:pointer}"}</style>
    <div className="wrs-word" style={{ gap: split ? `${gap*0.18}cqw` : "0cqw" }}><span>in</span><span className="is-core">spira</span><span>tion</span></div>
    <div className="wrs-story" style={{ opacity: split ? 1 : 0.2, transform: split ? "translateY(0)" : "translateY(1.2cqw)" }}>in（进入） + spira（呼吸） + tion（名词）→ 把灵感吸进心里</div>
    <button type="button" className="wrs-btn" onClick={()=>setSplit(v=>!v)}>{split?"合拢单词":"拆分词根"}</button>
  </div>);
}
