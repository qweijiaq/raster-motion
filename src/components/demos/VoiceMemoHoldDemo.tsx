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
  const ms = reducedMotion
    ? 0
    : Math.max(80, Math.round(duration / speedScale));
  const [rec, setRec] = useState(false);
  const [sec, setSec] = useState(0);
  void sceneId;
  const start = React.useRef(0);
  const down = React.useRef<{ time: number; was: boolean } | null>(null);
  const handled = React.useRef(false);
  function begin() {
    start.current = performance.now();
    setSec(0);
    setRec(true);
  }
  useEffect(() => {
    if (!rec) return;
    const t = window.setInterval(
      () => setSec(Math.floor((performance.now() - start.current) / 1000)),
      200,
    );
    return () => window.clearInterval(t);
  }, [rec]);
  function done(e: React.PointerEvent<HTMLButtonElement>) {
    const press = down.current;
    if (!press) return;
    down.current = null;
    if (
      press.was ||
      performance.now() - press.time >= 300 ||
      e.type !== "pointerup"
    )
      setRec(false);
  }
  return (
    <div
      className="rm-vmh"
      data-craft="voice-memo-hold"
      data-wave=""
      data-still={reducedMotion}
      style={{ "--vmh-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        @keyframes vmhBar{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}
        .rm-vmh{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-vmh{background:#111112;color:#F4F4F5}
        .rm-vmh *{box-sizing:border-box}
        .vmh-pill{appearance:none;border:0;height:13cqw;border-radius:99px;background:#E0311F;color:#FFFFFF;font:inherit;font-size:2.96cqw;font-weight:660;display:flex;align-items:center;justify-content:center;gap:1.4cqw;cursor:pointer;box-shadow:0 1.8cqw 3.4cqw rgba(224,49,31,.32);transition:width var(--vmh-ms) var(--spring),background-color 180ms ease;padding:0 3.6cqw}
        .vmh-waves{display:flex;align-items:center;gap:.8cqw;height:5.4cqw}
        .vmh-bar{width:.75cqw;height:100%;background:#FFFFFF;border-radius:99px;animation:vmhBar .7s ease-in-out infinite}
        .vmh-lbl{font-size:2.7cqw;color:var(--sub);font-weight:600}
        @media(prefers-reduced-motion:reduce){.vmh-bar{animation:none!important}.rm-vmh *{transition:none!important}}
      .vmh-pill{box-shadow:var(--lift-shadow);white-space:nowrap}.vmh-pill[aria-pressed=true]{background:var(--ink)!important;color:var(--paper)}.vmh-bar{background:currentColor}
`}</style>
      <button
        type="button"
        className="vmh-pill"
        style={{
          width: rec ? "44cqw" : "28cqw",
          background: rec ? "#18181B" : "#E0311F",
        }}
        aria-pressed={rec}
        aria-label={cn ? "模拟录音" : "Simulate recording"}
        data-region=""
        onPointerDown={(e) => {
          if (!e.isPrimary || e.button !== 0) return;
          if (e.isTrusted) e.currentTarget.setPointerCapture(e.pointerId);
          handled.current = true;
          down.current = { time: performance.now(), was: rec };
          if (!rec) begin();
        }}
        onPointerUp={done}
        onPointerCancel={done}
        onLostPointerCapture={done}
        onClick={(e) => {
          if (!handled.current || e.detail === 0) {
            if (rec) setRec(false);
            else begin();
          }
          handled.current = false;
        }}
      >
        {rec ? (
          <>
            <span className="vmh-waves" aria-hidden>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <span
                  key={i}
                  className="vmh-bar"
                  style={{
                    height: (0.4 + amp * 0.02) * 100 + "%",
                    animationDelay: `${i * 0.09}s`,
                  }}
                />
              ))}
            </span>
            <span>
              {String(Math.floor(sec / 60)).padStart(2, "0")}:
              {String(sec % 60).padStart(2, "0")}
            </span>
          </>
        ) : (
          <span>{cn ? "模拟录音" : "Record demo"}</span>
        )}
      </button>
      <div className="vmh-lbl">
        {rec
          ? cn
            ? "松开长按或点按结束"
            : "Release hold or tap to stop"
          : cn
            ? "点按或长按，不使用麦克风"
            : "Tap or hold · No microphone"}
      </div>
    </div>
  );
}
