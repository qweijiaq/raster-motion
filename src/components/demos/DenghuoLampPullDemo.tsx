"use client";
import React, { useId, useRef, useState } from "react";

const BOOKS = [
  { no: "01", title: "白夜行", sub: "1999", h: 31, w: 9.2, color: "#1C1C20", accent: "#E4B363" },
  { no: "02", title: "嫌疑人", sub: "2005", h: 27, w: 8.8, color: "#22262C", accent: "#93C5FD" },
  { no: "03", title: "解忧店", sub: "2012", h: 33, w: 9.8, color: "#2A211F", accent: "#F2A65A" },
  { no: "04", title: "秘密", sub: "1998", h: 25, w: 8.4, color: "#202421", accent: "#A7F3D0" },
];

export function DenghuoLampPullDemo({
  sceneId = "studio",
  lang = "zh",
  duration = 420,
  lift = 10,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  lift?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const [lit, setLit] = useState(true);
  const [pick, setPick] = useState(2);
  const [pull, setPull] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<{ active: boolean; y: number; triggered: boolean }>({
    active: false,
    y: 0,
    triggered: false,
  });
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));
  const liftAmt = Math.min(4.8, Math.max(2.6, lift * 0.36));
  const activeBook = BOOKS[pick];

  function onCordDown(e: React.PointerEvent<HTMLButtonElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { active: true, y: e.clientY, triggered: false };
    setDragging(true);
  }

  function onCordMove(e: React.PointerEvent<HTMLButtonElement>) {
    if (!dragRef.current.active) return;
    const raw = Math.max(0, e.clientY - dragRef.current.y);
    const damped = Math.min(26, raw * 0.52);
    setPull(damped);
    if (damped > 15 && !dragRef.current.triggered) {
      dragRef.current.triggered = true;
      setLit((v) => !v);
    }
  }

  function onCordUp() {
    if (!dragRef.current.active) return;
    const didTrigger = dragRef.current.triggered;
    dragRef.current.active = false;
    setDragging(false);
    setPull(0);
    if (!didTrigger) {
      setLit((v) => !v);
    }
  }

  return (
    <div
      className="rm-dlp"
      data-craft="denghuo-lamp-pull"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      lang={lang}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-dlp{container-type:inline-size;position:relative;width:100%;aspect-ratio:4/3;background:radial-gradient(ellipse at 50% 0%,#232227 0%,#121215 62%,#0b0b0d 100%);color:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:7.5cqw;overflow:hidden;user-select:none;font-family:-apple-system,BlinkMacSystemFont,"Helvetica Neue",sans-serif;font-variant-numeric:tabular-nums}
        .dlp-meta{position:absolute;top:4.2cqw;left:5cqw;right:5cqw;display:flex;justify-content:space-between;align-items:center;font:600 1.8cqw ui-monospace,monospace;letter-spacing:.08em;color:rgba(244,244,245,.52);z-index:4}
        .dlp-status{display:inline-flex;align-items:center;gap:1.1cqw;padding:.65cqw 1.6cqw;border-radius:99px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1)}
        .dlp-dot{width:1.1cqw;height:1.1cqw;border-radius:50%;transition:background var(--ms) ease,box-shadow var(--ms) ease}
        .dlp-shade{position:absolute;top:-1cqw;left:50%;transform:translateX(-50%);width:22cqw;height:6.5cqw;border-radius:0 0 11cqw 11cqw;background:linear-gradient(180deg,#2c2c31 0%,#17171a 100%);box-shadow:inset 0 -1px 0 rgba(255,255,255,.14),0 6px 18px rgba(0,0,0,.55);z-index:4}
        .dlp-bulb{position:absolute;top:4.6cqw;left:50%;transform:translateX(-50%);width:6.4cqw;height:3.2cqw;border-radius:0 0 6cqw 6cqw;transition:background var(--ms) ease,box-shadow var(--ms) ease;z-index:3}
        .dlp-cone{position:absolute;top:5cqw;left:50%;transform:translateX(-50%);width:86cqw;height:62cqw;pointer-events:none;transition:opacity var(--ms) cubic-bezier(.22,1,.36,1);z-index:1}
        .dlp-cord{position:absolute;top:4cqw;right:18cqw;appearance:none;border:0;background:transparent;display:flex;flex-direction:column;align-items:center;cursor:grab;z-index:5;padding:0 3cqw 3cqw;touch-action:none}
        .dlp-cord:active{cursor:grabbing}
        .dlp-chain{width:1px;background:repeating-linear-gradient(180deg,rgba(244,244,245,.72) 0 2px,rgba(244,244,245,.18) 2px 4px);transition:height 260ms cubic-bezier(.34,1.5,.64,1)}
        .dlp-chain.is-drag{transition:none}
        .dlp-bead{width:3.2cqw;height:3.2cqw;border-radius:50%;border:1px solid rgba(255,255,255,.32);box-shadow:0 4px 10px rgba(0,0,0,.45),inset 0 1px 1px rgba(255,255,255,.45);transition:background var(--ms) ease,transform 180ms cubic-bezier(.22,1,.36,1)}
        .dlp-cord:hover .dlp-bead{transform:scale(1.12)}
        .dlp-cord-tip{margin-top:1cqw;font:500 1.45cqw ui-monospace,monospace;letter-spacing:.06em;color:rgba(244,244,245,.42)}
        .dlp-shelf-wrap{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;width:62cqw}
        .dlp-shelf{width:100%;display:flex;gap:2.6cqw;align-items:flex-end;justify-content:center;padding:0 3cqw 0;position:relative}
        .dlp-book{position:relative;appearance:none;border:1px solid rgba(255,255,255,.11);border-bottom:0;border-radius:1cqw 1cqw 0 0;color:#F4F4F5;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:2.2cqw 0 2cqw;cursor:pointer;transform-origin:50% 100%;box-shadow:inset 1px 0 0 rgba(255,255,255,.08),inset -2px 0 6px rgba(0,0,0,.35),0 10px 22px -12px rgba(0,0,0,.75);transition:transform var(--ms) cubic-bezier(.22,1,.36,1),box-shadow var(--ms) ease,border-color var(--ms) ease,filter var(--ms) ease}
        .dlp-book .b-no{font:650 1.55cqw ui-monospace,monospace;letter-spacing:.06em;opacity:.75}
        .dlp-book .b-title{writing-mode:vertical-rl;font-size:2.1cqw;font-weight:620;letter-spacing:.22em}
        .dlp-book .b-band{width:58%;height:2px;border-radius:2px;opacity:.55;transition:opacity var(--ms) ease,transform var(--ms) ease}
        .dlp-book[aria-pressed='true']{border-color:rgba(244,201,93,.68);box-shadow:inset 1px 0 0 rgba(255,255,255,.22),0 22px 30px -14px rgba(0,0,0,.9),0 0 24px -8px rgba(244,201,93,.38)}
        .dlp-book[aria-pressed='true'] .b-band{opacity:1;transform:scaleX(1.2)}
        .dlp-plank{width:100%;height:2.4cqw;border-radius:.6cqw;background:linear-gradient(180deg,#3b2f26 0%,#211914 100%);box-shadow:inset 0 1px 0 rgba(255,220,175,.18),0 10px 24px rgba(0,0,0,.75);position:relative}
        .dlp-plank::after{content:"";position:absolute;inset:0;border-radius:inherit;background:radial-gradient(ellipse at 50% 0%,rgba(244,201,93,.22),transparent 70%);opacity:var(--glow,1);transition:opacity var(--ms) ease}
        .dlp-caption{margin-top:2.4cqw;width:100%;display:flex;justify-content:space-between;align-items:center;font-size:1.9cqw;color:rgba(244,244,245,.66)}
        .dlp-caption strong{color:#F4F4F5;font-weight:620;letter-spacing:-.01em}
        .dlp-caption small{font:500 1.65cqw ui-monospace,monospace;color:rgba(244,244,245,.44)}
      `}</style>

      <div className="dlp-meta">
        <span>DENGHUO · 2700K</span>
        <span className="dlp-status">
          <i
            className="dlp-dot"
            style={{
              background: lit ? "#F4C95D" : "#52525B",
              boxShadow: lit ? "0 0 8px #F4C95D" : "none",
            }}
          />
          {lit ? (lang === "zh" ? "灯已亮" : "ON") : lang === "zh" ? "已关灯" : "OFF"}
        </span>
      </div>

      <div className="dlp-shade" />
      <div
        className="dlp-bulb"
        style={{
          background: lit ? "#FFF1C1" : "#27272A",
          boxShadow: lit ? "0 2px 26px 4px rgba(244,201,93,.58)" : "none",
        }}
      />

      <svg
        className="dlp-cone"
        viewBox="0 0 200 140"
        preserveAspectRatio="none"
        style={{ opacity: lit ? 1 : 0 }}
        aria-hidden
      >
        <defs>
          <linearGradient id={`dlp-g-${uid}`} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#F8D98B" stopOpacity="0.46" />
            <stop offset="55%" stopColor="#F4C95D" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#F4C95D" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points="84,0 116,0 198,140 2,140" fill={`url(#dlp-g-${uid})`} />
      </svg>

      <button
        type="button"
        className="dlp-cord"
        onPointerDown={onCordDown}
        onPointerMove={onCordMove}
        onPointerUp={onCordUp}
        onPointerCancel={onCordUp}
        aria-label={lang === "zh" ? "拉动灯绳切换台灯" : "Pull cord to toggle lamp"}
      >
        <span
          className={"dlp-chain" + (dragging ? " is-drag" : "")}
          style={{ height: `calc(15cqw + ${pull}px)` }}
        />
        <span
          className="dlp-bead"
          style={{
            background: lit
              ? "radial-gradient(circle at 35% 30%,#FEF08A,#E0311F)"
              : "radial-gradient(circle at 35% 30%,#71717A,#27272A)",
          }}
        />
        <span className="dlp-cord-tip">{lang === "zh" ? "下拉" : "PULL"}</span>
      </button>

      <div
        className="dlp-shelf-wrap"
        style={{ "--glow": lit ? 1 : 0 } as React.CSSProperties}
      >
        <div className="dlp-shelf">
          {BOOKS.map((b, i) => {
            const on = i === pick;
            return (
              <button
                key={b.no}
                type="button"
                className="dlp-book"
                aria-pressed={on}
                onClick={() => setPick(i)}
                style={{
                  width: b.w + "cqw",
                  height: b.h + "cqw",
                  background: on
                    ? `linear-gradient(160deg,${lit ? "#E0311F" : "#3F3F46"} 0%,${lit ? "#B91C1C" : "#27272A"} 100%)`
                    : `linear-gradient(90deg,rgba(255,255,255,.04) 0%,${b.color} 22%,#141417 100%)`,
                  transform: on
                    ? `translateY(-${liftAmt}cqw) rotate(${i < 2 ? -2.4 : 2.2}deg)`
                    : "none",
                  filter: lit ? "brightness(1)" : "brightness(.58)",
                }}
              >
                <span className="b-no" style={{ color: on ? "#FFF7ED" : b.accent }}>
                  {b.no}
                </span>
                <span className="b-title">{b.title}</span>
                <i className="b-band" style={{ background: on ? "#FEF08A" : b.accent }} />
              </button>
            );
          })}
        </div>
        <div className="dlp-plank" />
        <div className="dlp-caption">
          <span>
            {lang === "zh" ? "当前抽出" : "Selected"} ·{" "}
            <strong>《{activeBook.title}》</strong>
          </span>
          <small>VOL.{activeBook.no} · {activeBook.sub}</small>
        </div>
      </div>
    </div>
  );
}
