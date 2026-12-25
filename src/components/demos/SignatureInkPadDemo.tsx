"use client";
import React, { useState } from "react";

export function SignatureInkPadDemo({
  lang = "zh",
  sceneId = "ink",
  duration = 920,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ink = sceneId === "vermilion" ? "#E0311F" : "var(--ink)";
  const ms = reducedMotion
    ? 0
    : Math.max(
        180,
        Math.round((duration * 100) / Math.max(50, speed) / speedScale),
      );
  const sample =
    "M16 52 C28 12, 46 12, 44 48 C42 62, 68 20, 82 32 C92 40, 86 52, 104 42 C122 32, 134 14, 142 36 C148 52, 174 34, 206 38";
  const [lines, write] = useState([sample]);
  const [play, replay] = useState(0);
  const pointer = React.useRef<number | null>(null);
  const point = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return (
      Math.min(
        220,
        Math.max(0, ((e.clientX - r.left) / r.width) * 220),
      ).toFixed(1) +
      " " +
      Math.min(70, Math.max(0, ((e.clientY - r.top) / r.height) * 70)).toFixed(
        1,
      )
    );
  };
  function release(e: React.PointerEvent<SVGSVGElement>) {
    if (pointer.current === e.pointerId) pointer.current = null;
  }

  return (
    <div
      className="rm-sip"
      data-craft="signature-ink-pad"
      data-wave=""
      data-still={reducedMotion}
      style={{ "--sip-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-sip{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-sip{background:#111112;color:#F4F4F5}
        .rm-sip *{box-sizing:border-box}
        .sip-pad{width:68cqw;height:36cqw;background:#FFFFFF;border-radius:2.4cqw;border:0;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.09);padding:3.4cqw 4.4cqw;display:flex;flex-direction:column;justify-content:space-between}
        .sip-line{border-bottom:1px solid rgba(128,128,128,.28);height:20cqw;display:flex;align-items:center}
        .sip-path{stroke-dasharray:1;stroke-dashoffset:0;transition:stroke-dashoffset var(--sip-ms) var(--settle)}
        .sip-foot{display:flex;justify-content:space-between;font-size:2.6cqw;color:var(--sub);font-weight:600}
        .sip-btn{min-height:8cqw;appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.76cqw;font-weight:640;padding:1cqw 2.6cqw;border-radius:2.35cqw;cursor:pointer}
        [data-theme="dark"] .sip-btn{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-sip *{transition:none!important}}
      .sip-line svg{cursor:crosshair;touch-action:none}.sip-path[data-play=true]{animation:sip-draw var(--sip-ms) var(--settle) both}@keyframes sip-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}.sip-foot{color:var(--sub)}
.rm-sip .sip-pad{background:var(--paper)}
`}</style>
      <div className="sip-pad">
        <div className="sip-line">
          <svg
            viewBox="0 0 220 70"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            data-region=""
            role="img"
            aria-label={cn ? "在此手写" : "Draw here"}
            onPointerDown={(e) => {
              if (e.button !== 0 || !e.isPrimary) return;
              if (e.isTrusted) e.currentTarget.setPointerCapture(e.pointerId);
              pointer.current = e.pointerId;
              const line = "M" + point(e) + "l.1 0";
              replay(0);
              write((prev) =>
                prev[0] === sample ? [line] : [...prev.slice(-31), line],
              );
            }}
            onPointerMove={(e) => {
              if (e.pointerId !== pointer.current) return;
              const seg = "L" + point(e);
              write((prev) => [
                ...prev.slice(0, -1),
                prev[prev.length - 1] + seg,
              ]);
            }}
            onPointerUp={release}
            onPointerCancel={release}
            onLostPointerCapture={release}
          >
            {lines.map((d, i) => (
              <path
                className="sip-path"
                key={play + "-" + i}
                data-play={!!play}
                d={d}
                pathLength="1"
                fill="none"
                stroke={ink}
                strokeWidth="3.2"
                strokeLinejoin="round"
                strokeLinecap="round"
                style={{
                  animationDuration: ms / lines.length + "ms",
                  animationDelay: (ms * i) / lines.length + "ms",
                }}
              />
            ))}
          </svg>
        </div>
        <div className="sip-foot">
          <span>{cn ? "试写区" : "INK TEST"}</span>
          <span>{cn ? "仅在本页显示" : "LOCAL ONLY"}</span>
        </div>
      </div>
      <div className="wave-row">
        <button
          className="wave-key"
          type="button"
          disabled={!lines.length}
          onClick={() => {
            pointer.current = null;
            write([]);
            replay(0);
          }}
        >
          {cn ? "清空" : "Clear"}
        </button>
        <button
          className="sip-btn"
          type="button"
          onClick={() => {
            if (!lines.length) write([sample]);
            replay((n) => n + 1);
          }}
        >
          {lines.length
            ? cn
              ? "回放笔迹"
              : "Replay"
            : cn
              ? "示例笔迹"
              : "Example"}
        </button>
      </div>
    </div>
  );
}
