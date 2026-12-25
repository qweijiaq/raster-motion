"use client";
import React, { useEffect, useState } from "react";

export function PinPadDemo({
  lang = "zh",
  sceneId = "paper",
  duration = 360,
  shake = 10,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  shake?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const dark = sceneId === "dark";
  const ms = reducedMotion
    ? 0
    : Math.max(140, Math.round(duration / speedScale));

  const [code, setCode] = useState("");
  const [state, setState] = useState<"idle" | "error" | "ok">("idle");

  useEffect(() => {
    if (code.length < 4) return;
    const t = window.setTimeout(() => {
      if (code === "2026") {
        setState("ok");
      } else {
        setState("error");
        window.setTimeout(
          () => {
            setCode("");
            setState("idle");
          },
          Math.max(380, ms),
        );
      }
    }, 120);
    return () => window.clearTimeout(t);
  }, [code, ms]);

  const press = (d: string) => {
    if (state !== "idle") {
      if (state === "ok") {
        setState("idle");
        setCode(d);
      }
      return;
    }
    if (code.length < 4) setCode((c) => c + d);
  };

  return (
    <div
      className="rm-pp"
      data-craft="pin-pad"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--pp-shake": `${shake}px` } as React.CSSProperties}
    >
      <style>{`
        .rm-pp{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:4cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-pp[data-dark="true"],[data-theme="dark"] .rm-pp{background:#111112;color:#F4F4F5}
        .rm-pp *{box-sizing:border-box}
        .pp-card{width:42cqw;background:#FFFFFF;border-radius:3.6cqw;padding:3.8cqw 4.2cqw;box-shadow:var(--lift-shadow);display:flex;flex-direction:column;align-items:center;gap:2.6cqw}
        .rm-pp[data-dark="true"] .pp-card,[data-theme="dark"] .rm-pp .pp-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:var(--lift-shadow)}
        .pp-dots{display:flex;gap:2.4cqw;height:2.4cqw;align-items:center}
        .pp-dots[data-state="error"]{animation:pp-shake 360ms cubic-bezier(.36,.07,.19,.97)}
        @keyframes pp-shake{10%,90%{transform:translateX(calc(var(--pp-shake) * -.3))}20%,80%{transform:translateX(calc(var(--pp-shake) * .6))}30%,50%,70%{transform:translateX(calc(var(--pp-shake) * -1))}40%,60%{transform:translateX(var(--pp-shake))}}
        .pp-dot{width:2.1cqw;height:2.1cqw;border-radius:50%;border:1.5px solid rgba(128,128,128,.4);transition:transform 180ms cubic-bezier(.34,1.56,.64,1),background-color 160ms ease,border-color 160ms ease}
        .pp-dot[data-on="true"]{background:#18181B;border-color:#18181B;transform:scale(1.12)}
        .rm-pp[data-dark="true"] .pp-dot[data-on="true"],[data-theme="dark"] .rm-pp .pp-dot[data-on="true"]{background:#F4F4F5;border-color:#F4F4F5}
        .pp-dots[data-state="error"] .pp-dot{background:#E0311F;border-color:#E0311F}
        .pp-dots[data-state="ok"] .pp-dot{background:#16A34A;border-color:#16A34A;transform:scale(1.2)}
        .pp-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:1.5cqw;width:100%}
        .pp-key{appearance:none;border:0;height:6.6cqw;border-radius:50%;background:rgba(128,128,128,.09);color:inherit;font:inherit;font-size:3.29cqw;font-weight:560;cursor:pointer;display:grid;place-items:center;transition:background-color 140ms ease,transform 120ms var(--settle)}
        .pp-key:hover{background:rgba(128,128,128,.16)}
        .pp-key:active{transform:scale(.88)}
        .pp-key[data-ghost="true"]{background:transparent;font-size:2.64cqw;opacity:.55}
        .pp-hint{font-size:2.52cqw;opacity:.68;letter-spacing:.08em}
        @media(prefers-reduced-motion:reduce){.rm-pp *{animation:none!important;transition:none!important}}
      `}</style>

      <div className="pp-card">
        <div className="pp-dots" data-state={state} aria-live="polite">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="pp-dot" data-on={i < code.length} />
          ))}
        </div>

        <div className="pp-grid">
          {["1", "2", "3", "4", "5", "6", "7", "8", "9"].map((d) => (
            <button
              key={d}
              type="button"
              className="pp-key"
              onClick={() => press(d)}
            >
              {d}
            </button>
          ))}
          <button
            type="button"
            className="pp-key"
            data-ghost="true"
            onClick={() => {
              setState("idle");
              setCode("2026");
            }}
          >
            {lang === "zh" ? "填入" : "FILL"}
          </button>
          <button type="button" className="pp-key" onClick={() => press("0")}>
            0
          </button>
          <button
            type="button"
            className="pp-key"
            data-ghost="true"
            aria-label={lang === "zh" ? "退格" : "Backspace"}
            onClick={() => {
              setState("idle");
              setCode((c) => c.slice(0, -1));
            }}
          >
            ⌫
          </button>
        </div>

        <span className="pp-hint">
          {state === "ok"
            ? lang === "zh"
              ? "已解锁 · 点击重输"
              : "UNLOCKED"
            : state === "error"
              ? lang === "zh"
                ? "口令错误"
                : "TRY AGAIN"
              : "PIN 2026"}
        </span>
      </div>
    </div>
  );
}
