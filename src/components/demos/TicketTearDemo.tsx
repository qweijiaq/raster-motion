"use client";
import React, { useRef, useState } from "react";

export function TicketTearDemo({
  lang = "zh",
  sceneId = "exhibit",
  duration = 480,
  threshold = 68,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  threshold?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const archive = sceneId === "archive";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const [pull, setPull] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [torn, setTorn] = useState(false);
  const startX = useRef(0);
  const trackWidth = useRef(120);
  const commitRatio = Math.max(0.45, Math.min(0.85, threshold / 100));

  function detach() {
    setDragging(false);
    setPull(0);
    setTorn(true);
  }

  function reattach() {
    setDragging(false);
    setPull(0);
    setTorn(false);
  }

  const stubShift = torn ? 22 : pull * 12;
  const stubRot = torn ? 14 : pull * 7.5;
  const bodyRecoil = torn ? 0 : -pull * 1.1;

  return (
    <div
      className="rm-tt2"
      data-craft="ticket-tear"
      data-still={reducedMotion}
      style={{ "--tt2-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-tt2{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-tt2{background:#111112;color:#F4F4F5}
        .rm-tt2 *{box-sizing:border-box}
        .tt2-row{position:relative;display:flex;align-items:stretch;width:76cqw;height:33cqw;filter:drop-shadow(0 2cqw 3.8cqw rgba(0,0,0,.11)) drop-shadow(0 .3cqw .8cqw rgba(0,0,0,.04))}
        [data-theme="dark"] .tt2-row{filter:drop-shadow(0 2.2cqw 4.2cqw rgba(0,0,0,.55))}
        .tt2-main{flex:1;background:#FFFFFF;color:#18181B;border-radius:2.4cqw 0 0 2.4cqw;padding:3.8cqw 4.4cqw;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;border-right:0;transition:transform var(--tt2-ms) var(--settle)}
        [data-theme="dark"] .tt2-main{background:#1E1E20;color:#F4F4F5;border-color:rgba(255,255,255,.08)}
        .tt2-main::before,.tt2-main::after{content:"";position:absolute;right:-1.3cqw;width:2.6cqw;height:2.6cqw;border-radius:50%;background:#F4F4F5;z-index:4}
        [data-theme="dark"] .tt2-main::before,[data-theme="dark"] .tt2-main::after{background:#111112}
        .tt2-main::before{top:-1.3cqw}
        .tt2-main::after{bottom:-1.3cqw}
        .tt2-k{display:flex;align-items:center;gap:1.1cqw;font-size:2.6cqw;letter-spacing:.08em;text-transform:uppercase;color:var(--sub);font-weight:560}
        .tt2-dot{width:1.1cqw;height:1.1cqw;border-radius:50%;background:#E0311F}
        .tt2-title{font-size:4.8cqw;font-weight:650;letter-spacing:-.035em;line-height:1.08;margin-top:1cqw}
        .tt2-meta{display:flex;justify-content:space-between;font-size:2.72cqw;color:var(--sub);border-top:1px solid rgba(128,128,128,.16);padding-top:1.3cqw}
        .tt2-stamp{position:absolute;right:4.2cqw;top:4.2cqw;border:.3cqw solid #E0311F;color:#E0311F;padding:.45cqw 1.6cqw;font-size:2.72cqw;font-weight:650;letter-spacing:.1em;border-radius:99px;pointer-events:none;opacity:0;transform:scale(1.26) rotate(-8deg);transition:opacity 180ms ease,transform 340ms cubic-bezier(.34,1.4,.64,1)}
        .tt2-stamp.is-on{opacity:.95;transform:scale(1) rotate(-4deg)}
        .tt2-stub{appearance:none;border-left:1.5px dashed rgba(128,128,128,.35);text-align:center;width:19cqw;background:#FAFAFB;color:#18181B;border-radius:0 2.4cqw 2.4cqw 0;padding:3.4cqw 1.8cqw;display:flex;flex-direction:column;justify-content:space-between;align-items:center;cursor:grab;touch-action:none;transform-origin:0% 0%;position:relative}
        [data-theme="dark"] .tt2-stub{background:#262629;color:#F4F4F5;border-color:rgba(255,255,255,.08);border-left-color:rgba(255,255,255,.22)}
        .tt2-stub:active{cursor:grabbing}
        .tt2-stub::before,.tt2-stub::after{content:"";position:absolute;left:-1.3cqw;width:2.6cqw;height:2.6cqw;border-radius:50%;background:#F4F4F5;z-index:4}
        [data-theme="dark"] .tt2-stub::before,[data-theme="dark"] .tt2-stub::after{background:#111112}
        .tt2-stub::before{top:-1.3cqw}
        .tt2-stub::after{bottom:-1.3cqw}
        .tt2-stub span{font-size:2.56cqw;letter-spacing:.08em;color:var(--sub);font-weight:560}
        .tt2-stub strong{font-size:4cqw;font-weight:650;letter-spacing:-.04em}
        .tt2-stub small{font-size:2.6cqw;color:var(--sub);font-weight:500}
        .tt2-undo{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.8cqw;font-weight:560;padding:1.48cqw 2.4cqw;border-radius:99px;cursor:pointer;opacity:0;transform:translateY(.6cqw);pointer-events:none;transition:opacity 200ms ease,transform 260ms var(--settle),background-color 160ms ease}
        .tt2-undo.is-on{opacity:1;transform:none;pointer-events:auto}
        .tt2-undo:hover{background:rgba(128,128,128,.2)}
        @media(prefers-reduced-motion:reduce){.rm-tt2 *{transition:none!important}}
      `}</style>

      <div className="tt2-row">
        <div
          className="tt2-main"
          style={{ transform: `translateX(${bodyRecoil}cqw)` }}
        >
          <div>
            <div className="tt2-k">
              <i className="tt2-dot" aria-hidden />
              {archive ? "ARCHIVE · № 014" : "KUNSTHALLE ZÜRICH"}
            </div>
            <div className="tt2-title">
              {archive
                ? cn
                  ? "春季刊归档"
                  : "Spring Issue"
                : cn
                  ? "瑞士网格展"
                  : "Swiss Grid"}
            </div>
          </div>
          <div
            className={torn ? "tt2-stamp is-on" : "tt2-stamp"}
            aria-hidden={!torn}
          >
            {archive
              ? cn
                ? "已归档"
                : "ARCHIVED"
              : cn
                ? "已验票"
                : "ADMITTED"}
          </div>
          <div className="tt2-meta">
            <span>{archive ? "2026 · VOL. 04" : "HALL 02 · 14:30"}</span>
            <span>{archive ? "24 PP" : "SEAT A-12"}</span>
          </div>
        </div>

        <button
          type="button"
          className="tt2-stub"
          data-region=""
          disabled={torn}
          aria-label={
            archive
              ? cn
                ? "撕下确认归档"
                : "Tear to archive"
              : cn
                ? "撕下副联检票"
                : "Tear stub to admit"
          }
          style={{
            opacity: torn ? 0 : 1,
            pointerEvents: torn ? "none" : "auto",
            transform: `translateX(${stubShift}cqw) rotate(${stubRot}deg)`,
            transition: dragging
              ? "none"
              : torn
                ? `transform ${ms}ms cubic-bezier(.32,.72,0,1), opacity ${Math.round(ms * 0.6)}ms ease-out`
                : `transform ${ms}ms cubic-bezier(.34,1.35,.64,1), opacity ${ms}ms ease`,
          }}
          onPointerDown={(e) => {
            if (torn) return;
            if (e.button !== 0 || (!e.isPrimary && e.isTrusted)) return;
            if (e.isTrusted && e.currentTarget.isConnected)
              e.currentTarget.setPointerCapture(e.pointerId);
            startX.current = e.clientX;
            trackWidth.current = Math.max(
              80,
              e.currentTarget.offsetWidth * 1.15,
            );
            setDragging(true);
          }}
          onPointerMove={(e) => {
            if (!dragging || torn) return;
            const ratio = Math.max(
              0,
              Math.min(1, (e.clientX - startX.current) / trackWidth.current),
            );
            setPull(ratio);
            if (ratio >= commitRatio) detach();
          }}
          onPointerUp={(e) => {
            if (!dragging || torn) return;
            const dist = Math.abs(e.clientX - startX.current);
            setDragging(false);
            if (
              dist < 6 ||
              (e.clientX - startX.current) / trackWidth.current >= commitRatio
            )
              detach();
            else setPull(0);
          }}
          onPointerCancel={() => {
            setDragging(false);
            setPull(0);
          }}
          onClick={(e) => {
            if (!e.detail && !torn) detach();
          }}
        >
          <span>NO. 042</span>
          <strong>{archive ? "→" : "02"}</strong>
          <small>{cn ? "撕开" : "Tear"}</small>
        </button>
      </div>

      <button
        type="button"
        inert={!torn}
        className={torn ? "tt2-undo is-on" : "tt2-undo"}
        onClick={reattach}
      >
        {cn ? "拼回副联 ↶" : "Reattach ↶"}
      </button>
    </div>
  );
}
