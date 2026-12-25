"use client";
import React, { useRef, useState } from "react";

const DECK = [
  {
    id: "lake",
    src: "/plates/lake.jpg",
    title: { zh: "静水", en: "Stillwater" },
    no: "01",
    tone: "#18181B",
  },
  {
    id: "tower",
    src: "/plates/tower.jpg",
    title: { zh: "立面", en: "Elevation" },
    no: "02",
    tone: "#2D3A4B",
  },
  {
    id: "valley",
    src: "/plates/valley.jpg",
    title: { zh: "山谷", en: "Valley" },
    no: "03",
    tone: "#3F4E3C",
  },
] as const;

export function CardDeckSwipeDemo({
  lang = "zh",
  sceneId = "prints",
  duration = 420,
  tilt = 14,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  tilt?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const minimal = sceneId === "minimal";
  const ms = reducedMotion
    ? 0
    : Math.max(150, Math.round(duration / speedScale));

  const [order, setOrder] = useState([0, 1, 2]);
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [flying, setFlying] = useState<1 | -1 | 0>(0);
  const startX = useRef(0);

  const progress = Math.min(1, Math.abs(dx) / 110);

  function cycle(dir: 1 | -1) {
    if (flying) return;
    setDragging(false);
    if (reducedMotion) {
      setOrder((old) => [...old.slice(1), old[0]]);
      return;
    }
    setFlying(dir);
    setDx(dir * 260);
    window.setTimeout(
      () => {
        setOrder((old) => [...old.slice(1), old[0]]);
        setFlying(0);
        setDx(0);
      },
      Math.round(ms * 0.72),
    );
  }

  return (
    <div
      className="rm-cds"
      data-craft="card-deck-swipe"
      data-still={reducedMotion}
      style={{ "--cds-ms": ms + "ms" } as React.CSSProperties}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") cycle(1);
        else if (e.key === "ArrowLeft") cycle(-1);
      }}
    >
      <style>{`
        .rm-cds{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6.2cqw;padding:4cqw 4.5cqw 3.8cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        [data-theme="dark"] .rm-cds{background:#111112;color:#F4F4F5}
        .rm-cds *{box-sizing:border-box}
        .cds-stack{position:relative;width:43cqw;height:46cqw}
        .cds-card{position:absolute;inset:0;border-radius:3.2cqw;background:#FFFFFF;padding:1.8cqw 1.8cqw 2.4cqw;box-shadow:0 2cqw 4cqw -1.4cqw rgba(0,0,0,.14),0 .3cqw .8cqw rgba(0,0,0,.05);display:flex;flex-direction:column;gap:1.8cqw;transform-origin:50% 92%}
        [data-theme="dark"] .cds-card{background:#1E1E20;border-color:rgba(255,255,255,.08);box-shadow:0 2.2cqw 4.8cqw -1.4cqw rgba(0,0,0,.55)}
        .cds-card.is-top{cursor:grab;touch-action:none}
        .cds-card.is-top:active{cursor:grabbing}
        .cds-media{flex:1;border-radius:2cqw;overflow:hidden;position:relative;background:#E4E4E7}
        .cds-media img{width:100%;height:100%;object-fit:cover;pointer-events:none;display:block}
        .cds-poster{width:100%;height:100%;display:flex;align-items:flex-end;padding:3cqw;color:#FFFFFF;font-size:11cqw;font-weight:700;letter-spacing:-.06em;line-height:.85}
        .cds-meta{display:flex;justify-content:space-between;align-items:center;padding:0 .8cqw;font-size:2.88cqw;font-weight:560}
        .cds-meta span{color:var(--sub);font-size:2.64cqw}
        .cds-nav{display:flex;align-items:center;gap:2.6cqw}
        .cds-btn{appearance:none;background:#FFFFFF;color:#18181B;width:6.6cqw;height:6.6cqw;border-radius:50%;display:grid;place-items:center;cursor:pointer;font:inherit;font-size:3.29cqw;box-shadow:0 .6cqw 1.4cqw rgba(0,0,0,.06);transition:transform 150ms var(--settle)}
        [data-theme="dark"] .cds-btn{background:#1E1E20;color:#F4F4F5;border-color:rgba(255,255,255,.08)}
        .cds-btn:active{transform:scale(.9)}
        .cds-count{font-size:2.76cqw;color:var(--sub);font-weight:560}
        @media(prefers-reduced-motion:reduce){.rm-cds *{transition:none!important}}
      `}</style>

      <div className="cds-stack">
        {order
          .map((cardIdx, depth) => ({ card: DECK[cardIdx], depth }))
          .reverse()
          .map(({ card, depth }) => {
            const isTop = depth === 0;
            const liftDepth = Math.max(0, depth - progress);
            const tx = isTop ? dx * 0.22 : 0;
            const ty = isTop ? Math.abs(dx) * 0.02 : liftDepth * 2.8;
            const rot = isTop ? (dx / 120) * tilt : 0;
            const sc = isTop ? 1 : 1 - liftDepth * 0.055;
            const op =
              isTop && flying ? 0 : Math.max(0.7, 1 - liftDepth * 0.14);

            return (
              <div
                key={card.id}
                className={isTop ? "cds-card is-top" : "cds-card"}
                style={{
                  zIndex: 10 - depth,
                  opacity: op,
                  transform: `translate(${tx.toFixed(2)}cqw, ${ty.toFixed(2)}cqw) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})`,
                  transition: dragging
                    ? "none"
                    : flying
                      ? `transform ${Math.round(ms * 0.72)}ms cubic-bezier(.32,.72,0,1), opacity ${Math.round(ms * 0.6)}ms ease-out`
                      : `transform ${ms}ms var(--settle), opacity ${ms}ms ease`,
                }}
                onPointerDown={
                  isTop
                    ? (e) => {
                        if (flying) return;
                        if (e.button !== 0 || (!e.isPrimary && e.isTrusted))
                          return;
                        if (e.isTrusted && e.currentTarget.isConnected)
                          e.currentTarget.setPointerCapture(e.pointerId);
                        startX.current = e.clientX;
                        setDragging(true);
                      }
                    : undefined
                }
                onPointerMove={
                  isTop
                    ? (e) => {
                        if (!dragging || flying) return;
                        setDx(e.clientX - startX.current);
                      }
                    : undefined
                }
                onPointerUp={
                  isTop
                    ? () => {
                        if (!dragging || flying) return;
                        setDragging(false);
                        if (Math.abs(dx) >= 72) cycle(dx > 0 ? 1 : -1);
                        else setDx(0);
                      }
                    : undefined
                }
                onPointerCancel={
                  isTop
                    ? () => {
                        setDragging(false);
                        setDx(0);
                      }
                    : undefined
                }
              >
                <div className="cds-media">
                  {minimal ? (
                    <div
                      className="cds-poster"
                      style={{ background: card.tone }}
                    >
                      {card.no}
                    </div>
                  ) : (
                    <img
                      src={card.src}
                      alt=""
                      draggable={false}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </div>
                <div className="cds-meta">
                  <strong>{card.title[lang]}</strong>
                  <span>{card.no} / 03</span>
                </div>
              </div>
            );
          })}
      </div>

      <div className="cds-nav">
        <button
          type="button"
          className="cds-btn"
          aria-label={lang === "zh" ? "左滑切卡" : "Swipe left"}
          onClick={() => cycle(-1)}
        >
          ←
        </button>
        <span className="cds-count">{DECK[order[0]].no} / 03</span>
        <button
          type="button"
          className="cds-btn"
          aria-label={lang === "zh" ? "右滑切卡" : "Swipe right"}
          onClick={() => cycle(1)}
        >
          →
        </button>
      </div>
    </div>
  );
}
