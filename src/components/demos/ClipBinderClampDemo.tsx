"use client";
import React, { useState } from "react";

export function ClipBinderClampDemo({
  lang = "zh",
  sceneId = "steel",
  duration = 380,
  angle = 32,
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
  const accent = sceneId === "vermilion" ? "#E0311F" : "#18181B";
  const ms = reducedMotion
    ? 0
    : Math.max(100, Math.round(duration / speedScale));
  const [open, setOpen] = useState(false);
  const [sheets, setSheets] = useState(3);

  function toggle() {
    if (open) setSheets((n) => (n === 5 ? 1 : n + 1));
    setOpen((v) => !v);
  }

  return (
    <div
      className="rm-cbc"
      data-craft="clip-binder-clamp"
      data-wave=""
      data-still={reducedMotion}
      style={
        {
          "--cbc-ms": ms + "ms",
          "--cbc-ang": angle + "deg",
          "--cbc-c": accent,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-cbc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-cbc{background:#111112;color:#F4F4F5}
        .rm-cbc *{box-sizing:border-box}
        .cbc-stage{position:relative;width:58cqw;height:46cqw;display:flex;flex-direction:column;align-items:center;justify-content:flex-end}
        .cbc-sheet{position:relative;width:50cqw;height:30cqw;background:#FFFFFF;border-radius:1.8cqw;border:0;box-shadow:0 1.8cqw 3.4cqw rgba(0,0,0,.1);padding:4.6cqw 4.2cqw;display:flex;flex-direction:column;justify-content:space-between;transition:transform var(--cbc-ms) var(--spring)}
        [data-theme="dark"] .cbc-sheet{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .cbc-sheet.is-loose{transform:translateY(2.2cqw) rotate(-1.5deg)}
        .cbc-clip{appearance:none;border:0;background:transparent;padding:0;position:absolute;top:0;left:50%;transform:translateX(-50%);width:18cqw;height:20cqw;cursor:pointer;z-index:4;display:flex;flex-direction:column;align-items:center}
        .cbc-arms{position:relative;width:12cqw;height:10cqw}
        .cbc-arm{position:absolute;bottom:0;left:50%;width:9cqw;height:1.1cqw;background:#A1A1AA;border-radius:99px;transform-origin:0% 50%;transition:transform var(--cbc-ms) cubic-bezier(.34,1.4,.64,1)}
        .cbc-arm.l{transform:translateX(-100%) rotate(-72deg)}
        .cbc-arm.r{transform:rotate(-108deg)}
        .cbc-clip.is-open .cbc-arm.l{transform:translateX(-100%) rotate(calc(-90deg + var(--cbc-ang)))}
        .cbc-clip.is-open .cbc-arm.r{transform:rotate(calc(-90deg - var(--cbc-ang)))}
        .cbc-jaw{width:15cqw;height:8.2cqw;background:var(--cbc-c);border-radius:1.4cqw 1.4cqw 2cqw 2cqw;box-shadow:0 .8cqw 1.6cqw rgba(0,0,0,.22);position:relative;transition:transform var(--cbc-ms) var(--spring)}
        .cbc-clip.is-open .cbc-jaw{transform:scaleY(1.18) translateY(-1cqw)}
        .cbc-title{font-size:3.2cqw;font-weight:650;letter-spacing:-.02em}
        .cbc-meta{display:flex;justify-content:space-between;font-size:2.7cqw;color:#8E8E93}
        .cbc-btn{min-height:8cqw;appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.76cqw;font-weight:600;padding:.95cqw 2.4cqw;border-radius:2.35cqw;cursor:pointer}
        @media(prefers-reduced-motion:reduce){.rm-cbc *{transition:none!important}}
      .cbc-arm,.cbc-jaw{transition:transform var(--cbc-ms) var(--spring)}.cbc-sheet{transform-origin:center top;transition:transform var(--cbc-ms) var(--settle)}.cbc-stage:has(.is-open) .cbc-sheet{transform:translateY(2cqw) rotate(2deg)}
[data-theme="dark"] .rm-cbc .cbc-jaw{background:#76767b}
`}</style>
      <div className="cbc-stage">
        <button
          type="button"
          aria-pressed={open}
          className={`cbc-clip ${open ? "is-open" : ""}`}
          onClick={toggle}
          aria-label={
            open
              ? cn
                ? "松开夹紧"
                : "Clamp shut"
              : cn
                ? "捏开长尾夹"
                : "Open binder clip"
          }
        >
          <span className="cbc-arms" aria-hidden>
            <span className="cbc-arm l" />
            <span className="cbc-arm r" />
          </span>
          <span className="cbc-jaw" aria-hidden />
        </button>
        <div className={`cbc-sheet ${open ? "is-loose" : ""}`}>
          <div className="cbc-title">
            {cn ? "项目校样合订" : "Proof Bundle"}
          </div>
          <div className="cbc-meta">
            <span>
              {open
                ? cn
                  ? "夹口已松开"
                  : "Jaws open"
                : cn
                  ? "已稳固夹紧"
                  : "Clamped"}
            </span>
            <span>
              <b key={sheets} className="wave-step">
                {sheets}
              </b>{" "}
              {cn ? "张" : "sheets"}
            </span>
          </div>
        </div>
      </div>
      <button type="button" className="cbc-btn" onClick={toggle}>
        {open && sheets === 5
          ? cn
            ? "重新夹一张"
            : "Start new stack"
          : open
            ? cn
              ? "松手夹紧 +1 张"
              : "Release to clamp"
            : cn
              ? "捏开长尾夹"
              : "Pinch clip open"}
      </button>
    </div>
  );
}
