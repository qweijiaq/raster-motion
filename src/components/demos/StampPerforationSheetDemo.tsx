"use client";
import React, { useState } from "react";
export function StampPerforationSheetDemo({ lang = "zh", sceneId = "studio", duration = 360, lift = 12, speedScale = 1, reducedMotion = false }: { lang?: "en" | "zh"; sceneId?: string; duration?: number; lift?: number; speedScale?: number; reducedMotion?: boolean; }) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(90, Math.round(duration / speedScale));
  const [gone, setGone] = useState<number[]>([]);
  void sceneId;
  void lift;
  function toggle(i: number) { setGone(p => p.includes(i) ? p.filter(x => x !== i) : [...p, i]); }
  return (
    <div className="rm-sps" style={{ "--sps-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-sps{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.6cqw;padding:4cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-sps{background:#111112;color:#F4F4F5}
        .sps-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:2cqw;padding:2.4cqw;background:#E4E4E7;border-radius:2cqw}
        [data-theme="dark"] .sps-grid{background:#27272A}
        .sps-stamp{appearance:none;border:.5cqw dashed rgba(24,24,27,.28);width:15cqw;height:18cqw;background:#fff;border-radius:.8cqw;display:flex;flex-direction:column;justify-content:space-between;padding:1.8cqw;cursor:pointer;box-shadow:0 .8cqw 1.8cqw rgba(0,0,0,.1);transition:transform var(--sps-ms) cubic-bezier(.34,1.4,.64,1),opacity var(--sps-ms) ease}
        .sps-stamp.is-gone{transform:scale(.75) rotate(12deg) translateY(-4cqw);opacity:.18}
        .sps-lbl{font-size:2cqw;color:#8E8E93;font-weight:600}
        @media(prefers-reduced-motion:reduce){.rm-sps *{transition:none!important}}
      `}</style>
      <div className="sps-grid">
        {["01","02","03","04","05","06"].map((n, i) => (
          <button key={n} type="button" className={`sps-stamp ${gone.includes(i) ? "is-gone" : ""}`} onClick={() => toggle(i)}>
            <span style={{ width: "100%", height: "8cqw", background: i % 2 ? "#18181B" : "#E0311F", borderRadius: ".4cqw" }} />
            <b style={{ fontSize: "1.9cqw", color: "#18181B" }}>CH {n}</b>
          </button>
        ))}
      </div>
      <div className="sps-lbl">{cn ? `已撕下 ${gone.length} / 6 枚邮票` : `${gone.length} / 6 stamps torn`}</div>
    </div>
  );
}