"use client";
import React, { useState } from "react";

const TARGET = [2, 4, 8];

export function CombinationLockDialDemo({
  lang = "zh",
  sceneId = "brass",
  duration = 420,
  detent = 14,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  detent?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.max(100, Math.round(duration / speedScale));
  const [digits, setDigits] = useState([2, 4, 7]);
  const unlocked = digits.every((d, i) => d === TARGET[i]);
  const shackle = sceneId === "dark" ? "#71717A" : "#A1A1AA";

  function spin(i: number, by = 1) {
    setDigits((prev) =>
      prev.map((d, idx) => (idx === i ? (d + by + 10) % 10 : d)),
    );
  }

  return (
    <div
      className="rm-cld"
      data-craft="combination-lock-dial"
      data-wave=""
      data-still={reducedMotion}
      style={
        {
          "--cld-ms": ms + "ms",
          "--cld-det": detent * 0.08 + "cqw",
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-cld{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3cqw;padding:4cqw;position:relative;overflow:hidden;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-cld{background:#111112;color:#F4F4F5}
        .rm-cld *{box-sizing:border-box}
        .cld-lock{position:relative;display:flex;flex-direction:column;align-items:center}
        .cld-shackle{width:24cqw;height:16cqw;border:2.6cqw solid ${shackle};border-bottom:0;border-radius:12cqw 12cqw 0 0;margin-bottom:-2.4cqw;transform:translateY(0);transition:transform var(--cld-ms) cubic-bezier(.34,1.5,.64,1)}
        .cld-shackle.is-open{transform:translateY(-6.2cqw)}
        .cld-body{position:relative;z-index:2;width:44cqw;height:26cqw;background:#18181B;border-radius:3.2cqw;box-shadow:0 2.2cqw 4.2cqw rgba(0,0,0,.22);display:flex;align-items:center;justify-content:center;gap:2.4cqw;padding:0 4cqw}
        [data-theme="dark"] .cld-body{background:#27272A}
        .cld-wheel{appearance:none;border:0;width:9.5cqw;height:15cqw;border-radius:1.4cqw;background:linear-gradient(180deg,#A1A1AA,#FFFFFF 35%,#FFFFFF 65%,#71717A);color:#18181B;font:inherit;font-size:6.2cqw;font-weight:660;cursor:pointer;box-shadow:inset 0 0 .8cqw rgba(0,0,0,.25);transition:transform 140ms cubic-bezier(.34,1.4,.64,1)}
        .cld-wheel:active{transform:translateY(var(--cld-det)) scale(.95)}
        .cld-status{font-size:2.83cqw;font-weight:620;color:#8E8E93}
        .cld-status.is-ok{color:#16A34A}
        @media(prefers-reduced-motion:reduce){.rm-cld *{transition:none!important}}
      .cld-wheel{overflow:hidden;--beat:var(--cld-ms)}.cld-wheel:focus-visible{color:var(--signal)}.cld-shackle.is-open{transition-delay:calc(var(--cld-ms)*.24)}.cld-status.is-ok{color:var(--signal-ink)}
`}</style>
      <div className="cld-lock">
        <div className={`cld-shackle ${unlocked ? "is-open" : ""}`} />
        <div className="cld-body">
          {digits.map((d, i) => (
            <button
              key={i}
              type="button"
              className="cld-wheel"
              role="spinbutton"
              aria-valuemin={0}
              aria-valuemax={9}
              aria-valuenow={d}
              onClick={() => spin(i)}
              onKeyDown={(e) => {
                if (["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) {
                  e.preventDefault();
                  spin(
                    i,
                    e.key === "Home"
                      ? -d
                      : e.key === "End"
                        ? 9 - d
                        : e.key === "ArrowUp"
                          ? 1
                          : -1,
                  );
                }
              }}
              aria-label={(cn ? "拨轮 " : "Dial ") + (i + 1)}
            >
              <span className="wave-step" key={d}>
                {d}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div role="status" className={`cld-status ${unlocked ? "is-ok" : ""}`}>
        {unlocked
          ? cn
            ? "已解锁 · 锁梁弹开"
            : "Unlocked"
          : cn
            ? "目标密码 2 · 4 · 8，点击拨轮"
            : "Align 2 · 4 · 8 to unlock"}
      </div>
    </div>
  );
}
