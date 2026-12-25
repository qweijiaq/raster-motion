"use client";
import React, { useState } from "react";

export function ListDetailMorphDemo({
  lang = "zh",
  sceneId = "light",
  duration = 380,
  travel = 22,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  travel?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));

  const items =
    lang === "zh"
      ? [
          {
            n: "01",
            t: "瑞士海报规范",
            d: "十二栏网格与左对齐排版的经典组合。",
          },
          { n: "02", t: "时间曲线手册", d: "用阻尼弹簧替代生硬的匀速位移。" },
          { n: "03", t: "触感物理原语", d: "让每次拖动与回弹都像真实材质。" },
        ]
      : [
          {
            n: "01",
            t: "Swiss Poster Spec",
            d: "Classic 12-column grid with crisp alignment.",
          },
          {
            n: "02",
            t: "Easing Handbook",
            d: "Replace linear moves with damped springs.",
          },
          {
            n: "03",
            t: "Tactile Primitives",
            d: "Make drags and rebounds feel physical.",
          },
        ];

  const [picked, setPicked] = useState<number | null>(null);

  return (
    <div
      className="rm-ldm"
      data-craft="list-detail-morph"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        {
          "--ldm-ms": `${ms}ms`,
          "--ldm-t": `${travel}px`,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-ldm{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-ldm[data-dark="true"],[data-theme="dark"] .rm-ldm{background:#111112;color:#F4F4F5}
        .rm-ldm *{box-sizing:border-box}
        .ldm-win{position:relative;width:66cqw;height:46cqw;border-radius:3.6cqw;background:#FFFFFF;box-shadow:var(--lift-shadow);overflow:hidden}
        .rm-ldm[data-dark="true"] .ldm-win,[data-theme="dark"] .rm-ldm .ldm-win{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .ldm-pane{position:absolute;inset:0;padding:3.6cqw 4cqw;transition:transform var(--ldm-ms) var(--settle),opacity calc(var(--ldm-ms) * .75) ease}
        .ldm-win[data-detail="true"] .ldm-list-pane{transform:translateX(calc(var(--ldm-t) * -1));opacity:0;pointer-events:none}
        .ldm-detail-pane{display:flex;flex-direction:column;justify-content:space-between;transform:translateX(var(--ldm-t));opacity:0;pointer-events:none}
        .ldm-win[data-detail="true"] .ldm-detail-pane{transform:none;opacity:1;pointer-events:auto}
        .ldm-row{appearance:none;border:0;border-bottom:1px solid rgba(128,128,128,.12);background:transparent;color:inherit;font:inherit;width:100%;height:12.8cqw;padding:0;display:flex;align-items:center;justify-content:space-between;cursor:pointer;text-align:left}
        .ldm-row:last-child{border-bottom:0}
        .ldm-row strong{font-size:3.09cqw;font-weight:620;display:flex;align-items:baseline;gap:2cqw}
        .ldm-row strong small{font-size:2.52cqw;opacity:.42;font-weight:600}
        .ldm-row span{opacity:.42;font-size:3.29cqw}
        .ldm-back{appearance:none;border:0;align-self:flex-start;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.64cqw;font-weight:600;padding:1.48cqw 2cqw;border-radius:99px;cursor:pointer}
        .ldm-dbody strong{display:block;font-size:3.8cqw;font-weight:680;letter-spacing:-.02em}
        .ldm-dbody p{margin:1.2cqw 0 0;font-size:2.84cqw;line-height:1.5;opacity:.62}
        .ldm-badge{font-size:2.52cqw;color:#E0311F;font-weight:650;letter-spacing:.12em}
        @media(prefers-reduced-motion:reduce){.rm-ldm *{transition:none!important}}
      `}</style>

      <div className="ldm-win" data-detail={picked !== null}>
        <div className="ldm-pane ldm-list-pane" inert={picked !== null}>
          {items.map((it, i) => (
            <button
              key={it.n}
              type="button"
              className="ldm-row"
              onClick={() => setPicked(i)}
            >
              <strong>
                <small>{it.n}</small>
                {it.t}
              </strong>
              <span aria-hidden>›</span>
            </button>
          ))}
        </div>

        <div className="ldm-pane ldm-detail-pane" inert={picked === null}>
          <button
            type="button"
            className="ldm-back"
            onClick={() => setPicked(null)}
          >
            {lang === "zh" ? "← 返回列表" : "← Back"}
          </button>
          <div className="ldm-dbody">
            <span className="ldm-badge">
              NO. {picked !== null ? items[picked].n : "01"}
            </span>
            <strong>{picked !== null ? items[picked].t : ""}</strong>
            <p>{picked !== null ? items[picked].d : ""}</p>
          </div>
          <div />
        </div>
      </div>
    </div>
  );
}
