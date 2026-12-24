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
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));

  const [pull, setPull] = useState(0); // 0..1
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

  const accent = archive ? "#263B59" : "#C43419";
  const paper = archive ? "#F4F2EB" : "#F8F6F0";
  const stubShift = torn ? 26 : pull * 13;
  const stubRot = torn ? 19 : pull * 9.5;
  const bodyRecoil = torn ? 0 : -pull * 1.4;

  return (
    <div
      className="rm-tt"
      style={
        {
          "--tt-ms": ms + "ms",
          "--tt-accent": accent,
          "--tt-paper": paper,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-tt{container-type:inline-size;width:100%;aspect-ratio:4/3;background:var(--bg-stage,#f3f3f1);color:#181817;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.5cqw;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:"Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-tt{background:#181817;color:#f3f2ee}
        .rm-tt *{box-sizing:border-box}
        .tt-row{position:relative;display:flex;align-items:stretch;width:78cqw;height:36cqw;filter:drop-shadow(0 2.4cqw 4.2cqw #00000028)}
        .tt-main{flex:1;background:var(--tt-paper);color:#181817;border-radius:1.4cqw 0 0 1.4cqw;padding:3.8cqw 4.2cqw;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;transition:transform var(--tt-ms) cubic-bezier(.22,1,.36,1)}
        .tt-main::after{content:"";position:absolute;top:0;bottom:0;right:0;width:.45cqw;background:radial-gradient(circle at right,transparent .42cqw,var(--tt-paper) .45cqw) 0 0/.9cqw 2.4cqw repeat-y}
        .tt-k{font-size:2.1cqw;letter-spacing:.12em;text-transform:uppercase;opacity:.62;font-weight:600}
        .tt-title{font-size:5.6cqw;font-weight:700;letter-spacing:-.045em;line-height:1.05;margin-top:.8cqw}
        .tt-meta{display:flex;justify-content:space-between;font-size:2.25cqw;opacity:.75;border-top:1px solid #00000022;padding-top:1.4cqw}
        .tt-stamp{position:absolute;right:4cqw;top:4.5cqw;border:.45cqw solid var(--tt-accent);color:var(--tt-accent);padding:.7cqw 2cqw;font-size:2.6cqw;font-weight:700;letter-spacing:.14em;border-radius:.6cqw;pointer-events:none;opacity:0;transform:scale(1.38) rotate(-11deg);transition:opacity 180ms ease,transform 320ms cubic-bezier(.34,1.45,.64,1)}
        .tt-stamp.is-on{opacity:.94;transform:scale(1) rotate(-5deg)}
        .tt-stub{appearance:none;border:0;text-align:center;width:21cqw;background:var(--tt-accent);color:#fff;border-radius:0 1.4cqw 1.4cqw 0;padding:3.4cqw 2cqw;display:flex;flex-direction:column;justify-content:space-between;align-items:center;cursor:grab;touch-action:none;transform-origin:0% 0%;position:relative;border-left:1.5px dashed #ffffff88}
        .tt-stub:active{cursor:grabbing}
        .tt-stub strong{font-size:4.4cqw;font-weight:700;letter-spacing:-.03em}
        .tt-stub span{font-size:2cqw;letter-spacing:.08em;opacity:.88}
        .tt-stub small{font-size:2.1cqw;font-weight:600;background:#ffffff24;padding:.6cqw 1.6cqw;border-radius:2cqw}
        .tt-bar{width:78cqw;display:flex;align-items:center;justify-content:space-between;font-size:2.4cqw;opacity:.78}
        .tt-undo{appearance:none;border:1px solid currentColor;background:none;color:inherit;font:inherit;font-weight:600;padding:1cqw 2.4cqw;border-radius:99px;cursor:pointer;transition:transform 160ms cubic-bezier(.22,1,.36,1),opacity 180ms ease}
        .tt-undo:hover{opacity:.76}
        .tt-undo:active{transform:scale(.94)}
        .tt-progress{height:.5cqw;width:22cqw;background:color-mix(in srgb,currentColor 14%,transparent);border-radius:99px;overflow:hidden}
        .tt-progress i{display:block;height:100%;background:var(--tt-accent);transition:width 120ms ease}
        @media(prefers-reduced-motion:reduce){.rm-tt *{transition:none!important}}
      `}</style>

      <div className="tt-row">
        <div
          className="tt-main"
          style={{
            transform: `translateX(${bodyRecoil}cqw)`,
          }}
        >
          <div>
            <div className="tt-k">
              {archive ? "ARCHIVE SLIP · № 014" : "KUNSTHALLE ZÜRICH · PASS"}
            </div>
            <div className="tt-title">
              {archive
                ? cn
                  ? "春季刊归档"
                  : "Spring Issue"
                : cn
                  ? "瑞士网格展"
                  : "Swiss Grid"}
            </div>
          </div>
          <div className={torn ? "tt-stamp is-on" : "tt-stamp"} aria-hidden={!torn}>
            {archive ? (cn ? "已归档" : "ARCHIVED") : cn ? "已验票" : "ADMITTED"}
          </div>
          <div className="tt-meta">
            <span>{archive ? "2026 · VOL. 04" : "HALL 02 · 14:30"}</span>
            <span>{archive ? "24 PP" : "SEAT A-12"}</span>
          </div>
        </div>

        <button
          type="button"
          className="tt-stub"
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
                ? `transform ${ms}ms cubic-bezier(.32,.72,0,1), opacity ${Math.round(ms * 0.65)}ms ease-out`
                : `transform ${ms}ms cubic-bezier(.34,1.35,.64,1), opacity ${ms}ms ease`,
          }}
          onPointerDown={(e) => {
            if (torn) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            startX.current = e.clientX;
            trackWidth.current = Math.max(80, e.currentTarget.offsetWidth * 1.15);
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
            if (dist < 6 || pull >= commitRatio) detach();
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
          <span>{archive ? "RM" : "NO. 042"}</span>
          <strong>{archive ? "→" : "02"}</strong>
          <small>{cn ? "向右撕开" : "Tear →"}</small>
        </button>
      </div>

      <div className="tt-bar">
        {torn ? (
          <>
            <span role="status">
              {archive
                ? cn
                  ? "副联已撕下，确认已生效"
                  : "Stub detached · Archived"
                : cn
                  ? "检票完成，请入场"
                  : "Ticket validated · Enjoy the show"}
            </span>
            <button type="button" className="tt-undo" onClick={reattach}>
              {cn ? "拼回副联 ↶" : "Reattach ↶"}
            </button>
          </>
        ) : (
          <>
            <span>
              {pull > 0.05
                ? cn
                  ? `已撕开 ${Math.round(pull * 100)}%（松手弹回）`
                  : `${Math.round(pull * 100)}% — release to cancel`
                : cn
                  ? "拖动或点击右侧副联沿齿孔撕开"
                  : "Drag or click stub along the seam"}
            </span>
            <div className="tt-progress" aria-hidden>
              <i style={{ width: Math.round((pull / commitRatio) * 100) + "%" }} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
