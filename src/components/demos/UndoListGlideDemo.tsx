"use client";
import React, { useState } from "react";

export function UndoListGlideDemo({
  lang = "zh",
  sceneId = "light",
  duration = 360,
  lift = 8,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  lift?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion ? 0 : Math.max(140, Math.round(duration / speedScale));

  const items =
    lang === "zh"
      ? [
          { id: 0, title: "瑞士网格规范.pdf", meta: "1.4 MB" },
          { id: 1, title: "动效曲线表.fig", meta: "3.2 MB" },
          { id: 2, title: "春季画册封面.png", meta: "5.8 MB" },
        ]
      : [
          { id: 0, title: "swiss-grid-spec.pdf", meta: "1.4 MB" },
          { id: 1, title: "motion-curves.fig", meta: "3.2 MB" },
          { id: 2, title: "spring-cover.png", meta: "5.8 MB" },
        ];

  const [removed, setRemoved] = useState<number[]>([]);
  const lastRemoved = removed.length > 0 ? items[removed[removed.length - 1]] : null;

  return (
    <div
      className="rm-ulg"
      data-dark={dark}
      style={{ "--ulg-ms": `${ms}ms`, "--ulg-lift": `${lift}px` } as React.CSSProperties}
    >
      <style>{`
        .rm-ulg{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;padding:4.5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-ulg[data-dark="true"],[data-theme="dark"] .rm-ulg{background:#111112;color:#F4F4F5}
        .rm-ulg *{box-sizing:border-box}
        .ulg-card{width:66cqw;background:#FFFFFF;border:1px solid rgba(0,0,0,.055);border-radius:3.4cqw;padding:1.4cqw 2.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.11),0 .4cqw 1cqw rgba(0,0,0,.04);display:flex;flex-direction:column}
        .rm-ulg[data-dark="true"] .ulg-card,[data-theme="dark"] .rm-ulg .ulg-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.4cqw 5cqw -1.6cqw rgba(0,0,0,.55)}
        .ulg-row{display:grid;grid-template-rows:1fr;transition:grid-template-rows var(--ulg-ms) cubic-bezier(.22,1,.36,1),opacity calc(var(--ulg-ms) * .75) ease}
        .ulg-row[data-out="true"]{grid-template-rows:0fr;opacity:0;pointer-events:none}
        .ulg-inner{overflow:hidden}
        .ulg-item{height:9.4cqw;display:flex;align-items:center;justify-content:space-between;gap:2cqw;border-bottom:1px solid rgba(128,128,128,.12);padding:0 1cqw}
        .ulg-row:last-child .ulg-item{border-bottom:0}
        .ulg-name{font-size:2.35cqw;font-weight:580;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .ulg-right{display:flex;align-items:center;gap:1.8cqw;flex:none}
        .ulg-meta{font-size:1.95cqw;opacity:.45;font-weight:520}
        .ulg-del{appearance:none;border:0;width:5.4cqw;height:5.4cqw;border-radius:50%;background:rgba(128,128,128,.1);color:inherit;font-size:2.4cqw;line-height:1;cursor:pointer;display:grid;place-items:center;transition:background-color 160ms ease,color 160ms ease,transform 140ms ease}
        .ulg-del:hover{background:#E0311F;color:#FFFFFF}
        .ulg-del:active{transform:scale(.9)}
        .ulg-toast{height:7.6cqw;padding:0 2.8cqw;border-radius:99px;background:#18181B;color:#FFFFFF;display:flex;align-items:center;gap:2.6cqw;font-size:2.1cqw;box-shadow:0 1.4cqw 3.2cqw -0.8cqw rgba(0,0,0,.28);transition:transform var(--ulg-ms) cubic-bezier(.22,1,.36,1),opacity var(--ulg-ms) ease}
        .rm-ulg[data-dark="true"] .ulg-toast,[data-theme="dark"] .rm-ulg .ulg-toast{background:#F4F4F5;color:#111112}
        .ulg-toast[data-show="false"]{opacity:0;transform:translateY(var(--ulg-lift)) scale(.94);pointer-events:none}
        .ulg-undo{appearance:none;border:0;background:transparent;color:#E0311F;font:inherit;font-weight:660;cursor:pointer;padding:.4cqw .8cqw}
        @media(prefers-reduced-motion:reduce){.rm-ulg *{transition:none!important}}
      `}</style>

      <div className="ulg-card">
        {items.map((item) => {
          const isOut = removed.includes(item.id);
          return (
            <div key={item.id} className="ulg-row" data-out={isOut}>
              <div className="ulg-inner">
                <div className="ulg-item">
                  <span className="ulg-name">{item.title}</span>
                  <div className="ulg-right">
                    <span className="ulg-meta">{item.meta}</span>
                    <button
                      type="button"
                      className="ulg-del"
                      aria-label={lang === "zh" ? `移走 ${item.title}` : `Remove ${item.title}`}
                      onClick={() => setRemoved((prev) => [...prev, item.id])}
                    >
                      ×
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="ulg-toast" data-show={!!lastRemoved} aria-live="polite">
        <span>
          {lastRemoved
            ? lang === "zh"
              ? `已移走 1 项`
              : `Removed 1 item`
            : "\u00A0"}
        </span>
        <button
          type="button"
          className="ulg-undo"
          onClick={() => setRemoved((prev) => prev.slice(0, -1))}
        >
          {lang === "zh" ? "撤销" : "Undo"}
        </button>
      </div>
    </div>
  );
}
