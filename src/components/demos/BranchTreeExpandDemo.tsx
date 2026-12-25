"use client";
import React, { useState } from "react";

export function BranchTreeExpandDemo({
  lang = "zh",
  sceneId = "light",
  duration = 340,
  stagger = 32,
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
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const stg = reducedMotion ? 0 : Math.round(stagger / speedScale);
  const [open, setOpen] = useState(true);
  const kids =
    lang === "zh"
      ? ["grid.css", "spring.ts", "tokens.json"]
      : ["grid.css", "spring.ts", "tokens.json"];
  return (
    <div
      className="rm-bte"
      data-craft="branch-tree-expand"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--bte-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-bte{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
        .rm-bte[data-dark="true"],[data-theme="dark"] .rm-bte{background:#111112;color:#F4F4F5}
        .rm-bte *{box-sizing:border-box}
        .bte-card{width:56cqw;background:#FFFFFF;border-radius:3.4cqw;padding:3.6cqw 4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11);font-size:2.88cqw}
        .rm-bte[data-dark="true"] .bte-card,[data-theme="dark"] .rm-bte .bte-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .bte-root{appearance:none;border:0;background:transparent;color:inherit;font:inherit;font-weight:700;display:flex;align-items:center;gap:1.4cqw;cursor:pointer;padding:1.48cqw 0}
        .bte-caret{color:#E0311F;transition:transform var(--bte-ms) var(--settle);display:inline-block}
        .bte-card[data-o="true"] .bte-caret{transform:rotate(90deg)}
        .bte-kids{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--bte-ms) var(--settle)}
        .bte-card[data-o="true"] .bte-kids{grid-template-rows:1fr}
        .bte-inner{overflow:hidden;padding-left:2.8cqw;border-left:1.5px solid rgba(128,128,128,.2);margin-left:1cqw}
        .bte-file{padding:1cqw 0;opacity:.68;transition:opacity var(--bte-ms) ease,transform var(--bte-ms) var(--settle)}
        .bte-card[data-o="false"] .bte-file{opacity:0;transform:translateX(-1cqw)}
        @media(prefers-reduced-motion:reduce){.rm-bte *{transition:none!important}}
      `}</style>
      <div className="bte-card" data-o={open}>
        <button
          type="button"
          className="bte-root"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="bte-caret" aria-hidden>
            ›
          </span>
          <span>design-system/</span>
        </button>
        <div className="bte-kids">
          <div className="bte-inner">
            {kids.map((k, i) => (
              <div
                key={k}
                className="bte-file"
                style={{ transitionDelay: open ? `${i * stg}ms` : "0ms" }}
              >
                {k}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
