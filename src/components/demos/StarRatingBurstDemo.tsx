"use client";
import React, { useState } from "react";

const LABELS_ZH = ["很差", "一般", "不错", "很好", "极佳"];
const LABELS_EN = ["Poor", "Fair", "Good", "Great", "Superb"];

export function StarRatingBurstDemo({
  lang = "zh",
  sceneId = "vermilion",
  duration = 320,
  overshoot = 22,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  overshoot?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const color = sceneId === "amber" ? "#D97706" : "#E0311F";
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const [score, setScore] = useState(4);
  void overshoot;

  return (
    <div className="rm-srb" style={{ "--srb-ms": ms + "ms", "--srb-c": color } as React.CSSProperties}>
      <style>{`
        .rm-srb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-srb{background:#111112;color:#F4F4F5}
        .rm-srb *{box-sizing:border-box}
        .srb-card{background:#FFFFFF;padding:3.8cqw 5cqw;border-radius:2.8cqw;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.09);border:1px solid rgba(0,0,0,.06);display:flex;gap:1.8cqw}
        [data-theme="dark"] .srb-card{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .srb-star{appearance:none;border:0;background:transparent;padding:0;cursor:pointer;width:8.6cqw;height:8.6cqw;display:grid;place-items:center;transition:transform var(--srb-ms) cubic-bezier(.34,1.5,.64,1)}
        .srb-star:hover{transform:scale(1.18) rotate(-8deg)}
        .srb-star.is-on{transform:scale(1.06)}
        .srb-lbl{font-size:2.6cqw;font-weight:680}
        .srb-lbl b{color:var(--srb-c)}
        @media(prefers-reduced-motion:reduce){.rm-srb *{transition:none!important}}
      `}</style>
      <div className="srb-card">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" className={`srb-star ${n <= score ? "is-on" : ""}`} onClick={() => setScore(n)} aria-label={`${n} stars`}>
            <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden>
              <path d="M12 2.4l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.2 6.2 20.3l1.1-6.5-4.7-4.6 6.5-.9L12 2.4z" fill={n <= score ? color : "rgba(128,128,128,0.22)"} />
            </svg>
          </button>
        ))}
      </div>
      <div className="srb-lbl"><b>{score}.0</b> · {cn ? LABELS_ZH[score - 1] : LABELS_EN[score - 1]}</div>
    </div>
  );
}
