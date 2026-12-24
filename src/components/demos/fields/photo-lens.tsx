"use client";
import React, { useEffect, useRef, useState } from "react";
export type Props = {
  lang?: "en" | "zh";
  sceneId?: string;
  params?: Record<string, number>;
  speedScale?: number;
  reducedMotion?: boolean;
};
export default function Field({
  lang = "zh",
  sceneId = "print",
  params = {},
  speedScale = 1,
  reducedMotion = false,
}: Props) {
  const cn = lang === "zh",
    alt = sceneId === "mono";
  const [os, setOs] = useState(false);
  useEffect(() => {
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setOs(m.matches);
    read();
    m.addEventListener("change", read);
    return () => m.removeEventListener("change", read);
  }, []);
  const ms = os || reducedMotion ? 0 : (params.duration ?? 220) / speedScale;
  const bg = "var(--rm-paper)",
    ink = "var(--rm-ink)",
    accent = alt ? ink : "var(--rm-accent)";
  const t = (zh: string, en: string) => (cn ? zh : en);
  const [n, N] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.2,.65,.24,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const curve = "var(--dur) var(--flow)";
  const row: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  };
  const control: React.CSSProperties = {
    fontWeight: 550,
    minHeight: "8cqw",
    color: accent,
  };
  const [pos, P] = useState([0.28, 0.48]);
  const [x, y] = pos;
  const [right, R] = useState(true);
  const start = useRef<number[] | null>(null);
  function move(u: number, v: number) {
    u = Math.max(0, Math.min(1, u));
    v = Math.max(0, Math.min(1, v));
    P([u, v]);
    if (u > 0.56) R(false);
    else if (u < 0.44) R(true);
  }
  function point(e: React.PointerEvent<HTMLElement>) {
    const b = e.currentTarget.getBoundingClientRect();
    move((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height);
  }
  return (
    <div
      style={{
        width: "100%",
        aspectRatio: "4/3",
        containerType: "inline-size",
      }}
    >
      <div
        ref={box}
        className="rm-field"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "100%", position: "relative" }}>
          <button
            aria-pressed={!!n}
            aria-label={t("移动放大镜，回车锁定", "Move loupe, Enter to pin")}
            data-lens=""
            style={{
              position: "relative",
              display: "block",
              width: "100%",
              height: "75cqw",
              overflow: "hidden",
              touchAction: "none",
              cursor: "crosshair",
              userSelect: "none",
              filter: "grayscale(1)",
            }}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              start.current = [e.clientX, e.clientY];
              if (!n) point(e);
            }}
            onPointerMove={(e) => {
              if (!n) point(e);
            }}
            onPointerCancel={() => (start.current = null)}
            onPointerUp={(e) => {
              const s = start.current;
              if (s && Math.hypot(e.clientX - s[0], e.clientY - s[1]) < 5)
                N(1 - n);
              start.current = null;
            }}
            onClick={(e) => {
              if (!e.detail) N(1 - n);
            }}
            onKeyDown={(e) => {
              if (e.key.startsWith("Arrow")) {
                e.preventDefault();
                N(0);
                move(
                  x +
                    (e.key === "ArrowLeft"
                      ? -0.025
                      : e.key === "ArrowRight"
                        ? 0.025
                        : 0),
                  y +
                    (e.key === "ArrowUp"
                      ? -0.04
                      : e.key === "ArrowDown"
                        ? 0.04
                        : 0),
                );
              }
            }}
          >
            <img
              src="/plates/tower.jpg"
              alt=""
              draggable={false}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                pointerEvents: "none",
              }}
            />
            <span
              style={{
                position: "absolute",
                top: "19.5cqw",
                left: 0,
                transform: "translateX(" + (right ? 58 : 6) + "cqw)",
                transition: "transform " + curve,
                width: "36cqw",
                height: "36cqw",
                borderRadius: "50%",
                overflow: "hidden",
                boxShadow: "0 1cqw 4cqw #0007,0 0 0 .35cqw #fffc",
                pointerEvents: "none",
              }}
            >
              <img
                src="/plates/tower.jpg"
                alt=""
                draggable={false}
                style={{
                  position: "absolute",
                  width: "300cqw",
                  height: "225cqw",
                  maxWidth: "none",
                  objectFit: "cover",
                  left: 18 - x * 300 + "cqw",
                  top: 18 - y * 225 + "cqw",
                }}
              />
            </span>
            <span
              style={{
                position: "absolute",
                left: x * 100 + "%",
                top: y * 100 + "%",
                transform: "translate(-50%,-50%)",
                fontSize: "6cqw",
                color: "white",
                mixBlendMode: "difference",
                pointerEvents: "none",
              }}
            >
              ＋
            </span>
          </button>
          <div
            style={{
              ...row,
              position: "absolute",
              bottom: 0,
              width: "100%",
              padding: "7cqw 5cqw 4cqw",
              background: "linear-gradient(transparent,#0009)",
              color: "white",
              pointerEvents: "none",
            }}
          >
            <b>3×　{n ? t("已锁定", "Pinned") : t("细节", "Detail")}</b>
            <span>
              {Math.round(x * 100)}%　{Math.round(y * 100)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
