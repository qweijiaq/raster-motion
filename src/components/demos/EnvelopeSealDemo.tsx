"use client";
import React, { useState } from "react";

export function EnvelopeSealDemo({
  lang = "zh",
  sceneId = "ivory",
  duration = 520,
  rise = 24,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  rise?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "slate";
  const ms = reducedMotion
    ? 0
    : Math.max(160, Math.round(duration / speedScale));

  const [open, setOpen] = useState(false);

  return (
    <div
      className="rm-es"
      data-craft="envelope-seal"
      data-still={reducedMotion}
      data-dark={dark}
      style={
        {
          "--es-ms": `${ms}ms`,
          "--es-rise": `${rise}cqw`,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-es{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-es[data-dark="true"],[data-theme="dark"] .rm-es{background:#111112;color:#F4F4F5}
        .rm-es *{box-sizing:border-box}
        .es-stage{position:relative;width:54cqw;height:36cqw;margin-top:8cqw;perspective:900px}
        .es-back{position:absolute;inset:0;border-radius:1.8cqw;background:#E4E4E7;box-shadow:0 2.4cqw 4.8cqw -1.6cqw rgba(0,0,0,.18)}
        .rm-es[data-dark="true"] .es-back,[data-theme="dark"] .rm-es .es-back{background:#27272A;box-shadow:0 2.4cqw 5cqw -1.6cqw rgba(0,0,0,.65)}
        .es-letter{position:absolute;left:4cqw;right:4cqw;top:2.4cqw;height:30cqw;border-radius:1.4cqw;background:#FFFFFF;color:#18181B;padding:3.4cqw;display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 .8cqw 2.4cqw rgba(0,0,0,.1);z-index:2;transform:translateY(0);transition:transform var(--es-ms) var(--settle)}
        :is([data-theme="dark"] [data-craft="envelope-seal"],[data-craft="envelope-seal"][data-dark="true"]) .es-letter{background:#1E1E22;color:#F4F4F5;box-shadow:0 14px 28px -14px rgba(0,0,0,.72),inset 0 0 0 1px rgba(255,255,255,.1)}
        .es-stage[data-open="true"] .es-letter{transform:translateY(calc(var(--es-rise) * -0.78));transition-delay:calc(var(--es-ms) * .28)}
        .es-letter strong{font-size:3.36cqw;font-weight:660;letter-spacing:-.01em}
        .es-letter span{font-size:2.64cqw;opacity:.5}
        .es-front{position:absolute;inset:0;border-radius:1.8cqw;z-index:3;pointer-events:none;background:linear-gradient(175deg,#FFFFFF 0%,#EFEFF2 100%);clip-path:polygon(0 0,50% 54%,100% 0,100% 100%,0 100%);border:1px solid rgba(0,0,0,.07)}
        .rm-es[data-dark="true"] .es-front,[data-theme="dark"] .rm-es .es-front{background:linear-gradient(175deg,#303034 0%,#232326 100%);border-color:rgba(255,255,255,.08)}
        .es-flap{position:absolute;left:0;right:0;top:0;height:62%;transform-origin:50% 0%;z-index:4;background:linear-gradient(180deg,#F5F5F7 0%,#E8E8EC 100%);clip-path:polygon(0 0,100% 0,50% 100%);border-top:1px solid rgba(0,0,0,.07);filter:drop-shadow(0 .5cqw .8cqw rgba(0,0,0,.08));transition:transform var(--es-ms) var(--settle)}
        .rm-es[data-dark="true"] .es-flap,[data-theme="dark"] .rm-es .es-flap{background:linear-gradient(180deg,#3A3A3F 0%,#2B2B2F 100%);border-top-color:rgba(255,255,255,.1)}
        .es-stage[data-open="true"] .es-flap{transform:rotateX(176deg);z-index:1}
        .es-seal{appearance:none;border:0;position:absolute;left:50%;top:50%;width:9.2cqw;height:9.2cqw;border-radius:50%;transform:translate(-50%,-36%);z-index:5;background:#E0311F;color:#FFFFFF;font:inherit;font-size:2.72cqw;font-weight:700;cursor:pointer;box-shadow:0 .8cqw 2cqw rgba(224,49,31,.38);transition:transform var(--es-ms) var(--settle),opacity 220ms ease}
        .es-seal:hover{transform:translate(-50%,-36%) scale(1.06)}
        .es-stage[data-open="true"] .es-seal{opacity:0;transform:translate(-50%,-36%) scale(.6);pointer-events:none}
        .es-toggle{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.76cqw;font-weight:580;padding:1.48cqw 2.4cqw;border-radius:99px;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-es *{transition:none!important}}
      `}</style>

      <div className="es-stage" data-open={open}>
        <div className="es-back" />
        <div className="es-letter">
          <strong>
            {lang === "zh" ? "邀请函 · 2026" : "Invitation · 2026"}
          </strong>
          <span>
            {lang === "zh" ? "瑞士动效研究展" : "Swiss Motion Studies"}
          </span>
        </div>
        <div className="es-front" />
        <div className="es-flap" />
        <button
          type="button"
          className="es-seal"
          aria-label={lang === "zh" ? "拆开封蜡" : "Open seal"}
          onClick={() => setOpen(true)}
        >
          26
        </button>
      </div>

      <button
        type="button"
        className="es-toggle"
        onClick={() => setOpen((v) => !v)}
      >
        {open
          ? lang === "zh"
            ? "封回信封"
            : "Seal Envelope"
          : lang === "zh"
            ? "拆开封蜡"
            : "Break Seal"}
      </button>
    </div>
  );
}
