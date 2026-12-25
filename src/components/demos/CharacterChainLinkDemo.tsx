"use client";
import React, { useState } from "react";

export function CharacterChainLinkDemo({
  lang = "zh",
  sceneId = "light",
  duration = 420,
  stagger = 55,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  stagger?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));
  const stg = reducedMotion ? 0 : Math.round(stagger / speedScale);
  const [on, setOn] = useState(true);
  const nodes = ["A", "B", "C", "D"];
  return (
    <div
      className="rm-ccl"
      data-craft="character-chain-link"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--ccl-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-ccl{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-ccl[data-dark="true"],[data-theme="dark"] .rm-ccl{background:#111112;color:#F4F4F5}
        .rm-ccl *{box-sizing:border-box}
        .ccl-row{display:flex;align-items:center}
        .ccl-node{width:10cqw;height:10cqw;border-radius:50%;background:#FFFFFF;border:2px solid rgba(128,128,128,.28);display:grid;place-items:center;font-size:3.29cqw;font-weight:700;transition:all var(--ccl-ms) cubic-bezier(.34,1.35,.64,1)}
        .rm-ccl[data-dark="true"] .ccl-node,[data-theme="dark"] .rm-ccl .ccl-node{background:#1E1E20}
        .ccl-node[data-on="true"]{border-color:#E0311F;color:#E0311F;transform:scale(1.06)}
        .ccl-link{width:6.8cqw;height:2px;background:rgba(128,128,128,.2);overflow:hidden}
        .ccl-link i{display:block;height:100%;background:#E0311F;transform-origin:0 50%;transition:transform var(--ccl-ms) var(--settle)}
        .ccl-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.72cqw;font-weight:600;padding:1.48cqw 2.6cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-ccl *{transition:none!important}}
      `}</style>
      <div className="ccl-row">
        {nodes.map((n, i) => (
          <React.Fragment key={n}>
            <div
              className="ccl-node"
              data-on={on}
              style={{ transitionDelay: `${i * stg}ms` }}
            >
              {n}
            </div>
            {i < nodes.length - 1 && (
              <div className="ccl-link">
                <i
                  style={{
                    transform: on ? "scaleX(1)" : "scaleX(0)",
                    transitionDelay: `${i * stg + 40}ms`,
                  }}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      <button
        type="button"
        className="ccl-btn"
        onClick={() => setOn((v) => !v)}
      >
        {on
          ? lang === "zh"
            ? "解除链路"
            : "Unlink"
          : lang === "zh"
            ? "依次串联"
            : "Link Chain"}
      </button>
    </div>
  );
}
