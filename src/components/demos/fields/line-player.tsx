"use client";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 340) / speedScale;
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
    "--flow": "cubic-bezier(.35,.04,.18,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const lines = cn
    ? [
        "第一班船离岸。",
        "晨雾把河面分成两半。",
        "我听见对岸的钟声，",
        "比看见钟楼更早。",
        "第二声落在水里。",
        "白鹭从桥下飞起。",
        "船尾拖着一道银光。",
        "城里的窗一扇扇亮了。",
      ]
    : [
        "The first ferry leaves.",
        "Mist divides the river.",
        "I hear the far bell",
        "before I see its tower.",
        "A second note falls.",
        "An egret takes flight.",
        "A silver wake follows.",
        "The city lights up.",
      ];
  const [play, P] = useState(false),
    [follow, F] = useState(true);
  const roll = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!play) return;
    const id = setTimeout(() => {
      if (n === lines.length - 1) P(false);
      else N(n + 1);
    }, 2000 / speedScale);
    return () => clearTimeout(id);
  }, [n, play, speedScale]);
  useLayoutEffect(() => {
    if (follow)
      roll.current?.scrollTo({
        top:
          n *
          (
            roll.current.firstElementChild as HTMLElement
          ).getBoundingClientRect().height,
        behavior: ms ? "smooth" : "instant",
      });
  }, [follow, n, ms]);

  useLayoutEffect(() => {
    const list = roll.current;
    if (!list || !follow) return;
    let width = list.clientWidth;
    const observer = new ResizeObserver(() => {
      if (width === list.clientWidth) return;
      width = list.clientWidth;
      list.scrollTop = n * (list.firstElementChild as HTMLElement).offsetHeight;
    });
    observer.observe(list);
    return () => observer.disconnect();
  }, [follow, n]);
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
        data-study="line-player"
        data-folio="wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <svg
          aria-hidden
          viewBox="0 0 100 75"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            pointerEvents: "none",
          }}
        >
          <circle cx="79" cy="23" r="10" fill={alt ? "#bbb" : "#989898"} />
          {Array.from({ length: 23 }, (_, i) => (
            <path
              key={i}
              d={
                "M52 " +
                (30 + i * 1.45) +
                " Q67 " +
                (35 + i * 1.55) +
                " 78 " +
                (30 + i * 1.45) +
                " T110 " +
                (30 + i * 1.45)
              }
              stroke={accent}
              opacity={0.65 - i * 0.024}
              fill="none"
              strokeWidth=".33"
              style={{
                transform: "translateX(" + (n % 2 ? 4 : 0) + "px)",
                transition: "transform var(--dur) var(--flow)",
              }}
            />
          ))}
        </svg>
        <div style={{ width: "84%", position: "relative" }}>
          <div className="rm-row rm-k">
            <b>{t("河岸来信", "Letters from the river")}</b>
            <span>0{n + 1} / 08</span>
          </div>
          <div
            ref={roll}
            role="group"
            aria-label={t("逐句跟读", "Transcript")}
            onWheel={() => F(false)}
            onTouchMove={() => F(false)}
            onKeyDown={(e) => {
              if (
                ["PageDown", "PageUp", "ArrowDown", "ArrowUp"].includes(e.key)
              )
                F(false);
            }}
            style={{
              height: "44cqw",
              overflowY: "auto",
              overscrollBehavior: "contain",
              paddingBlock: "16.5cqw",
              maskImage:
                "linear-gradient(transparent,#000 24%,#000 76%,transparent)",
            }}
          >
            {lines.map((s, i) => (
              <button
                key={i}
                onClick={() => {
                  N(i);
                  F(true);
                }}
                aria-current={n === i}
                style={{
                  display: "block",
                  height: "11cqw",
                  width: "100%",
                  fontSize: cn ? "5cqw" : "4.5cqw",
                  fontWeight: 600,
                  opacity: n === i ? 1 : 0.5,
                  transform: n === i ? "translateX(var(--gap))" : "none",
                  transition:
                    "transform var(--dur) var(--flow),opacity var(--dur)",
                }}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="rm-row">
            <button
              aria-label={play ? t("暂停", "Pause") : t("播放", "Play")}
              style={{
                order: -1,
                background: ink,
                color: bg,
                borderRadius: "50%",
                width: "9cqw",
                height: "9cqw",
                textAlign: "center",
              }}
              onClick={() => {
                if (!play && n === 7) N(0);
                P(!play);
              }}
            >
              {play ? "Ⅱ" : "▶"}
            </button>
            <div style={{ flex: 1, height: ".65cqw", background: "#8886" }}>
              <div
                style={{
                  height: "100%",
                  width: (n + 1) * 12.5 + "%",
                  background: ink,
                  transition: "width var(--dur) var(--flow)",
                }}
              />
            </div>
            <button onClick={() => F(!follow)} aria-pressed={follow}>
              {follow ? t("跟随中", "Following") : t("恢复跟随", "Resume")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
