"use client";
import React, { useState } from "react";

export function LoupeMagnifierDemo({
  lang = "zh",
  sceneId = "light",
  duration = 240,
  zoom = 18,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  zoom?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(100, Math.round(duration / speedScale));

  const [pos, setPos] = useState({ x: 62, y: 44 });
  const [active, setActive] = useState(false);
  const scale = zoom / 10;

  return (
    <div
      className="rm-lm"
      data-craft="loupe-magnifier"
      data-still={reducedMotion}
      data-dark={dark}
    >
      <style>{`
        .rm-lm{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif}
        .rm-lm[data-dark="true"],[data-theme="dark"] .rm-lm{background:#111112;color:#F4F4F5}
        .rm-lm *{box-sizing:border-box}
        .lm-card{position:relative;width:66cqw;height:44cqw;border-radius:3.4cqw;overflow:hidden;background:#FFFFFF;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.14);cursor:none;touch-action:none}
        .rm-lm[data-dark="true"] .lm-card,[data-theme="dark"] .rm-lm .lm-card{background:#1E1E20;border-color:rgba(255,255,255,.08)}
        .lm-art{position:absolute;inset:0;padding:4.6cqw;display:flex;flex-direction:column;justify-content:space-between;background-image:radial-gradient(rgba(128,128,128,.22) 1px, transparent 1px);background-size:3.2cqw 3.2cqw}
        .lm-art strong{font-size:6.2cqw;font-weight:700;letter-spacing:-.04em;line-height:.98}
        .lm-art span{font-size:2.64cqw;opacity:.5;letter-spacing:.12em;font-weight:600}
        .lm-dot{position:absolute;right:8cqw;top:10cqw;width:16cqw;height:16cqw;border-radius:50%;background:#E0311F}
        .lm-lens{position:absolute;width:19cqw;height:19cqw;border-radius:50%;overflow:hidden;pointer-events:none;border:2px solid #FFFFFF;box-shadow:0 1.4cqw 3.2cqw rgba(0,0,0,.28),inset 0 0 1.4cqw rgba(0,0,0,.12);transform:translate(-50%,-50%);transition:opacity ${ms}ms ease}
        .lm-lens-inner{position:absolute;width:66cqw;height:44cqw;transform-origin:0 0}
        @media(prefers-reduced-motion:reduce){.rm-lm *{transition:none!important}}
      `}</style>

      <div
        className="lm-card"
        tabIndex={0}
        role="group"
        aria-label={
          lang === "zh" ? "方向键移动放大镜" : "Arrow keys move the lens"
        }
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
        onKeyDown={(e) => {
          if (!e.key.startsWith("Arrow")) return;
          e.preventDefault();
          setActive(true);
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
        onPointerEnter={() => setActive(true)}
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          setActive(true);
          setPos({
            x: Math.max(
              10,
              Math.min(90, ((e.clientX - r.left) / r.width) * 100),
            ),
            y: Math.max(
              14,
              Math.min(86, ((e.clientY - r.top) / r.height) * 100),
            ),
          });
        }}
        onPointerLeave={() => setActive(false)}
      >
        <div className="lm-art">
          <span>
            {lang === "zh" ? "光学放大镜 · 移动查看" : "OPTICAL LOUPE · 1.8×"}
          </span>
          <i className="lm-dot" aria-hidden />
          <strong>
            HELVETICA
            <br />
            NEUE
          </strong>
        </div>

        <div
          className="lm-lens"
          style={{
            left: `${pos.x}%`,
            top: `${pos.y}%`,
            opacity: active ? 1 : 0.96,
          }}
          aria-hidden
        >
          <div
            className="lm-lens-inner"
            style={{
              left: `${(9.5 - pos.x * 0.66 * scale).toFixed(2)}cqw`,
              top: `${(9.5 - pos.y * 0.44 * scale).toFixed(2)}cqw`,
              transform: `scale(${scale})`,
              background: dark ? "#1E1E20" : "#FFFFFF",
            }}
          >
            <div className="lm-art">
              <span>
                {lang === "zh"
                  ? "光学放大镜 · 移动查看"
                  : "OPTICAL LOUPE · 1.8×"}
              </span>
              <i className="lm-dot" />
              <strong>
                HELVETICA
                <br />
                NEUE
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
