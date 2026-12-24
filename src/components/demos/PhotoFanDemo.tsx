"use client";
import React, { useState } from "react";

export function PhotoFanDemo({
  lang = "en",
  sceneId = "alpine",
  duration = 540,
  spread = 17,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  spread?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const urban = sceneId === "city";
  const photos = urban
    ? ["tower", "museum", "home"]
    : ["glacier", "lake", "valley"];
  const names = urban
    ? lang === "zh"
      ? ["高楼", "展馆", "住宅"]
      : ["Tower", "Pavilion", "Interior"]
    : lang === "zh"
      ? ["暮光", "湖畔", "山谷"]
      : ["Dusk", "Stillwater", "Valley"];
  const [chosen, select] = useState<number | null>(null);
  const [point, aim] = useState<number | null>(null);
  const [focused, focus] = useState<number | null>(null);
  const active = point ?? focused ?? chosen;
  const ms = (reducedMotion ? 0 : duration) / speedScale;
  return (
    <div
      className="rm-fan"
      style={{ background: "var(--bg-stage,#fff)" }}
      onPointerLeave={() => aim(null)}
      onBlur={() => focus(null)}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          if (chosen !== null || point !== null) {
            e.stopPropagation();
            e.preventDefault();
          }
          select(null);
          focus(null);
          aim(null);
        }
      }}
    >
      <style>{`
 .rm-fan{container-type:inline-size;display:flex;justify-content:center;align-items:center;position:relative;aspect-ratio:4/3;width:100%;isolation:isolate;overflow:hidden}
 .rm-fan button{appearance:none;width:29cqw;height:62cqw;grid-template-columns:100%;display:grid;place-items:center;cursor:pointer;border:0;background:none;padding:0}
 .rm-fan .print-card{grid-area:1/1;position:relative;width:36cqw;aspect-ratio:.79;background:#fffdf7;padding:1.35cqw;box-sizing:border-box;box-shadow:0 3.2cqw 4cqw -1.3cqw #26211c63,0 .45cqw .7cqw #22191225,0 .05cqw .15cqw #0003;pointer-events:none;transform-origin:50% 86%;transition-property:transform,box-shadow,filter;transition-timing-function:cubic-bezier(.22,1,.36,1)}
 .rm-fan img{display:block;width:100%;height:86%;object-fit:cover;filter:saturate(.78) contrast(1.07)}
 .rm-fan small{display:flex;justify-content:space-between;color:#252529;margin-top:1.7cqw;font:500 2cqw/1.2 "Helvetica Neue",Arial,sans-serif}
 @media(prefers-reduced-motion:reduce){.rm-fan .print-card{transition:none!important}}
 `}</style>
      {photos.map((photo, i) => {
        const lifted = active === i;
        const x =
          (i - 1) * (active === null ? 14.5 : lifted ? 21 : 17) +
          (active === null || lifted ? 0 : Math.sign(i - active) * 4);
        return (
          <button
            key={photo}
            aria-pressed={chosen === i}
            aria-label={names[i]}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") aim(i);
            }}
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible")) focus(i);
            }}
            onClick={() => {
              select(chosen === i ? null : i);
              focus(null);
              aim(null);
            }}
          >
            <span
              className="print-card"
              style={{
                zIndex: lifted ? 4 : i === 1 ? 2 : 1,
                transitionDuration: ms * (lifted ? 0.82 : 0.94) + "ms",
                transform: `translate(${x - (i - 1) * 29}cqw,${lifted ? -1.4 : i === 1 ? -1 : 3}cqw) rotate(${lifted ? 0 : i === 1 ? -3 : (i - 1) * spread}deg) scale(${lifted ? 1.13 : active === null ? 1 : 0.9})`,
                boxShadow: lifted
                  ? "0 4.5cqw 5.6cqw -1.4cqw #26211c7a,0 .8cqw 1.1cqw #22191230,0 .05cqw .2cqw #0003"
                  : "0 3.2cqw 4cqw -1.3cqw #26211c63,0 .45cqw .7cqw #22191225,0 .05cqw .15cqw #0003",
                filter:
                  active !== null && !lifted ? "brightness(0.92)" : "brightness(1)",
              }}
            >
              <img
                src={"/plates/" + photo + ".jpg"}
                alt=""
                draggable={false}
                loading="lazy"
                decoding="async"
              />
              <small>
                {urban
                  ? ["Tower", "Pavilion", "Interior"][i]
                  : ["Glacier", "Stillwater", "Valley"][i]}
                <span>0{i + 1} / 03</span>
              </small>
            </span>
          </button>
        );
      })}
    </div>
  );
}
