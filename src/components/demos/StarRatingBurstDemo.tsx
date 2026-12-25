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
  const ms = reducedMotion
    ? 0
    : Math.max(80, Math.round(duration / speedScale));
  const [score, setScore] = useState(4);
  const [over, preview] = useState(0);
  const shown = over || score;

  return (
    <div
      className="rm-srb"
      data-craft="star-rating-burst"
      data-wave=""
      data-still={reducedMotion}
      style={{ "--srb-ms": ms + "ms", "--srb-c": color } as React.CSSProperties}
    >
      <style>{`
        .rm-srb{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-srb{background:#111112;color:#F4F4F5}
        .rm-srb *{box-sizing:border-box}
        .srb-card{background:#FFFFFF;padding:3.8cqw 5cqw;border-radius:2.8cqw;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.09);border:0;display:flex;gap:1.8cqw}
        [data-theme="dark"] .srb-card{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .srb-star{appearance:none;border:0;background:transparent;padding:0;cursor:pointer;width:8.6cqw;height:8.6cqw;display:grid;place-items:center;transition:transform var(--srb-ms) cubic-bezier(.34,1.5,.64,1)}
        .srb-star:hover{transform:scale(1.18) rotate(-8deg)}
        .srb-star.is-on{transform:scale(1.06)}
        .srb-lbl{font-size:3.08cqw;font-weight:680}
        .srb-lbl b{color:var(--srb-c)}
        @media(prefers-reduced-motion:reduce){.rm-srb *{transition:none!important}}
      .srb-star path{transition:fill .12s ease}.srb-star[aria-pressed=true] svg{animation:srb-snap var(--srb-ms) var(--settle)}@keyframes srb-snap{40%{transform:scale(var(--peak)) rotate(-8deg)}}
`}</style>
      <div className="srb-card">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            className={`srb-star ${n <= shown ? "is-on" : ""}`}
            aria-pressed={score === n}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") preview(n);
            }}
            onPointerLeave={() => preview(0)}
            onFocus={(e) => {
              if (e.target.matches(":focus-visible")) preview(n);
            }}
            onBlur={() => preview(0)}
            onClick={() => {
              setScore(n);
              preview(0);
            }}
            aria-label={cn ? n + " 星" : n + (n === 1 ? " star" : " stars")}
            style={{ "--peak": 1 + overshoot / 100 } as React.CSSProperties}
          >
            <svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden>
              <path
                d="M12 2.4l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.2 6.2 20.3l1.1-6.5-4.7-4.6 6.5-.9L12 2.4z"
                fill={n <= shown ? color : "rgba(128,128,128,0.22)"}
              />
            </svg>
          </button>
        ))}
      </div>
      <div className="srb-lbl">
        <b>{shown}.0</b> · {cn ? LABELS_ZH[shown - 1] : LABELS_EN[shown - 1]}
      </div>
    </div>
  );
}
