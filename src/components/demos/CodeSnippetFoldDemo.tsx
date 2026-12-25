"use client";
import React, { useState } from "react";

export function CodeSnippetFoldDemo({
  lang = "zh",
  sceneId = "dark",
  duration = 340,
  stagger = 20,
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
  const light = sceneId === "light";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const stg = reducedMotion ? 0 : Math.round(stagger / speedScale);

  const [open, setOpen] = useState(false);

  const midLines = [
    "  const stiffness = 280;",
    "  const damping = 28;",
    "  const mass = 1.0;",
    "  return { stiffness, damping, mass };",
  ];

  return (
    <div
      className="rm-csf2"
      data-craft="code-snippet-fold"
      data-still={reducedMotion}
      data-light={light}
      style={{ "--csf2-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-csf2{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
        .rm-csf2:not([data-light="true"]),[data-theme="dark"] .rm-csf2{background:#111112;color:#F4F4F5}
        .rm-csf2 *{box-sizing:border-box}
        .csf2-card{width:68cqw;background:#1C1C1F;color:#E4E4E7;border-radius:3.2cqw;padding:3.4cqw 4cqw;box-shadow:0 2.4cqw 5cqw -1.6cqw rgba(0,0,0,.5);font-size:2.72cqw;line-height:1.7}
        .rm-csf2[data-light="true"] .csf2-card{background:#FFFFFF;color:#18181B;border-color:rgba(0,0,0,.06);box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.12)}
        [data-theme="dark"] .rm-csf2 .csf2-card{background:#1C1C1F;color:#E4E4E7;box-shadow:0 2.4cqw 5cqw -1.6cqw rgba(0,0,0,.55),inset 0 0 0 1px rgba(255,255,255,.1)}
        .csf2-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:1.6cqw;font-family:-apple-system,BlinkMacSystemFont,sans-serif}
        .csf2-head span{font-size:2.52cqw;opacity:.68;font-weight:600;letter-spacing:.06em}
        .csf2-toggle{appearance:none;border:0;background:rgba(224,49,31,.16);color:#E0311F;font:inherit;font-size:2.52cqw;font-weight:640;padding:1.48cqw 1.5cqw;border-radius:99px;cursor:pointer}
        .csf2-fold{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--csf2-ms) var(--settle)}
        .csf2-card[data-open="true"] .csf2-fold{grid-template-rows:1fr}
        .csf2-inner{overflow:hidden}
        .csf2-line{transition:opacity var(--csf2-ms) ease,transform var(--csf2-ms) var(--settle);white-space:pre}
        .csf2-card[data-open="false"] .csf2-line{opacity:0;transform:translateY(.8cqw)}
        .csf2-dots{opacity:.42;cursor:pointer;padding:1.48cqw 0}
        .csf2-kw{color:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-csf2 *{transition:none!important}}
      `}</style>

      <div className="csf2-card" data-open={open}>
        <div className="csf2-head">
          <span>SPRING.TS</span>
          <button
            type="button"
            className="csf2-toggle"
            onClick={() => setOpen((v) => !v)}
          >
            {open
              ? lang === "zh"
                ? "折叠代码"
                : "Fold"
              : lang === "zh"
                ? "展开 4 行"
                : "Expand 4"}
          </button>
        </div>

        <div>
          <span className="csf2-kw">function</span> createSpring() {"{"}
        </div>

        {!open && (
          <div className="csf2-dots" onClick={() => setOpen(true)}>
            {"  ··· 4 lines hidden"}
          </div>
        )}

        <div className="csf2-fold">
          <div className="csf2-inner">
            {midLines.map((l, i) => (
              <div
                key={l}
                className="csf2-line"
                style={{ transitionDelay: open ? `${i * stg}ms` : "0ms" }}
              >
                {l}
              </div>
            ))}
          </div>
        </div>

        <div>{"}"}</div>
      </div>
    </div>
  );
}
