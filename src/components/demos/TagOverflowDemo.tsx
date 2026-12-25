"use client";
import React, { useState } from "react";

export function TagOverflowDemo({
  lang = "zh",
  sceneId = "light",
  duration = 360,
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

  const primary =
    lang === "zh" ? ["网格", "排版", "弹簧"] : ["Grid", "Type", "Spring"];
  const extra =
    lang === "zh"
      ? ["阻尼", "微交互", "空间", "无障碍"]
      : ["Damping", "Micro", "Depth", "A11y"];

  const [open, setOpen] = useState(false);

  return (
    <div
      className="rm-to"
      data-craft="tag-overflow"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--to-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-to{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-to[data-dark="true"],[data-theme="dark"] .rm-to{background:#111112;color:#F4F4F5}
        .rm-to *{box-sizing:border-box}
        .to-card{width:62cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4.6cqw 4.8cqw;box-shadow:var(--lift-shadow);display:flex;flex-direction:column;gap:2.6cqw}
        .rm-to[data-dark="true"] .to-card,[data-theme="dark"] .rm-to .to-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:var(--lift-shadow)}
        .to-head{display:flex;align-items:baseline;justify-content:space-between}
        .to-head strong{font-size:3.36cqw;font-weight:640}
        .to-head span{font-size:2.64cqw;opacity:.45;font-weight:520}
        .to-row{display:flex;flex-wrap:nowrap;align-items:center;gap:1.3cqw}
        .to-chip{font-size:2.8cqw;font-weight:560;padding:1.1cqw 2.4cqw;border-radius:99px;background:rgba(128,128,128,.1);white-space:nowrap}
        .to-more{appearance:none;border:0;font:inherit;font-size:2.76cqw;font-weight:640;padding:1.48cqw 2.2cqw;border-radius:99px;background:#E0311F;color:#FFFFFF;cursor:pointer;white-space:nowrap;transition:transform 140ms var(--settle),background-color 180ms ease}
        .to-more[aria-expanded="true"]{background:#18181B}
        .rm-to[data-dark="true"] .to-more[aria-expanded="true"],[data-theme="dark"] .rm-to .to-more[aria-expanded="true"]{background:#F4F4F5;color:#111112}
        .to-more:active{transform:scale(.94)}
        .to-collapse{display:grid;grid-template-rows:0fr;transition:grid-template-rows var(--to-ms) var(--settle)}
        .to-card[data-open="true"] .to-collapse{grid-template-rows:1fr}
        .to-inner{overflow:hidden}
        .to-extra{display:flex;flex-wrap:wrap;gap:1.3cqw;padding-top:1.4cqw}
        .to-extra .to-chip{transition:opacity var(--to-ms) ease,transform var(--to-ms) var(--settle)}
        .to-card[data-open="false"] .to-extra .to-chip{opacity:0;transform:translateY(1.4cqw) scale(.92)}
        @media(prefers-reduced-motion:reduce){.rm-to *{transition:none!important}}
      `}</style>

      <div className="to-card" data-open={open}>
        <div className="to-head">
          <strong>{lang === "zh" ? "主题标签" : "Topic Tags"}</strong>
          <span>
            {open
              ? lang === "zh"
                ? "7 项已展开"
                : "7 shown"
              : lang === "zh"
                ? "已收起 4 项"
                : "4 folded"}
          </span>
        </div>

        <div>
          <div className="to-row">
            {primary.map((t) => (
              <span key={t} className="to-chip">
                {t}
              </span>
            ))}
            <button
              type="button"
              className="to-more"
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? (lang === "zh" ? "收起" : "Less") : `+${extra.length}`}
            </button>
          </div>

          <div className="to-collapse">
            <div className="to-inner">
              <div className="to-extra">
                {extra.map((t, i) => (
                  <span
                    key={t}
                    className="to-chip"
                    style={{ transitionDelay: open ? `${i * stg}ms` : "0ms" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
