"use client";
import React, { useRef, useState } from "react";

const EXISTING = [
  { no: "01", title: "网格系统", h: 25, w: 9.2, bg: "#1C1C20" },
  { no: "02", title: "排版与留白", h: 22, w: 8.6, bg: "#2B2B30" },
  { no: "03", title: "色彩构成", h: 27, w: 9.4, bg: "#18181B" },
];

export function ReadingShelfEpubShelveDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 460,
  drop = 24,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  drop?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const [placed, setPlaced] = useState(true);
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startRef = useRef({ active: false, y: 0 });
  const ms = reducedMotion ? 0 : Math.max(140, Math.round(duration / speedScale));
  const hoverOffset = Math.max(8, drop * 0.42);

  function onDown(e: React.PointerEvent<HTMLButtonElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    startRef.current = { active: true, y: e.clientY };
    setDragging(true);
  }
  function onMove(e: React.PointerEvent<HTMLButtonElement>) {
    if (!startRef.current.active) return;
    const dy = Math.max(-28, Math.min(28, e.clientY - startRef.current.y));
    setDragY(dy);
  }
  function onUp() {
    if (!startRef.current.active) return;
    startRef.current.active = false;
    setDragging(false);
    if (dragY > 10) setPlaced(true);
    else if (dragY < -10) setPlaced(false);
    else setPlaced((v) => !v);
    setDragY(0);
  }

  return (
    <div
      className="rm-res"
      data-craft="readingshelf-epub-shelve"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-res{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3.2cqw;padding:5cqw 5cqw 6.5cqw;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums;color:#18181B}
        :is([data-theme='dark'] .rm-res,.rm-res[data-dark='true']){background:#111113;color:#F4F4F5}
        .res-meta{width:64cqw;display:flex;justify-content:space-between;align-items:center;margin-bottom:auto}
        .res-meta small{font:600 1.6cqw ui-monospace,monospace;letter-spacing:.08em;color:#71717A}
        .res-meta span{font:650 1.65cqw ui-monospace,monospace;padding:.4cqw 1.4cqw;border-radius:99px;background:rgba(24,24,27,.07);transition:all var(--ms) ease}
        :is([data-theme='dark'] .rm-res,.rm-res[data-dark='true']) .res-meta span{background:rgba(255,255,255,.09)}
        .res-stage{width:64cqw;display:flex;flex-direction:column;align-items:center}
        .res-shelf{width:100%;display:flex;gap:2.2cqw;align-items:flex-end;justify-content:center;padding:0 3cqw;position:relative}
        .res-bookend{width:1.4cqw;height:14cqw;border-radius:.4cqw;background:linear-gradient(180deg,#52525B,#27272A);box-shadow:0 4px 10px -4px rgba(0,0,0,.35)}
        .res-spine{border-radius:.9cqw .9cqw 0 0;color:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:1.8cqw 0;box-shadow:inset 1px 0 0 rgba(255,255,255,.12),0 10px 18px -12px rgba(0,0,0,.45);transform-origin:0 100%;transition:transform var(--ms) cubic-bezier(.22,1,.36,1)}
        .res-spine small{font:600 1.4cqw ui-monospace,monospace;opacity:.65}
        .res-spine span{writing-mode:vertical-rl;font-size:1.75cqw;font-weight:580;letter-spacing:.14em}
        .res-slot{position:relative;width:9.8cqw;height:26cqw;border:1.5px dashed rgba(224,49,31,.42);border-bottom:0;border-radius:.9cqw .9cqw 0 0;background:rgba(224,49,31,.035)}
        .res-new{position:absolute;inset:-1px;appearance:none;border:0;border-radius:.9cqw .9cqw 0 0;background:linear-gradient(160deg,#E83D2A 0%,#C22414 100%);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:1.8cqw 0;cursor:grab;touch-action:none;box-shadow:inset 1px 0 0 rgba(255,255,255,.28),0 16px 28px -14px rgba(224,49,31,.6);transition:transform var(--ms) cubic-bezier(.34,1.35,.64,1),opacity var(--ms) ease}
        .res-new.is-drag{transition:none;cursor:grabbing}
        .res-new small{font:700 1.4cqw ui-monospace,monospace;letter-spacing:.04em}
        .res-new span{writing-mode:vertical-rl;font-size:1.85cqw;font-weight:680;letter-spacing:.18em}
        .res-plank{width:100%;height:2.1cqw;border-radius:.6cqw;background:linear-gradient(180deg,#4a3a2f 0%,#2b2019 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 10px 22px -12px rgba(0,0,0,.55)}
        :is([data-theme='dark'] .rm-res,.rm-res[data-dark='true']) .res-plank{background:linear-gradient(180deg,#3f3f46 0%,#232327 100%)}
        .res-btn{appearance:none;border:0;background:#18181B;color:#fff;padding:1.05cqw 3.2cqw;border-radius:99px;font-size:1.95cqw;font-weight:620;cursor:pointer;transition:transform 160ms ease}
        :is([data-theme='dark'] .rm-res,.rm-res[data-dark='true']) .res-btn{background:#F4F4F5;color:#111113}
        .res-btn:active{transform:scale(.95)}
      `}</style>

      <div className="res-meta">
        <small>READINGSHELF · EPUB IMPORT</small>
        <span style={{ color: placed ? "#15803D" : "#E0311F" }}>
          {placed ? "SHELVED · 328p" : "FLOATING · DROP"}
        </span>
      </div>

      <div className="res-stage">
        <div className="res-shelf">
          <div className="res-bookend" aria-hidden />
          {EXISTING.map((b, i) => (
            <div
              key={b.no}
              className="res-spine"
              style={{
                width: b.w + "cqw",
                height: b.h + "cqw",
                background: b.bg,
                transform:
                  placed && i === 2
                    ? "rotate(-1.8deg)"
                    : "none",
              }}
            >
              <small>{b.no}</small>
              <span>{b.title}</span>
            </div>
          ))}
          <div className="res-slot">
            <button
              type="button"
              className={"res-new" + (dragging ? " is-drag" : "")}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              style={{
                transform: `translateY(${(placed ? 0 : -hoverOffset) + dragY * 0.25}cqw)`,
                opacity: placed ? 1 : 0.86,
              }}
              aria-label={lang === "zh" ? "拖拽或点击上架 EPUB 新书" : "Drag or click to shelve EPUB"}
            >
              <small>EPUB</small>
              <span>{lang === "zh" ? "交互沉思录" : "Craft"}</span>
            </button>
          </div>
          <div className="res-bookend" aria-hidden />
        </div>
        <div className="res-plank" />
      </div>

      <button type="button" className="res-btn" onClick={() => setPlaced((v) => !v)}>
        {placed
          ? lang === "zh"
            ? "取出待放"
            : "Lift book"
          : lang === "zh"
            ? "落位上架 ↓"
            : "Shelve EPUB ↓"}
      </button>
    </div>
  );
}
