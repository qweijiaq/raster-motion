"use client";
import { usePull } from "./wave-input";
import React, { useState } from "react";

export function KanbanCardLiftDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 380,
  tilt = 4,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  tilt?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.max(90, Math.round(duration / speedScale));
  const [done, setDone] = useState(false);
  void sceneId;
  const drag = usePull(
    (x) => {
      if (Math.abs(x) > 13) setDone(x > 0);
    },
    () => setDone((d) => !d),
  );
  const moving = Math.abs(drag.delta.x) > 3;

  return (
    <div
      className="rm-kcl"
      data-craft="kanban-card-lift"
      data-wave=""
      data-still={reducedMotion}
      style={{ "--kcl-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-kcl{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:5cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-kcl{background:#111112;color:#F4F4F5}
        .rm-kcl *{box-sizing:border-box}
        .kcl-board{position:relative;display:flex;gap:3cqw;width:72cqw;height:36cqw}
        .kcl-col{flex:1;background:rgba(128,128,128,.08);border-radius:2.2cqw;padding:2.6cqw;display:flex;flex-direction:column;gap:2cqw}
        .kcl-head{font-size:2.64cqw;font-weight:700;letter-spacing:.08em;color:#8E8E93}
        .kcl-stub{height:10cqw;border-radius:1.4cqw;background:rgba(255,255,255,.55);border:1px solid rgba(0,0,0,.05)}
        [data-theme="dark"] .kcl-stub{background:rgba(255,255,255,.06)}
        .kcl-card{appearance:none;border:0;background:#FFFFFF;color:#18181B;font:inherit;text-align:left;position:absolute;top:7.2cqw;left:2.6cqw;width:29.4cqw;height:14cqw;border-radius:1.8cqw;padding:2.8cqw;box-shadow:var(--lift-shadow);cursor:pointer;display:flex;flex-direction:column;justify-content:space-between;transition:transform var(--kcl-ms) cubic-bezier(.34,1.3,.64,1)}
        [data-theme="dark"] .kcl-card{background:#1E1E20;color:#F4F4F5;border-color:rgba(255,255,255,.1)}
        .kcl-tag{display:inline-block;width:6cqw;height:1cqw;border-radius:99px;background:#E0311F}
        .kcl-btn{min-height:8cqw;appearance:none;border:0;background:#18181B;color:#FFFFFF;font:inherit;font-size:2.7cqw;font-weight:640;padding:.95cqw 2.6cqw;border-radius:2.35cqw;cursor:pointer}
        [data-theme="dark"] .kcl-btn{background:#F4F4F5;color:#18181B}
        @media(prefers-reduced-motion:reduce){.rm-kcl *{transition:none!important}}
      .kcl-card{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:1.3cqw;cursor:grab;top:11cqw;transition:transform var(--kcl-ms) var(--spring)}.kcl-card:active{cursor:grabbing;box-shadow:0 3cqw 5cqw #0002}.kcl-card b{line-height:1.35}.kcl-board{height:33cqw}.kcl-head{letter-spacing:.025em}
`}</style>
      <div className="kcl-board">
        <div className="kcl-col">
          <div className="kcl-head">{cn ? "进行中" : "IN PROGRESS"}</div>
        </div>
        <div className="kcl-col">
          <div className="kcl-head">{cn ? "已完成" : "DONE"}</div>
        </div>
        <button
          type="button"
          className="kcl-card"
          {...drag.handlers}
          aria-pressed={done}
          style={{
            transform: `translateX(calc(${done ? 37.5 : 0}cqw + clamp(${done ? -40 : -2}cqw,${drag.delta.x}px,${done ? 2 : 40}cqw))) rotate(${moving ? Math.sign(drag.delta.x) * tilt : 0}deg)`,
            transitionDuration: moving ? "0ms" : undefined,
          }}
        >
          <span
            className="kcl-tag"
            style={{ background: done ? "var(--ink)" : "var(--signal)" }}
          />
          <b style={{ fontSize: "3.02cqw", fontWeight: 660 }}>
            {cn ? "网格动效校对" : "Grid motion QA"}
          </b>
        </button>
      </div>
      <button
        type="button"
        className="kcl-btn"
        onClick={() => setDone((d) => !d)}
      >
        {done
          ? cn
            ? "退回进行中"
            : "Move back"
          : cn
            ? "移到已完成 →"
            : "Move to Done →"}
      </button>
    </div>
  );
}
