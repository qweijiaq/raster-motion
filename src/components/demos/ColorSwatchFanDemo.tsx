"use client";
import React, { useState } from "react";

export function ColorSwatchFanDemo({
  lang = "zh",
  sceneId = "swiss",
  duration = 420,
  angle = 14,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  angle?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const neutral = sceneId === "neutral";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));

  const swatches = neutral
    ? [
        {
          hex: "#F4F4F5",
          name: lang === "zh" ? "瓷白" : "Porcelain",
          ink: "#18181B",
        },
        {
          hex: "#D4D4D8",
          name: lang === "zh" ? "雾灰" : "Mist",
          ink: "#18181B",
        },
        {
          hex: "#71717A",
          name: lang === "zh" ? "石板" : "Slate",
          ink: "#FFFFFF",
        },
        {
          hex: "#27272A",
          name: lang === "zh" ? "石墨" : "Graphite",
          ink: "#FFFFFF",
        },
        {
          hex: "#111112",
          name: lang === "zh" ? "曜黑" : "Obsidian",
          ink: "#FFFFFF",
        },
      ]
    : [
        {
          hex: "#E0311F",
          name: lang === "zh" ? "信号红" : "Vermilion",
          ink: "#FFFFFF",
        },
        {
          hex: "#F59E0B",
          name: lang === "zh" ? "琥珀" : "Amber",
          ink: "#18181B",
        },
        {
          hex: "#18181B",
          name: lang === "zh" ? "碳黑" : "Ink",
          ink: "#FFFFFF",
        },
        {
          hex: "#2563EB",
          name: lang === "zh" ? "群青" : "Cobalt",
          ink: "#FFFFFF",
        },
        {
          hex: "#FFFFFF",
          name: lang === "zh" ? "棉纸" : "Paper",
          ink: "#18181B",
        },
      ];

  const [open, setOpen] = useState(true);
  const [active, setActive] = useState(0);

  return (
    <div
      className="rm-csf"
      data-craft="color-swatch-fan"
      data-still={reducedMotion}
    >
      <style>{`
        .rm-csf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3.2cqw;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-csf{background:#111112;color:#F4F4F5}
        .rm-csf *{box-sizing:border-box}
        .csf-stage{position:relative;width:58cqw;height:40cqw;display:flex;align-items:flex-end;justify-content:center}
        .csf-blade{appearance:none;border:1px solid rgba(0,0,0,.08);padding:2.2cqw 2cqw;position:absolute;bottom:2cqw;left:50%;width:13.5cqw;height:33cqw;margin-left:-6.75cqw;border-radius:1.8cqw;transform-origin:50% 92%;cursor:pointer;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;box-shadow:0 1.4cqw 3.2cqw -1cqw rgba(0,0,0,.22);text-align:left}
        .csf-blade strong{font-size:2.44cqw;font-weight:650;letter-spacing:.03em;font-family:ui-monospace,SFMono-Regular,Menlo,monospace}
        .csf-blade span{font-size:2.48cqw;opacity:.82;font-weight:560}
        .csf-foot{display:flex;align-items:center;gap:2.4cqw;font-size:2.76cqw}
        .csf-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.64cqw;font-weight:580;padding:1.48cqw 2cqw;border-radius:99px;cursor:pointer;transition:background-color 160ms ease,transform 140ms ease}
        .csf-btn:hover{background:rgba(128,128,128,.2)}
        .csf-btn:active{transform:scale(.95)}
        @media(prefers-reduced-motion:reduce){.rm-csf *{transition:none!important}}
      `}</style>

      <div className="csf-stage">
        {swatches.map((sw, i) => {
          const mid = (swatches.length - 1) / 2;
          const rot = open ? (i - mid) * angle : (i - mid) * 1.6;
          const lift = i === active && open ? -3.4 : 0;
          return (
            <button
              key={sw.hex}
              type="button"
              className="csf-blade"
              aria-pressed={i === active}
              style={{
                background: sw.hex,
                color: sw.ink,
                zIndex: i === active ? 10 : i + 1,
                transform: `translateY(${lift}cqw) rotate(${rot.toFixed(1)}deg)`,
                transition: `transform ${ms}ms var(--settle), box-shadow ${ms}ms ease`,
              }}
              onClick={() => {
                setActive(i);
                setOpen(true);
              }}
            >
              <strong>{sw.hex}</strong>
              <span>{sw.name}</span>
            </button>
          );
        })}
      </div>

      <div className="csf-foot">
        <button
          type="button"
          className="csf-btn"
          onClick={() => setOpen((v) => !v)}
        >
          {open
            ? lang === "zh"
              ? "收起色扇"
              : "Collapse"
            : lang === "zh"
              ? "展开色扇"
              : "Fan out"}
        </button>
        <span style={{ opacity: 0.6, fontWeight: 560 }}>
          {swatches[active].name} · {swatches[active].hex}
        </span>
      </div>
    </div>
  );
}
