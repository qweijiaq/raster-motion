"use client";
import React, { useEffect, useRef, useState } from "react";

function DigitTile({
  digit,
  delay,
  ms,
  flipKey,
  dark,
}: {
  digit: string;
  delay: number;
  ms: number;
  flipKey: number;
  dark: boolean;
}) {
  const [prev, setPrev] = useState(digit);
  const [flipping, setFlipping] = useState(false);
  const lastKey = useRef(flipKey);
  const lastDigit = useRef(digit);

  useEffect(() => {
    if (flipKey === lastKey.current) return;
    lastKey.current = flipKey;
    const old = lastDigit.current;
    lastDigit.current = digit;
    if (old === digit || ms <= 0) {
      setPrev(digit);
      setFlipping(false);
      return;
    }
    setPrev(old);
    setFlipping(true);
    const t = window.setTimeout(
      () => {
        setPrev(digit);
        setFlipping(false);
      },
      delay + ms + 30,
    );
    return () => window.clearTimeout(t);
  }, [digit, delay, ms, flipKey]);

  return (
    <div
      className="fc-tile"
      data-dark={dark}
      style={
        {
          "--fc-ms": ms + "ms",
          "--fc-delay": delay + "ms",
        } as React.CSSProperties
      }
      aria-hidden
    >
      <div className="fc-half fc-top">
        <span>{digit}</span>
      </div>
      <div className="fc-half fc-bottom">
        <span>{flipping ? prev : digit}</span>
      </div>
      {flipping && (
        <>
          <div key={"t-" + flipKey} className="fc-half fc-top fc-drop">
            <span>{prev}</span>
          </div>
          <div key={"b-" + flipKey} className="fc-half fc-bottom fc-catch">
            <span>{digit}</span>
          </div>
        </>
      )}
      <i className="fc-hinge" />
      <i className="fc-pin fc-pin-l" />
      <i className="fc-pin fc-pin-r" />
    </div>
  );
}

export function FlipClockTileDemo({
  lang = "zh",
  sceneId = "ivory",
  duration = 420,
  stagger = 45,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  stagger?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "graphite";
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));
  const gap = reducedMotion ? 0 : Math.round(stagger / speedScale);

  const [value, setValue] = useState(24);
  const [flipKey, setFlipKey] = useState(0);

  function go(next: number) {
    const clamped = Math.max(0, Math.min(99, next));
    if (clamped === value) return;
    setValue(clamped);
    setFlipKey((k) => k + 1);
  }

  const str = String(value).padStart(2, "0");

  return (
    <div
      className="rm-fc"
      data-craft="flip-clock-tile"
      data-still={reducedMotion}
      data-dark={dark}
    >
      <style>{`
        .rm-fc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4.4cqw;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-fc[data-dark="true"],[data-theme="dark"] .rm-fc{background:#111112;color:#F4F4F5}
        .rm-fc *{box-sizing:border-box}
        .fc-pair{display:flex;gap:2.4cqw;align-items:center}
        .fc-tile{position:relative;width:23cqw;height:30cqw;perspective:68cqw;border-radius:3.2cqw;box-shadow:0 2.2cqw 4.4cqw -1.6cqw rgba(0,0,0,.16),0 .4cqw 1cqw rgba(0,0,0,.05)}
        .fc-half{position:absolute;left:0;right:0;height:50%;overflow:hidden;display:flex;justify-content:center;background:#FFFFFF;color:#18181B;font-size:19.5cqw;font-weight:650;letter-spacing:-.05em;line-height:1;border:1px solid rgba(0,0,0,.05)}
        .rm-fc[data-dark="true"] .fc-half,[data-theme="dark"] .rm-fc .fc-half{background:#1E1E20;color:#F4F4F5;border-color:rgba(255,255,255,.08)}
        .fc-top{top:0;border-radius:3.2cqw 3.2cqw 0 0;align-items:flex-end;border-bottom:0}
        .fc-top span{transform:translateY(50%)}
        .fc-bottom{bottom:0;border-radius:0 0 3.2cqw 3.2cqw;align-items:flex-start;border-top:0;background:#FAFAFB}
        .rm-fc[data-dark="true"] .fc-bottom,[data-theme="dark"] .rm-fc .fc-bottom{background:#19191B}
        .fc-bottom span{transform:translateY(-50%)}
        .fc-drop{transform-origin:50% 100%;backface-visibility:hidden;z-index:4;animation:fc-drop calc(var(--fc-ms)*.48) cubic-bezier(.32,.08,.72,.28) var(--fc-delay) forwards}
        .fc-catch{transform-origin:50% 0%;backface-visibility:hidden;transform:rotateX(90deg);z-index:5;animation:fc-catch calc(var(--fc-ms)*.52) var(--settle) calc(var(--fc-delay) + var(--fc-ms)*.48) forwards}
        @keyframes fc-drop{0%{transform:rotateX(0deg);filter:brightness(1)}100%{transform:rotateX(-90deg);filter:brightness(.78)}}
        @keyframes fc-catch{0%{transform:rotateX(90deg);filter:brightness(.82)}100%{transform:rotateX(0deg);filter:brightness(1)}}
        .fc-hinge{position:absolute;left:0;right:0;top:50%;height:1.5px;background:rgba(0,0,0,.1);transform:translateY(-50%);z-index:8;pointer-events:none}
        .rm-fc[data-dark="true"] .fc-hinge,[data-theme="dark"] .rm-fc .fc-hinge{background:rgba(0,0,0,.55)}
        .fc-pin{position:absolute;top:50%;width:1cqw;height:2.4cqw;border-radius:99px;background:linear-gradient(180deg,#D4D4D8,#8E8E93);transform:translateY(-50%);z-index:9;pointer-events:none}
        .rm-fc[data-dark="true"] .fc-pin,[data-theme="dark"] .rm-fc .fc-pin{background:linear-gradient(180deg,#52525B,#27272A)}
        .fc-pin-l{left:-.35cqw}
        .fc-pin-r{right:-.35cqw}
        .fc-controls{display:flex;align-items:center;gap:1.8cqw}
        .fc-step{appearance:none;background:#FFFFFF;color:#18181B;width:6.8cqw;height:6.8cqw;border-radius:50%;font:inherit;font-size:3.36cqw;display:grid;place-items:center;cursor:pointer;box-shadow:0 .6cqw 1.4cqw rgba(0,0,0,.06);transition:transform 150ms var(--settle),opacity 150ms ease}
        .rm-fc[data-dark="true"] .fc-step,[data-theme="dark"] .rm-fc .fc-step{background:#1E1E20;color:#F4F4F5;border-color:rgba(255,255,255,.08)}
        .fc-step:active{transform:scale(.92)}
        .fc-step:disabled{opacity:.35;cursor:default}
        .fc-presets{display:flex;gap:.9cqw;padding:0 1.2cqw}
        .fc-preset{appearance:none;border:0;background:rgba(128,128,128,.12);color:inherit;font:inherit;font-size:2.72cqw;font-weight:560;padding:1.48cqw 1.9cqw;border-radius:99px;cursor:pointer;transition:background-color 160ms ease,color 160ms ease,transform 140ms ease}
        .fc-preset[aria-pressed="true"]{background:#18181B;color:#FFFFFF}
        .rm-fc[data-dark="true"] .fc-preset[aria-pressed="true"],[data-theme="dark"] .rm-fc .fc-preset[aria-pressed="true"]{background:#F4F4F5;color:#111112}
        .fc-preset:active{transform:scale(.94)}
        @media(prefers-reduced-motion:reduce){.rm-fc *{animation:none!important;transition:none!important}}
      `}</style>

      <div
        className="fc-pair"
        role="status"
        aria-live="polite"
        aria-label={str}
      >
        <DigitTile
          digit={str[0]}
          delay={0}
          ms={ms}
          flipKey={flipKey}
          dark={dark}
        />
        <DigitTile
          digit={str[1]}
          delay={gap}
          ms={ms}
          flipKey={flipKey}
          dark={dark}
        />
      </div>

      <div className="fc-controls">
        <button
          type="button"
          className="fc-step"
          disabled={value <= 0}
          aria-label={lang === "zh" ? "减少" : "Decrease"}
          onClick={() => go(value - 1)}
        >
          −
        </button>
        <div className="fc-presets">
          {[8, 24, 96].map((n) => (
            <button
              key={n}
              type="button"
              className="fc-preset"
              aria-pressed={value === n}
              onClick={() => go(n)}
            >
              {String(n).padStart(2, "0")}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="fc-step"
          disabled={value >= 99}
          aria-label={lang === "zh" ? "增加" : "Increase"}
          onClick={() => go(value + 1)}
        >
          +
        </button>
      </div>
    </div>
  );
}
