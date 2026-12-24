"use client";
import React, { useState } from "react";
const BOOKS = [
  { t: "GRID", c: "#18181B", h: 36 },
  { t: "TYPE", c: "#E0311F", h: 40 },
  { t: "FORM", c: "#1D4ED8", h: 34 },
  { t: "COLOR", c: "#16A34A", h: 38 },
  { t: "TIME", c: "#D97706", h: 35 },
];
export function BookSpineShelfDemo({ lang = "zh", sceneId = "studio", duration = 360, pull = 14, speedScale = 1, reducedMotion = false }: { lang?: "en" | "zh"; sceneId?: string; duration?: number; pull?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(90, Math.round(duration / speedScale));
  const [pick, setPick] = useState(1);
  void sceneId;
  return (
    <div className="rm-bss" style={{ "--bss-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-bss{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:2.4cqw;padding:4cqw 4cqw 6cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-bss{background:#111112;color:#F4F4F5}
        .bss-shelf{display:flex;align-items:flex-end;gap:1.4cqw;border-bottom:1.2cqw solid #18181B;padding:0 3cqw}
        [data-theme="dark"] .bss-shelf{border-bottom-color:#52525B}
        .bss-book{appearance:none;border:0;width:9.4cqw;border-radius:1.2cqw 1.2cqw 0 0;color:#fff;font:inherit;font-size:1.85cqw;font-weight:700;writing-mode:vertical-rl;letter-spacing:.12em;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 1cqw 2cqw rgba(0,0,0,.15);transition:transform var(--bss-ms) cubic-bezier(.34,1.4,.64,1)}
        .bss-lbl{font-size:2cqw;color:#8E8E93;font-weight:600}
        @media(prefers-reduced-motion:reduce){.rm-bss *{transition:none!important}}
      `}</style>
      <div className="bss-shelf">
        {BOOKS.map((b, i) => (
          <button key={b.t} type="button" className="bss-book" style={{ background: b.c, height: b.h + "cqw", transform: pick === i ? `translateY(-${pull * 0.42}cqw)` : "none" }} onClick={() => setPick(i)}>
            {b.t}
          </button>
        ))}
      </div>
      <div className="bss-lbl">{cn ? `已抽出 · ${BOOKS[pick].t}` : `Selected · ${BOOKS[pick].t}`}</div>
    </div>
  );
}