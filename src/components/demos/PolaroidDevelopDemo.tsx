"use client";
import React, { useEffect, useState } from "react";

export function PolaroidDevelopDemo({
  lang = "zh",
  sceneId = "alpine",
  duration = 620,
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
  const dusk = sceneId === "dusk";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const [stage, setStage] = useState<"idle" | "ejected" | "developed">("developed");

  useEffect(() => {
    if (stage !== "ejected") return;
    const delay = reducedMotion ? 0 : Math.max(260, Math.round((1400 * 100) / Math.max(40, speed) / speedScale));
    const t = window.setTimeout(() => setStage("developed"), delay);
    return () => window.clearTimeout(t);
  }, [stage, speed, speedScale, reducedMotion]);

  function shoot() {
    if (stage === "idle") {
      setStage("ejected");
      return;
    }
    setStage("idle");
    window.setTimeout(() => setStage("ejected"), reducedMotion ? 0 : 120);
  }

  return (
    <div className="rm-pld" style={{ "--pld-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        .rm-pld{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2.8cqw;padding:3cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-pld{background:#111112;color:#F4F4F5}
        .rm-pld *{box-sizing:border-box}
        .pld-rig{position:relative;width:46cqw;height:52cqw;display:flex;flex-direction:column;align-items:center}
        .pld-slot{width:42cqw;height:4.2cqw;background:#18181B;border-radius:1.4cqw;display:flex;align-items:center;justify-content:space-between;padding:0 2.4cqw;z-index:4;box-shadow:0 .8cqw 1.8cqw rgba(0,0,0,.22)}
        .pld-led{width:1.4cqw;height:1.4cqw;border-radius:50%;background:#E0311F;box-shadow:0 0 1cqw rgba(224,49,31,.7)}
        .pld-slot-gap{width:28cqw;height:.7cqw;border-radius:99px;background:#09090B}
        .pld-frame-wrap{position:absolute;top:2.2cqw;width:36cqw;overflow:hidden;padding-bottom:4cqw}
        .pld-card{width:34cqw;margin:0 auto;background:#FFFFFF;padding:2.2cqw 2.2cqw 6.8cqw;border-radius:1.2cqw;box-shadow:0 2cqw 3.8cqw rgba(0,0,0,.14);transform:translateY(-86%);transition:transform var(--pld-ms) cubic-bezier(.22,1,.36,1)}
        .pld-card.is-out{transform:translateY(4cqw)}
        .pld-film{position:relative;width:100%;aspect-ratio:1/1;border-radius:.6cqw;overflow:hidden;background:#18181B}
        .pld-art{position:absolute;inset:0;transition:opacity 1100ms ease,filter 1100ms ease}
        .pld-art.is-dark{opacity:.12;filter:blur(10px) saturate(.1) contrast(1.4)}
        .pld-art.is-clear{opacity:1;filter:blur(0) saturate(1) contrast(1)}
        .pld-caption{position:absolute;bottom:2cqw;left:2.4cqw;right:2.4cqw;display:flex;justify-content:space-between;font-size:1.8cqw;color:#71717A;font-weight:500}
        .pld-btn{appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.1cqw;font-weight:600;padding:1cqw 2.6cqw;border-radius:99px;cursor:pointer;display:flex;align-items:center;gap:1.2cqw;transition:transform 150ms cubic-bezier(.34,1.35,.64,1)}
        [data-theme="dark"] .pld-btn{background:#F4F4F5;color:#18181B}
        .pld-btn:active{transform:scale(.94)}
        .pld-dot{width:1.4cqw;height:1.4cqw;border-radius:50%;background:#E0311F}
        @media(prefers-reduced-motion:reduce){.rm-pld *{transition:none!important}}
      `}</style>
      <div className="pld-rig">
        <div className="pld-slot">
          <span className="pld-led" style={{ opacity: stage === "ejected" ? 1 : 0.45 }} />
          <span className="pld-slot-gap" />
          <span style={{ width: "1.4cqw" }} />
        </div>
        <div className="pld-frame-wrap">
          <div className={`pld-card ${stage === "idle" ? "" : "is-out"}`} style={{ position: "relative" }}>
            <div className="pld-film">
              <div className={`pld-art ${stage === "developed" ? "is-clear" : "is-dark"}`}>
                <svg viewBox="0 0 120 120" width="100%" height="100%" aria-hidden>
                  <rect width="120" height="120" fill={dusk ? "#27272A" : "#E7ECEF"} />
                  <circle cx="84" cy="34" r="18" fill={dusk ? "#E0311F" : "#E0311F"} />
                  <path d="M0 86 L38 48 L68 78 L88 60 L120 92 L120 120 L0 120 Z" fill={dusk ? "#18181B" : "#27272A"} />
                  <path d="M0 98 L46 70 L82 96 L120 82 L120 120 L0 120 Z" fill={dusk ? "#3F3F46" : "#52525B"} />
                </svg>
              </div>
            </div>
            <div className="pld-caption">
              <span>{dusk ? "BASEL · 19:40" : "ZÜRICH · 09:12"}</span>
              <span>{stage === "ejected" ? (cn ? "显影中…" : "Developing…") : "№ 242"}</span>
            </div>
          </div>
        </div>
      </div>
      <button type="button" className="pld-btn" onClick={shoot}>
        <i className="pld-dot" aria-hidden />
        {cn ? "按下快门出片" : "Eject instant photo"}
      </button>
    </div>
  );
}
