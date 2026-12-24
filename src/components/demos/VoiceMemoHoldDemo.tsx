"use client";
import React, { useEffect, useState } from "react";

export function VoiceMemoHoldDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  amp = 24,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  amp?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion ? 0 : Math.max(80, Math.round(duration / speedScale));
  const [rec, setRec] = useState(false);
  const [sec, setSec] = useState(0);
  void sceneId;
  void amp;

  useEffect(() => {
    if (!rec) return;
    const t = window.setInterval(() => setSec((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [rec]);

  return (
    <div className="rm-vmh" style={{ "--vmh-ms": ms + "ms" } as React.CSSProperties}>
      <style>{`
        @keyframes vmhBar{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}
        .rm-vmh{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-vmh{background:#111112;color:#F4F4F5}
        .rm-vmh *{box-sizing:border-box}
        .vmh-pill{appearance:none;border:0;height:13cqw;border-radius:99px;background:#E0311F;color:#FFFFFF;font:inherit;font-size:2.4cqw;font-weight:660;display:flex;align-items:center;justify-content:center;gap:1.4cqw;cursor:pointer;box-shadow:0 1.8cqw 3.4cqw rgba(224,49,31,.32);transition:width var(--vmh-ms) cubic-bezier(.34,1.35,.64,1),background-color 180ms ease;padding:0 3.6cqw}
        .vmh-waves{display:flex;align-items:center;gap:.8cqw;height:5.4cqw}
        .vmh-bar{width:.75cqw;height:100%;background:#FFFFFF;border-radius:99px;animation:vmhBar .7s ease-in-out infinite}
        .vmh-lbl{font-size:2cqw;color:#8E8E93;font-weight:600}
        @media(prefers-reduced-motion:reduce){.vmh-bar{animation:none!important}.rm-vmh *{transition:none!important}}
      `}</style>
      <button
        type="button"
        className="vmh-pill"
        style={{ width: rec ? "44cqw" : "28cqw", background: rec ? "#18181B" : "#E0311F" }}
        onClick={() => { if (!rec) setSec(0); setRec((r) => !r); }}
      >
        {rec ? (
          <>
            <span className="vmh-waves" aria-hidden>
              {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className="vmh-bar" style={{ animationDelay: `${i * 0.09}s` }} />)}
            </span>
            <span>00:{String(sec).padStart(2, "0")}</span>
          </>
        ) : (
          <span>{cn ? "● 开始录音" : "● Record"}</span>
        )}
      </button>
      <div className="vmh-lbl">{rec ? (cn ? "点击停止并保存片段" : "Click to stop recording") : cn ? "胶囊变形展开实时声波" : "Morphs into live waveform pill"}</div>
    </div>
  );
}
