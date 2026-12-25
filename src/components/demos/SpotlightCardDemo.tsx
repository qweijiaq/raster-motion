"use client";
import React, { useState } from "react";

export function SpotlightCardDemo({
  lang = "zh",
  sceneId = "dark",
  duration = 260,
  radius = 42,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  radius?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const light = sceneId === "light";
  const ms = reducedMotion
    ? 0
    : Math.max(100, Math.round(duration / speedScale));

  const [pos, setPos] = useState({ x: 50, y: 40 });
  const [hover, setHover] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  return (
    <div
      className="rm-sc"
      data-craft="spotlight-card"
      data-still={reducedMotion}
      data-light={light}
      style={{ "--sc-ms": `${ms}ms` } as React.CSSProperties}
    >
      <style>{`
        .rm-sc{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;perspective:900px;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-sc:not([data-light="true"]),[data-theme="dark"] .rm-sc{background:#111112;color:#F4F4F5}
        .rm-sc *{box-sizing:border-box}
        .sc-card{position:relative;width:62cqw;height:40cqw;border-radius:3.6cqw;overflow:hidden;padding:4.6cqw;display:flex;flex-direction:column;justify-content:space-between;background:#1C1C1F;border:1px solid rgba(255,255,255,.1);box-shadow:0 2.8cqw 5.6cqw -1.8cqw rgba(0,0,0,.62);cursor:crosshair}
        .rm-sc[data-light="true"] .sc-card{background:#FFFFFF;border-color:rgba(0,0,0,.065);color:#18181B;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.14),0 .4cqw 1cqw rgba(0,0,0,.04)}
        [data-theme="dark"] .rm-sc .sc-card{background:#1C1C1F;border-color:rgba(255,255,255,.1);color:#F4F4F5;box-shadow:0 2.8cqw 5.6cqw -1.8cqw rgba(0,0,0,.62)}
        .sc-glow{position:absolute;inset:0;pointer-events:none;transition:opacity var(--sc-ms) ease}
        .sc-top{position:relative;z-index:2;display:flex;justify-content:space-between;align-items:center;font-size:2.64cqw;letter-spacing:.12em;opacity:.7;font-weight:600}
        .sc-dot{width:1.4cqw;height:1.4cqw;border-radius:50%;background:#E0311F}
        .sc-body{position:relative;z-index:2}
        .sc-body strong{display:block;font-size:5.2cqw;font-weight:680;letter-spacing:-.025em;line-height:1.05}
        .sc-body span{display:block;margin-top:1.2cqw;font-size:2.88cqw;opacity:.58}
        @media(prefers-reduced-motion:reduce){.rm-sc *{transition:none!important}}
      `}</style>

      <div
        className="sc-card"
        tabIndex={0}
        role="group"
        aria-label={
          lang === "zh" ? "方向键移动光斑" : "Arrow keys move the light"
        }
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        onKeyDown={(e) => {
          if (!e.key.startsWith("Arrow")) return;
          e.preventDefault();
          setHover(true);
          setPos((old) => ({
            x: Math.max(
              8,
              Math.min(
                92,
                old.x +
                  (e.key === "ArrowRight" ? 8 : e.key === "ArrowLeft" ? -8 : 0),
              ),
            ),
            y: Math.max(
              8,
              Math.min(
                92,
                old.y +
                  (e.key === "ArrowDown" ? 8 : e.key === "ArrowUp" ? -8 : 0),
              ),
            ),
          }));
        }}
        style={{
          transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
          transition: hover
            ? "transform 120ms var(--settle)"
            : `transform ${ms + 140}ms var(--settle)`,
        }}
        onPointerEnter={() => setHover(true)}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          const px = ((e.clientX - r.left) / r.width) * 100;
          const py = ((e.clientY - r.top) / r.height) * 100;
          setPos({ x: px, y: py });
          setTilt({
            rx: ((50 - py) / 50) * 6,
            ry: ((px - 50) / 50) * 7,
          });
        }}
        onPointerLeave={() => {
          setHover(false);
          setTilt({ rx: 0, ry: 0 });
        }}
      >
        <div
          className="sc-glow"
          style={{
            opacity: hover ? 1 : 0.38,
            background: light
              ? `radial-gradient(${radius}cqw circle at ${pos.x}% ${pos.y}%, rgba(224,49,31,.11), transparent 65%)`
              : `radial-gradient(${radius}cqw circle at ${pos.x}% ${pos.y}%, rgba(255,255,255,.16), transparent 65%)`,
          }}
          aria-hidden
        />

        <div className="sc-top">
          <span>SERIES · 2026</span>
          <i className="sc-dot" aria-hidden />
        </div>

        <div className="sc-body">
          <strong>{lang === "zh" ? "随光浮面" : "Specular Surface"}</strong>
          <span>
            {lang === "zh"
              ? "移动光标感受光斑与微倾"
              : "Move cursor across the plane"}
          </span>
        </div>
      </div>
    </div>
  );
}
