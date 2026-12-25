"use client";
import React, { useEffect, useRef, useState } from "react";

const SEED_FEED = [
  {
    id: 1,
    title: { zh: "网格与呼吸感", en: "Grid & Breathing Room" },
    meta: "09:41",
  },
  {
    id: 2,
    title: { zh: "纸张折痕光影", en: "Paper Crease Shading" },
    meta: "09:12",
  },
  {
    id: 3,
    title: { zh: "阻尼回弹曲线", en: "Damped Spring Curves" },
    meta: "08:50",
  },
];
const EXTRA_FEED = [
  { zh: "金属银环高光", en: "Metallic Ring Specular" },
  { zh: "磁吸高斯衰减", en: "Gaussian Dock Falloff" },
  { zh: "光学景深合焦", en: "Optical Plane Lock" },
  { zh: "齿孔张力回弹", en: "Perforation Recoil" },
];

export function PullToRefreshDemo({
  lang = "zh",
  sceneId = "feed",
  duration = 420,
  threshold = 56,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  threshold?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const inbox = sceneId === "inbox";
  const ms = reducedMotion
    ? 0
    : Math.max(150, Math.round(duration / speedScale));

  const [items, setItems] = useState(SEED_FEED);
  const [pull, setPull] = useState(0); // px in cqw-relative scale (0..18)
  const [dragging, setDragging] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const startY = useRef(0);
  const counter = useRef(0);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const holdCqw = 10.5;
  const triggerRatio = Math.max(0.5, Math.min(1, threshold / 68));
  const progress = Math.max(0, Math.min(1, pull / (holdCqw * triggerRatio)));
  const litSpokes = refreshing ? 12 : Math.round(progress * 12);

  function commitRefresh() {
    if (refreshing) return;
    setDragging(false);
    setRefreshing(true);
    setPull(holdCqw);
    timer.current = window.setTimeout(() => {
      const next = EXTRA_FEED[counter.current % EXTRA_FEED.length];
      counter.current += 1;
      setItems((old) => [
        {
          id: 100 + counter.current,
          title: next,
          meta: cn ? "刚刚" : "Just now",
        },
        ...old.slice(0, 2),
      ]);
      setRefreshing(false);
      setPull(0);
    }, 640);
  }

  return (
    <div
      className="rm-ptr"
      data-craft="pull-to-refresh"
      data-still={reducedMotion}
      style={{ "--ptr-ms": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
        .rm-ptr{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:grid;place-items:center;padding:5.5cqw 7.5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-ptr{background:#111112;color:#F4F4F5}
        .rm-ptr *{box-sizing:border-box}
        .ptr-card{width:100%;height:100%;background:#FFFFFF;border-radius:3.6cqw;box-shadow:0 2.2cqw 4.8cqw -1.6cqw rgba(0,0,0,.12),0 .4cqw 1cqw rgba(0,0,0,.04);overflow:hidden;position:relative;display:flex;flex-direction:column}
        [data-theme="dark"] .ptr-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.4cqw 5cqw -1.4cqw rgba(0,0,0,.55)}
        .ptr-head{display:flex;align-items:center;justify-content:space-between;padding:3cqw 4cqw 2.4cqw;border-bottom:1px solid rgba(128,128,128,.12);z-index:10;background:inherit}
        .ptr-title{font-size:3.1cqw;font-weight:650;letter-spacing:-.025em}
        .ptr-btn{appearance:none;border:0;background:rgba(128,128,128,.1);color:inherit;width:7.4cqw;height:7.4cqw;border-radius:50%;display:grid;place-items:center;cursor:pointer;padding:0;transition:background-color 160ms ease,transform 150ms var(--settle)}
        .ptr-btn:hover{background:rgba(128,128,128,.18)}
        .ptr-btn:active{transform:scale(.9)}
        .ptr-btn svg{width:2.8cqw;height:2.8cqw}
        .ptr-viewport{position:relative;flex:1;overflow:hidden;cursor:grab;touch-action:none}
        .ptr-viewport:active{cursor:grabbing}
        .ptr-spinner-wrap{position:absolute;top:0;left:0;right:0;height:10.5cqw;display:grid;place-items:center;pointer-events:none}
        .ptr-spinner{width:5.2cqw;height:5.2cqw}
        .ptr-spinner.is-spin{animation:ptr-rot 720ms linear infinite}
        @keyframes ptr-rot{to{transform:rotate(360deg)}}
        .ptr-list{position:relative;background:#FFFFFF;min-height:100%;padding:1.6cqw 4cqw 2.6cqw;display:flex;flex-direction:column;gap:0}
        [data-theme="dark"] .ptr-list{background:#1E1E20}
        .ptr-row{display:flex;align-items:center;justify-content:space-between;padding:3cqw 0;border-bottom:1px solid rgba(128,128,128,.12);animation:ptr-in 340ms var(--settle) both}
        .ptr-row:last-child{border-bottom:0}
        @keyframes ptr-in{from{opacity:0;transform:translateY(-2cqw)}to{opacity:1;transform:none}}
        .ptr-row strong{font-size:3.07cqw;font-weight:560;letter-spacing:-.01em}
        .ptr-row span{font-size:2.53cqw;color:#8E8E93}
        @media(prefers-reduced-motion:reduce){.rm-ptr *{animation:none!important;transition:none!important}}
      `}</style>

      <div className="ptr-card">
        <div className="ptr-head">
          <span className="ptr-title">
            {inbox ? (cn ? "收件箱" : "Inbox") : cn ? "设计日志" : "Journal"}
          </span>
          <button
            type="button"
            className="ptr-btn"
            aria-label={cn ? "刷新列表" : "Refresh list"}
            onClick={commitRefresh}
          >
            <svg
              viewBox="0 0 18 18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14.5 9a5.5 5.5 0 1 1-1.6-3.9M14.5 3.5v3.2h-3.2" />
            </svg>
          </button>
        </div>

        <div
          className="ptr-viewport"
          onPointerDown={(e) => {
            if (refreshing) return;
            if (e.button !== 0 || (!e.isPrimary && e.isTrusted)) return;
            if (e.isTrusted && e.currentTarget.isConnected)
              e.currentTarget.setPointerCapture(e.pointerId);
            startY.current = e.clientY;
            setDragging(true);
          }}
          onPointerMove={(e) => {
            if (!dragging || refreshing) return;
            const dy = Math.max(0, e.clientY - startY.current);
            // Rubber-band resistance
            const resisted =
              (dy / Math.max(120, e.currentTarget.offsetHeight)) * 34;
            const capped = 16 * (1 - Math.exp(-resisted / 11));
            setPull(capped);
          }}
          onPointerUp={() => {
            if (!dragging) return;
            setDragging(false);
            if (progress >= 0.92) commitRefresh();
            else setPull(0);
          }}
          onPointerCancel={() => {
            setDragging(false);
            if (!refreshing) setPull(0);
          }}
        >
          <div className="ptr-spinner-wrap" aria-hidden>
            <svg
              viewBox="0 0 24 24"
              className={refreshing ? "ptr-spinner is-spin" : "ptr-spinner"}
              style={{
                opacity: Math.max(0, Math.min(1, progress * 1.15)),
                transform: refreshing
                  ? undefined
                  : `scale(${0.78 + progress * 0.22})`,
              }}
            >
              {Array.from({ length: 12 }, (_, i) => {
                const lit = i < litSpokes;
                return (
                  <rect
                    key={i}
                    x="11.1"
                    y="2.5"
                    width="1.8"
                    height="5"
                    rx="0.9"
                    fill="currentColor"
                    transform={`rotate(${i * 30} 12 12)`}
                    style={{
                      opacity: refreshing
                        ? 0.2 + (i / 11) * 0.8
                        : lit
                          ? 0.92
                          : 0.14,
                      transition: "opacity 120ms ease",
                    }}
                  />
                );
              })}
            </svg>
          </div>

          <div
            className="ptr-list"
            style={{
              transform: `translateY(${pull.toFixed(2)}cqw)`,
              transition: dragging ? "none" : `transform ${ms}ms var(--settle)`,
            }}
            aria-live="polite"
          >
            {items.map((item) => (
              <div className="ptr-row" key={item.id}>
                <strong>{item.title[lang]}</strong>
                <span>{item.meta}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
