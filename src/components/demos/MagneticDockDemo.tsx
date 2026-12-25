"use client";
import React, { useRef, useState } from "react";

const TOOLS = [
  {
    id: "grid",
    label: { zh: "网格", en: "Grid" },
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
      >
        <rect x="4" y="4" width="6.5" height="6.5" rx="1.4" />
        <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.4" />
        <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.4" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.4" />
      </svg>
    ),
  },
  {
    id: "pen",
    label: { zh: "钢笔", en: "Pen" },
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <circle cx="11" cy="11" r="1.5" />
      </svg>
    ),
  },
  {
    id: "crop",
    label: { zh: "裁切", en: "Crop" },
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M6 2v14a2 2 0 0 0 2 2h14" />
        <path d="M18 22V8a2 2 0 0 0-2-2H2" />
      </svg>
    ),
  },
  {
    id: "layers",
    label: { zh: "图层", en: "Layers" },
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3l9 4.5-9 4.5-9-4.5L12 3z" />
        <path d="M3 12l9 4.5 9-4.5" />
        <path d="M3 16.5L12 21l9-4.5" />
      </svg>
    ),
  },
  {
    id: "ruler",
    label: { zh: "标尺", en: "Ruler" },
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="8" width="18" height="8" rx="1.5" />
        <path d="M7 8v3M11 8v4.5M15 8v3M19 8v4.5" />
      </svg>
    ),
  },
  {
    id: "export",
    label: { zh: "导出", en: "Export" },
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 15V4" />
        <path d="M7.5 8.5L12 4l4.5 4.5" />
        <path d="M4 17v2a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-2" />
      </svg>
    ),
  },
] as const;

export function MagneticDockDemo({
  lang = "zh",
  sceneId = "light",
  duration = 320,
  boost = 46,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  boost?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const [pointerIdx, setPointerIdx] = useState<number | null>(null);
  const [selected, setSelected] = useState(0);
  const dockRef = useRef<HTMLDivElement>(null);

  const maxAmp = reducedMotion ? 0 : boost / 100;
  const activeIndex = pointerIdx !== null ? Math.round(pointerIdx) : selected;
  const clampedLabelIdx = Math.max(0, Math.min(TOOLS.length - 1, activeIndex));

  return (
    <div
      className="rm-md"
      data-craft="magnetic-dock"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--md-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-md{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.6cqw;padding:6cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-md[data-dark="true"]{background:#111112;color:#F4F4F5}
        .rm-md *{box-sizing:border-box}
        .md-caption{font-size:3.21cqw;font-weight:560;letter-spacing:-.01em;height:3.6cqw;display:grid;place-items:center;color:#52525B;transition:opacity 180ms ease}
        .rm-md[data-dark="true"] .md-caption{color:#A1A1AA}
        .md-dock{display:flex;align-items:flex-end;gap:1.6cqw;padding:2.2cqw 3cqw 2.4cqw;border-radius:4.4cqw;background:rgba(255,255,255,.92);box-shadow:0 2.4cqw 5cqw -1.8cqw rgba(0,0,0,.14),0 .4cqw 1cqw rgba(0,0,0,.04);backdrop-filter:blur(12px);height:16.5cqw}
        .rm-md[data-dark="true"] .md-dock{background:rgba(30,30,32,.92);border-color:rgba(255,255,255,.09);box-shadow:0 2.6cqw 5.5cqw -1.6cqw rgba(0,0,0,.6)}
        .md-item{appearance:none;border:0;padding:0;position:relative;width:10cqw;height:10cqw;border-radius:2.4cqw;background:#F4F4F5;color:#18181B;display:grid;place-items:center;cursor:pointer;transform-origin:50% 100%;transition:transform var(--md-ms) var(--settle),background-color 180ms ease,color 180ms ease,box-shadow var(--md-ms) var(--settle)}
        .rm-md[data-dark="true"] .md-item{background:#2A2A2D;color:#E4E4E7}
        .md-item svg{width:4.8cqw;height:4.8cqw}
        .md-item[aria-pressed="true"]{background:#18181B;color:#FFFFFF}
        .rm-md[data-dark="true"] .md-item[aria-pressed="true"]{background:#F4F4F5;color:#111112}
        .md-dot{position:absolute;bottom:-1.45cqw;width:.85cqw;height:.85cqw;border-radius:50%;background:#18181B;opacity:0;transform:scale(.4);transition:opacity 180ms ease,transform 220ms cubic-bezier(.34,1.45,.64,1)}
        .rm-md[data-dark="true"] .md-dot{background:#F4F4F5}
        .md-item[aria-pressed="true"] .md-dot{opacity:1;transform:scale(1)}
        @media(prefers-reduced-motion:reduce){.rm-md *{transition:none!important}}
      `}</style>

      <div className="md-caption" aria-live="polite">
        <span key={clampedLabelIdx}>{TOOLS[clampedLabelIdx].label[lang]}</span>
      </div>

      <div
        ref={dockRef}
        className="md-dock"
        role="group"
        aria-label={lang === "zh" ? "工具坞" : "Tool dock"}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse" || !dockRef.current) return;
          const r = dockRef.current.getBoundingClientRect();
          const pad = r.width * 0.06;
          const inner = Math.max(1, r.width - pad * 2);
          const norm =
            ((e.clientX - r.left - pad) / inner) * (TOOLS.length - 1);
          setPointerIdx(Math.max(-0.4, Math.min(TOOLS.length - 0.6, norm)));
        }}
        onPointerLeave={() => setPointerIdx(null)}
      >
        {TOOLS.map((tool, i) => {
          const dist = pointerIdx === null ? 99 : i - pointerIdx;
          const bell =
            pointerIdx === null ? 0 : Math.exp(-(dist * dist) / 1.35);
          const scale = 1 + bell * maxAmp;
          const liftY = -bell * 3.8;
          const isSelected = selected === i;
          return (
            <button
              key={tool.id}
              type="button"
              className="md-item"
              aria-pressed={isSelected}
              aria-label={tool.label[lang]}
              style={{
                zIndex: Math.round(bell * 20),
                transform: `translateY(${liftY.toFixed(2)}cqw) scale(${scale.toFixed(3)})`,
                transitionDuration: pointerIdx === null ? ms + "ms" : "95ms",
                boxShadow:
                  bell > 0.12
                    ? `0 ${(bell * 1.8).toFixed(2)}cqw ${(bell * 3.2).toFixed(2)}cqw -0.6cqw rgba(0,0,0,.2)`
                    : "none",
              }}
              onClick={() => setSelected(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") {
                  e.preventDefault();
                  const next = (i + 1) % TOOLS.length;
                  setSelected(next);
                  dockRef.current?.querySelectorAll("button")[next]?.focus();
                } else if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  const prev = (i + TOOLS.length - 1) % TOOLS.length;
                  setSelected(prev);
                  dockRef.current?.querySelectorAll("button")[prev]?.focus();
                }
              }}
            >
              {tool.icon}
              <i className="md-dot" aria-hidden />
            </button>
          );
        })}
      </div>
    </div>
  );
}
