"use client";
import React, { useState } from "react";

export function BookCoverOpenDemo({
  lang = "zh",
  sceneId = "vermilion",
  duration = 580,
  depth = 18,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  depth?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const obsidian = sceneId === "obsidian";
  const ms = reducedMotion
    ? 0
    : Math.max(160, Math.round(duration / speedScale));

  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);

  const angle = open ? -156 : hover ? -18 : 0;

  return (
    <div
      className="rm-bco"
      data-craft="book-cover-open"
      data-still={reducedMotion}
      data-obsidian={obsidian}
      style={
        {
          "--bco-ms": `${ms}ms`,
          "--bco-p": `${depth * 55}px`,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-bco{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4cqw;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        [data-theme="dark"] .rm-bco{background:#111112;color:#F4F4F5}
        .rm-bco *{box-sizing:border-box}
        .bco-scene{perspective:var(--bco-p);display:grid;place-items:center}
        .bco-book{position:relative;width:31cqw;height:41cqw;transform-style:preserve-3d;transition:transform var(--bco-ms) var(--settle)}
        .bco-page{position:absolute;inset:0;border-radius:0 1.8cqw 1.8cqw 0;background:#FFFFFF;color:#18181B;padding:4.6cqw 3.8cqw;border:1px solid rgba(0,0,0,.07);display:flex;flex-direction:column;justify-content:space-between;box-shadow:0 2.4cqw 4.8cqw -1.6cqw rgba(0,0,0,.18),inset 1.2cqw 0 2.4cqw -1.4cqw rgba(0,0,0,.14)}
        .bco-page strong{font-size:3.36cqw;font-weight:660;letter-spacing:-.02em;line-height:1.15}
        .bco-page p{margin:0;font-size:2.6cqw;line-height:1.55;opacity:.58}
        .bco-page small{font-size:2.44cqw;opacity:.42;letter-spacing:.12em}
        .bco-cover{appearance:none;border:0;padding:0;position:absolute;inset:0;transform-origin:0% 50%;transform-style:preserve-3d;cursor:pointer;background:transparent;transition:transform var(--bco-ms) var(--settle)}
        .bco-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:0 1.8cqw 1.8cqw 0;overflow:hidden}
        .bco-front{background:#E0311F;color:#FFFFFF;padding:4.6cqw 3.8cqw;display:flex;flex-direction:column;justify-content:space-between;text-align:left;box-shadow:inset 1.4cqw 0 0 rgba(0,0,0,.14),0 2.2cqw 4.2cqw -1.4cqw rgba(0,0,0,.22)}
        .rm-bco[data-obsidian="true"] .bco-front{background:#18181B;box-shadow:inset 1.4cqw 0 0 rgba(255,255,255,.06),0 2.2cqw 4.2cqw -1.4cqw rgba(0,0,0,.4)}
        .bco-front small{font-size:2.44cqw;letter-spacing:.16em;opacity:.72;font-weight:600}
        .bco-front strong{font-size:4.1cqw;font-weight:680;letter-spacing:-.03em;line-height:1.06}
        .bco-back{background:#FAFAFA;border:1px solid rgba(0,0,0,.07);border-radius:1.8cqw 0 0 1.8cqw;transform:rotateY(180deg);display:flex;flex-direction:column;justify-content:flex-end;padding:4cqw;color:#71717A;font-size:2.44cqw;letter-spacing:.12em;box-shadow:inset -1.2cqw 0 2.4cqw -1.4cqw rgba(0,0,0,.12)}
        .bco-btn{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.72cqw;font-weight:580;padding:1.48cqw 2.4cqw;border-radius:99px;cursor:pointer;transition:background-color 160ms ease,transform 140ms ease}
        .bco-btn:hover{background:rgba(128,128,128,.2)}
        .bco-btn:active{transform:scale(.95)}
        @media(prefers-reduced-motion:reduce){.rm-bco *{transition:none!important}}
      `}</style>

      <div className="bco-scene">
        <div
          className="bco-book"
          style={{
            transform: `translateX(${open ? 14 : 0}cqw)`,
          }}
        >
          <div className="bco-page" aria-hidden={!open}>
            <div>
              <strong>{lang === "zh" ? "秩序与节奏" : "Order & Rhythm"}</strong>
            </div>
            <p>
              {lang === "zh"
                ? "好的界面像精装书一样有物理重量与清晰层级。"
                : "Great interfaces carry the calm weight of printed books."}
            </p>
            <small>P. 001</small>
          </div>

          <button
            type="button"
            className="bco-cover"
            aria-expanded={open}
            aria-label={
              open
                ? lang === "zh"
                  ? "合上封面"
                  : "Close book"
                : lang === "zh"
                  ? "翻开封面"
                  : "Open book"
            }
            style={{ transform: `rotateY(${angle}deg)` }}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setHover(true);
            }}
            onPointerLeave={() => setHover(false)}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="bco-face bco-front">
              <small>№ 04 · 2026</small>
              <strong>{lang === "zh" ? "瑞士\n网格" : "Swiss\nGrid"}</strong>
              <small>{lang === "zh" ? "精装典藏" : "MONOGRAPH"}</small>
            </span>
            <span className="bco-face bco-back" aria-hidden>
              EX LIBRIS · 2026
            </span>
          </button>
        </div>
      </div>

      <button
        type="button"
        className="bco-btn"
        onClick={() => setOpen((v) => !v)}
      >
        {open
          ? lang === "zh"
            ? "合上书封"
            : "Close Cover"
          : lang === "zh"
            ? "翻开阅读"
            : "Open Cover"}
      </button>
    </div>
  );
}
