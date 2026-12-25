"use client";
import React, { useRef, useState } from "react";

export function SplitPaneDragDemo({
  lang = "zh",
  sceneId = "light",
  duration = 340,
  detent = 50,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  detent?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const [pct, setPct] = useState(32);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const onMove = (clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const raw = ((clientX - r.left) / r.width) * 100;
    setPct(Math.max(0, Math.min(62, raw)));
  };

  const snapRelease = () => {
    setDragging(false);
    setPct((v) => {
      if (v < 11) return 0;
      if (Math.abs(v - 28) < 5) return 28;
      if (Math.abs(v - detent) < 5) return detent;
      return v;
    });
  };

  return (
    <div
      className="rm-spd"
      data-craft="split-pane-drag"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--spd-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-spd{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-spd[data-dark="true"],[data-theme="dark"] .rm-spd{background:#111112;color:#F4F4F5}
        .rm-spd *{box-sizing:border-box}
        .spd-win{position:relative;width:70cqw;height:48cqw;border-radius:3.6cqw;background:#FFFFFF;box-shadow:var(--lift-shadow);display:flex;overflow:hidden}
        .rm-spd[data-dark="true"] .spd-win,[data-theme="dark"] .rm-spd .spd-win{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:var(--lift-shadow)}
        .spd-left{height:100%;background:rgba(128,128,128,.06);overflow:hidden;flex:none;display:flex;flex-direction:column;gap:1.6cqw;padding:3.4cqw 0}
        .spd-left-inner{min-width:18cqw;padding:0 3cqw;display:flex;flex-direction:column;gap:1.5cqw}
        .spd-left strong{font-size:2.64cqw;opacity:.45;letter-spacing:.08em;text-transform:uppercase}
        .spd-bar{height:2cqw;border-radius:99px;background:rgba(128,128,128,.16)}
        .spd-bar[data-act="true"]{background:#E0311F;width:74%}
        .spd-divider{position:relative;width:2.6cqw;margin:0 -1.3cqw;z-index:5;cursor:col-resize;touch-action:none;display:grid;place-items:center}
        .spd-divider::before{content:"";position:absolute;top:0;bottom:0;width:1px;background:rgba(128,128,128,.2);transition:background-color 160ms ease}
        .spd-divider:hover::before,.spd-win[data-drag="true"] .spd-divider::before{background:#E0311F}
        .spd-grip{width:.9cqw;height:7.6cqw;border-radius:99px;background:#D4D4D8;transition:transform 160ms ease,background-color 160ms ease}
        .rm-spd[data-dark="true"] .spd-grip,[data-theme="dark"] .rm-spd .spd-grip{background:#52525B}
        .spd-win[data-drag="true"] .spd-grip{background:#E0311F;transform:scaleY(1.22)}
        .spd-right{flex:1;padding:3.4cqw 3.8cqw;display:flex;flex-direction:column;justify-content:space-between;min-width:0}
        .spd-rhead{display:flex;align-items:center;justify-content:space-between;gap:1.5cqw}
        .spd-toggle{appearance:none;min-height:7.35cqw;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.6cqw;font-weight:580;padding:1.48cqw 1.8cqw;border-radius:99px;cursor:pointer;white-space:nowrap}
        .spd-pct{font-size:2.64cqw;opacity:.5;font-weight:580}
        .spd-lines{display:flex;flex-direction:column;gap:1.6cqw}
        .spd-lines i{height:2.1cqw;border-radius:99px;background:rgba(128,128,128,.12)}
        .spd-lines i:first-child{width:54%;background:rgba(128,128,128,.24)}
        .spd-lines i:last-child{width:76%}
        @media(prefers-reduced-motion:reduce){.rm-spd *{transition:none!important}}
      `}</style>

      <div ref={frameRef} className="spd-win" data-drag={dragging}>
        <div
          className="spd-left"
          style={{
            width: `${pct.toFixed(1)}%`,
            opacity: pct < 4 ? 0 : 1,
            transition: dragging
              ? "none"
              : `width var(--spd-ms) var(--settle), opacity 200ms ease`,
          }}
          aria-hidden={pct < 4}
        >
          <div className="spd-left-inner">
            <strong>{lang === "zh" ? "目录" : "INDEX"}</strong>
            <span className="spd-bar" data-act="true" />
            <span className="spd-bar" />
            <span className="spd-bar" style={{ width: "84%" }} />
            <span className="spd-bar" style={{ width: "68%" }} />
          </div>
        </div>

        <div
          role="slider"
          tabIndex={0}
          aria-label={lang === "zh" ? "侧栏宽度" : "Sidebar width"}
          aria-valuemin={0}
          aria-valuemax={62}
          aria-valuenow={Math.round(pct)}
          className="spd-divider"
          onPointerDown={(e) => {
            if (e.button !== 0 || (!e.isPrimary && e.isTrusted)) return;
            if (e.isTrusted && e.currentTarget.isConnected)
              e.currentTarget.setPointerCapture(e.pointerId);
            setDragging(true);
            onMove(e.clientX);
          }}
          onPointerMove={(e) => {
            if (!dragging) return;
            onMove(e.clientX);
          }}
          onPointerUp={snapRelease}
          onPointerCancel={snapRelease}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              setPct((v) => Math.min(62, v + 5));
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              setPct((v) => Math.max(0, v - 5));
            }
          }}
        >
          <span className="spd-grip" aria-hidden />
        </div>

        <div className="spd-right">
          <div className="spd-rhead">
            <button
              type="button"
              className="spd-toggle"
              onClick={() => setPct((v) => (v < 8 ? 32 : 0))}
            >
              {pct < 8
                ? lang === "zh"
                  ? "展开侧栏"
                  : "Show Rail"
                : lang === "zh"
                  ? "收起侧栏"
                  : "Collapse"}
            </button>
            <span className="spd-pct">{Math.round(pct)}%</span>
          </div>

          <div className="spd-lines" aria-hidden>
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      </div>
    </div>
  );
}
