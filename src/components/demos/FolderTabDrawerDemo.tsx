"use client";
import React, { useState } from "react";

const FOLDERS = [
  { id: "01", zh: "排版规范", en: "Typography" },
  { id: "02", zh: "动效曲线", en: "Motion Curves" },
  { id: "03", zh: "颜色系统", en: "Color System" },
];

export function FolderTabDrawerDemo({
  lang = "zh",
  sceneId = "manila",
  duration = 460,
  pull = 16,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  pull?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const dark = sceneId === "graphite";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState(1);

  return (
    <div
      className="rm-ftd"
      data-craft="folder-tab-drawer"
      data-wave=""
      data-still={reducedMotion}
      data-dark={dark ? "true" : undefined}
      style={
        {
          "--ftd-ms": ms + "ms",
          "--ftd-pull": pull * 0.4 + "cqw",
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-ftd{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-ftd[data-dark="true"],[data-theme="dark"] .rm-ftd{background:#111112;color:#F4F4F5}
        .rm-ftd *{box-sizing:border-box}
        .ftd-cab{position:relative;width:62cqw;height:44cqw;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;perspective:70cqw}
        .ftd-stack{position:relative;width:54cqw;height:32cqw;margin-bottom:1.5cqw;transform:translateY(3cqw);transition:transform var(--ftd-ms) var(--settle)}
        .ftd-stack.is-open{transform:translateY(calc(var(--ftd-pull) * -0.4))}
        .ftd-tab{appearance:none;text-align:left;position:absolute;left:0;right:0;height:9cqw;border-radius:1.8cqw 1.8cqw 0 0;border:0;padding:1.8cqw 3cqw;cursor:pointer;box-shadow:0 -.4cqw 1.4cqw rgba(0,0,0,.08);transition:transform var(--ftd-ms) var(--settle),background-color 200ms ease}
        .ftd-tab span{font-size:2.6cqw;font-weight:700;letter-spacing:.08em;color:#E0311F;margin-right:1.4cqw}
        .ftd-tab b{font-size:3.08cqw;font-weight:620;color:#18181B}
        .ftd-front{position:relative;width:62cqw;height:14cqw;background:#FFFFFF;border-radius:2cqw;border:0;box-shadow:0 2cqw 3.6cqw rgba(0,0,0,.11);display:flex;align-items:center;justify-content:center;cursor:pointer;z-index:5;transition:transform var(--ftd-ms) var(--settle)}
        .rm-ftd[data-dark="true"] .ftd-front,[data-theme="dark"] .rm-ftd .ftd-front{background:#1E1E20;border-color:rgba(255,255,255,.1)}
        .ftd-front.is-open{transform:translateY(2.2cqw) scale(1.03)}
        .ftd-handle{width:14cqw;height:1.8cqw;border-radius:99px;background:#D4D4D8;box-shadow:inset 0 .25cqw .4cqw rgba(0,0,0,.16)}
        .rm-ftd[data-dark="true"] .ftd-handle,[data-theme="dark"] .rm-ftd .ftd-handle{background:#52525B}
        .ftd-label{position:absolute;right:3cqw;font-size:2.6cqw;color:var(--sub);letter-spacing:.08em}
        @media(prefers-reduced-motion:reduce){.rm-ftd *{transition:none!important}}
      .ftd-tab{display:flex;align-items:flex-start;gap:2.4cqw;line-height:1.32;padding:2.15cqw 3cqw 0;transition:transform var(--ftd-ms) var(--spring)}
.ftd-tab b{font-size:3.28cqw}.ftd-tab span{color:inherit;opacity:.69}
.ftd-stack{transform:translateY(16cqw) scale(.94);opacity:0;transition:transform var(--ftd-ms) var(--settle),opacity var(--ftd-ms)}
.ftd-stack.is-open{opacity:1;transform:translateY(calc(var(--ftd-pull)*-.32))}
.ftd-cab{height:45cqw;overflow:hidden;padding-bottom:5cqw;width:78cqw}
.ftd-front:not(.is-open){transform:translateY(-10cqw)}
.ftd-tab:after{content:"";position:absolute;left:0;right:0;top:98%;height:8cqw;background:inherit;pointer-events:none}.ftd-tab b{color:inherit}.ftd-tab[aria-pressed=true] span{opacity:1;font-weight:700}
`}</style>
      <div className="ftd-cab">
        <div className={`ftd-stack ${open ? "is-open" : ""}`}>
          {FOLDERS.map((f, i) => {
            const picked = active === i && open;
            const bg = ["#e5e4e0", "#f1f0ec", "#fff"][i];
            return (
              <button
                key={f.id}
                type="button"
                className="ftd-tab"
                aria-pressed={picked}
                disabled={!open}
                onClick={() => {
                  setOpen(true);
                  setActive(i);
                }}
                style={{
                  top: `${i * 9}cqw`,
                  background: dark ? ["#353538", "#414146", "#505055"][i] : bg,
                  color: dark ? "#fff" : "#19191b",
                  zIndex: i + 1,
                  transform: picked ? "translateY(-1.7cqw)" : "translateY(0)",
                }}
              >
                <span>{f.id}</span>
                <b>{cn ? f.zh : f.en}</b>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          aria-expanded={open}
          className={`ftd-front ${open ? "is-open" : ""}`}
          onClick={() => setOpen((o) => !o)}
          aria-label={
            open
              ? cn
                ? "推回抽屉"
                : "Close drawer"
              : cn
                ? "拉开抽屉"
                : "Open drawer"
          }
        >
          <span className="ftd-handle" />
          <span className="ftd-label">
            {open ? (cn ? "收起" : "CLOSE") : cn ? "拉开" : "OPEN"}
          </span>
        </button>
      </div>
    </div>
  );
}
