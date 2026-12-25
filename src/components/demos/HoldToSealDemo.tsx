"use client";
import React, { useEffect, useRef, useState } from "react";

export function HoldToSealDemo({
  lang = "zh",
  sceneId = "publish",
  duration = 860,
  recoil = 260,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  recoil?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const destructive = sceneId === "delete";
  const holdMs = Math.max(240, Math.round(duration / speedScale));
  const backMs = reducedMotion
    ? 0
    : Math.max(100, Math.round(recoil / speedScale));

  const [progress, setProgress] = useState(0); // 0..1
  const [holding, setHolding] = useState(false);
  const [done, setDone] = useState(false);
  const [burst, setBurst] = useState(0);

  const raf = useRef(0);
  const progRef = useRef(0);
  progRef.current = progress;

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  function startHold() {
    if (done) {
      setDone(false);
      setProgress(0);
      return;
    }
    cancelAnimationFrame(raf.current);
    setHolding(true);
    const startP = progRef.current;
    const t0 = performance.now();
    const remain = Math.max(80, holdMs * (1 - startP));
    const tick = (now: number) => {
      const next = Math.min(1, startP + ((now - t0) / remain) * (1 - startP));
      setProgress(next);
      if (next >= 1) {
        setHolding(false);
        setDone(true);
        setBurst((b) => b + 1);
      } else {
        raf.current = requestAnimationFrame(tick);
      }
    };
    raf.current = requestAnimationFrame(tick);
  }

  function releaseHold() {
    if (done) return;
    cancelAnimationFrame(raf.current);
    setHolding(false);
    const startP = progRef.current;
    if (startP <= 0.002) return;
    if (backMs <= 0) {
      setProgress(0);
      return;
    }
    const t0 = performance.now();
    const tick = (now: number) => {
      const raw = Math.min(1, (now - t0) / backMs);
      const eased = 1 - Math.pow(1 - raw, 3);
      setProgress(startP * (1 - eased));
      if (raw < 1) raf.current = requestAnimationFrame(tick);
      else setProgress(0);
    };
    raf.current = requestAnimationFrame(tick);
  }

  const accent = destructive ? "#E0311F" : "#18181B";
  const ringCircum = 2 * Math.PI * 8.5;

  return (
    <div
      className="rm-hs"
      data-craft="hold-to-seal"
      data-still={reducedMotion}
      style={
        {
          "--hs-accent": accent,
          "--hs-prog": progress,
        } as React.CSSProperties
      }
    >
      <style>{`
        .rm-hs{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:6cqw 8cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-hs{background:#111112;color:#F4F4F5}
        .rm-hs *{box-sizing:border-box}
        .hs-card{position:relative;width:68cqw;background:#FFFFFF;border-radius:3.6cqw;padding:4.6cqw 4.8cqw 4.2cqw;display:flex;flex-direction:column;gap:4.4cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.12),0 .4cqw 1cqw rgba(0,0,0,.04)}
        [data-theme="dark"] .hs-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.4cqw 5cqw -1.4cqw rgba(0,0,0,.55)}
        .hs-head{display:flex;align-items:flex-start;justify-content:space-between}
        .hs-title{font-size:4cqw;font-weight:650;letter-spacing:-.03em;line-height:1.15}
        .hs-sub{font-size:2.8cqw;color:var(--sub);margin-top:.8cqw}
        .hs-dot{width:1.6cqw;height:1.6cqw;border-radius:50%;background:#E4E4E7;margin-top:.8cqw;transition:background-color 260ms ease,transform 280ms cubic-bezier(.34,1.45,.64,1)}
        [data-theme="dark"] .hs-dot{background:#323236}
        .hs-dot.is-on{background:${destructive ? "#E0311F" : "#16A34A"};transform:scale(1.2)}
        .hs-btn-wrap{position:relative}
        .hs-halo{position:absolute;inset:0;border-radius:99px;border:2px solid var(--hs-accent);pointer-events:none;animation:hs-pop 520ms var(--settle) forwards}
        @keyframes hs-pop{from{opacity:.7;transform:scale(.96)}to{opacity:0;transform:scale(1.16)}}
        .hs-btn{appearance:none;border:0;width:100%;height:11.6cqw;border-radius:99px;position:relative;overflow:hidden;cursor:pointer;touch-action:none;background:#F4F4F5;color:#18181B;font:inherit;font-size:3.13cqw;font-weight:600;display:flex;align-items:center;justify-content:center;gap:1.8cqw;transition:transform 180ms var(--settle),background-color 240ms ease,color 240ms ease}
        [data-theme="dark"] .hs-btn{background:#2B2B2E;color:#F4F4F5}
        .hs-btn.is-hold{transform:scale(.97)}
        .hs-btn.is-done{background:${destructive ? "#E0311F" : "#18181B"};color:#FFFFFF}
        [data-theme="dark"] .hs-btn.is-done{background:${destructive ? "#E0311F" : "#F4F4F5"};color:${destructive ? "#FFFFFF" : "#111112"}}
        .hs-fill{position:absolute;inset:0;background:${destructive ? "#E0311F" : "#18181B"};transform-origin:0% 50%;pointer-events:none;opacity:.14}
        [data-theme="dark"] .hs-fill{background:${destructive ? "#E0311F" : "#FFFFFF"};opacity:.18}
        .hs-icon{width:4.4cqw;height:4.4cqw;position:relative;z-index:2;flex-shrink:0}
        .hs-label{position:relative;z-index:2}
        .hs-pct{position:relative;z-index:2;margin-left:auto;margin-right:.8cqw;font-size:2.8cqw;opacity:.7;font-weight:560}
        @media(prefers-reduced-motion:reduce){.rm-hs *{animation:none!important;transition:none!important}}
      `}</style>

      <div className="hs-card">
        <div className="hs-head">
          <div>
            <div className="hs-title">
              {destructive
                ? cn
                  ? "删除归档"
                  : "Delete Archive"
                : cn
                  ? "发布样刊"
                  : "Publish Issue"}
            </div>
            <div className="hs-sub">
              {destructive
                ? cn
                  ? "142 份草稿 · 不可恢复"
                  : "142 drafts · permanent"
                : "v2.4 · 48 pages"}
            </div>
          </div>
          <i className={done ? "hs-dot is-on" : "hs-dot"} aria-hidden />
        </div>

        <div className="hs-btn-wrap">
          {burst > 0 && done && (
            <span key={burst} className="hs-halo" aria-hidden />
          )}
          <button
            type="button"
            className={
              done ? "hs-btn is-done" : holding ? "hs-btn is-hold" : "hs-btn"
            }
            aria-pressed={done}
            data-region=""
            data-hold={holdMs}
            onPointerDown={(e) => {
              if (e.button !== 0 || (!e.isPrimary && e.isTrusted)) return;
              if (e.isTrusted && e.currentTarget.isConnected)
                e.currentTarget.setPointerCapture(e.pointerId);
              startHold();
            }}
            onPointerUp={releaseHold}
            onPointerCancel={releaseHold}
            onLostPointerCapture={() => {
              if (holding) releaseHold();
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                e.preventDefault();
                e.stopPropagation();
                releaseHold();
                return;
              }
              if ((e.key === " " || e.key === "Enter") && !e.repeat) {
                e.preventDefault();
                startHold();
              }
            }}
            onKeyUp={(e) => {
              if (e.key === " " || e.key === "Enter") releaseHold();
            }}
            onBlur={releaseHold}
          >
            {!done && (
              <span
                className="hs-fill"
                style={{ transform: `scaleX(${progress.toFixed(4)})` }}
                aria-hidden
              />
            )}
            <svg
              className="hs-icon"
              viewBox="0 0 22 22"
              fill="none"
              aria-hidden
            >
              {done ? (
                <path
                  d="M5.5 11.5L9.2 15.2L16.8 7.6"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <>
                  <circle
                    cx="11"
                    cy="11"
                    r="8.5"
                    stroke="currentColor"
                    strokeOpacity=".22"
                    strokeWidth="2"
                  />
                  <circle
                    cx="11"
                    cy="11"
                    r="8.5"
                    stroke={destructive ? "#E0311F" : "currentColor"}
                    strokeWidth="2"
                    strokeDasharray={ringCircum}
                    strokeDashoffset={ringCircum * (1 - progress)}
                    strokeLinecap="round"
                    transform="rotate(-90 11 11)"
                  />
                </>
              )}
            </svg>
            <span className="hs-label">
              {done
                ? destructive
                  ? cn
                    ? "已删除"
                    : "Deleted"
                  : cn
                    ? "已发布"
                    : "Published"
                : destructive
                  ? cn
                    ? "长按删除"
                    : "Hold to delete"
                  : cn
                    ? "长按发布"
                    : "Hold to publish"}
            </span>
            {!done && progress > 0.02 && (
              <span className="hs-pct">{Math.round(progress * 100)}%</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
