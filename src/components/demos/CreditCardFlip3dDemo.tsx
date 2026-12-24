"use client";
import React, { useState } from "react";

export function CreditCardFlip3dDemo({
  lang = "zh",
  sceneId = "obsidian",
  duration = 560,
  angle = 180,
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
  const cn = lang === "zh";
  const light = sceneId === "frost";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const [back, setBack] = useState(false);

  return (
    <div className="rm-ccf" style={{ "--ccf-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-ccf{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-ccf{background:#111112;color:#F4F4F5}
        .rm-ccf *{box-sizing:border-box}
        .ccf-scene{width:64cqw;height:39cqw;perspective:90cqw;cursor:pointer}
        .ccf-card{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform var(--ccf-ms) cubic-bezier(.22,1,.36,1)}
        .ccf-face{position:absolute;inset:0;backface-visibility:hidden;border-radius:3cqw;padding:4.2cqw;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 2.2cqw 4.4cqw rgba(0,0,0,.18);background:${light ? "linear-gradient(135deg,#FFFFFF,#E4E4E7)" : "linear-gradient(135deg,#27272A,#09090B)"};color:${light ? "#18181B" : "#F4F4F5"}}
        .ccf-back{transform:rotateY(180deg);padding:4cqw 0}
        .ccf-mag{height:8cqw;background:#09090B;width:100%}
        .ccf-cvv{margin:0 4cqw;background:#FFFFFF;color:#18181B;padding:1.4cqw 2.4cqw;border-radius:1cqw;display:flex;justify-content:space-between;font-size:2.4cqw;font-weight:700}
        .ccf-num{font-size:3.5cqw;font-weight:620;letter-spacing:.12em}
        .ccf-row{display:flex;justify-content:space-between;font-size:1.95cqw;opacity:.75}
        .ccf-btn{appearance:none;border:0;background:rgba(128,128,128,.14);color:inherit;font:inherit;font-size:2cqw;font-weight:620;padding:.9cqw 2.4cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-ccf *{transition:none!important}}
      `}</style>
      <div className="ccf-scene" onClick={() => setBack((b) => !b)}>
        <div className="ccf-card" style={{ transform: `rotateY(${back ? angle : 0}deg)` }}>
          <div className="ccf-face">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "2.1cqw", fontWeight: 700, letterSpacing: ".08em" }}>HELVETICA</span>
              <span style={{ width: "4.6cqw", height: "4.6cqw", borderRadius: "50%", background: "#E0311F" }} />
            </div>
            <div className="ccf-num">4210 8824 9104 3018</div>
            <div className="ccf-row"><span>A. MÜLLER</span><span>08 / 29</span></div>
          </div>
          <div className="ccf-face ccf-back">
            <div className="ccf-mag" />
            <div className="ccf-cvv"><span style={{ opacity: 0.5 }}>CVV</span><span>842</span></div>
            <div style={{ padding: "0 4cqw", fontSize: "1.8cqw", opacity: 0.6 }}>{cn ? "点击翻回正面" : "Tap to flip front"}</div>
          </div>
        </div>
      </div>
      <button type="button" className="ccf-btn" onClick={() => setBack((b) => !b)}>
        {back ? (cn ? "翻回卡号面" : "Show front") : cn ? "翻转查看安全码" : "Flip to CVV"}
      </button>
    </div>
  );
}
