"use client";
import { PrintPlate } from "../PrintPlate";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useAnimatedNumber } from "../AnimatedValue";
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
    "--flow": "cubic-bezier(.22,1,.36,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  function printArt(i: number) {
    return <PrintPlate index={i + 4} mono={alt} />;
  }

  const ease = "var(--dur) var(--flow)";
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const [progress, P] = useState(0),
    paper = useRef<HTMLDivElement>(null),
    [manual, M] = useState(false);
  const progressShown = Math.round(
    useAnimatedNumber(progress * 100, ms, manual),
  );
  function read() {
    const el = paper.current!;
    P(el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight));
  }
  useLayoutEffect(() => {
    if (!n && paper.current?.scrollTop === 0)
      paper.current.scrollTop = paper.current.clientHeight * 0.55;
    read();
  }, [n]);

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
        data-study="progress-anchor"
        data-folio="stock desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rm-row">
            <b style={{ fontSize: "6cqw" }}>{progressShown}%</b>
            <button
              className="rf-action"
              onClick={() => {
                M(false);
                N(1 - n);
              }}
            >
              {n ? t("隐藏插图", "Hide image") : t("载入插图", "Load image")}
            </button>
          </div>
          <div
            style={{
              height: "1cqw",
              background: "var(--soft)",
              marginBlock: "3cqw",
            }}
          >
            <div
              style={{
                width: progress * 100 + "%",
                height: "100%",
                background: accent,
                transition: manual ? "none" : "width " + ease,
              }}
            />
          </div>
          <div
            ref={paper}
            onScroll={read}
            onWheel={() => M(true)}
            onTouchStart={() => M(true)}
            onKeyDown={() => M(true)}
            tabIndex={0}
            style={{
              height: "39cqw",
              overflowY: "auto",
              overscrollBehavior: "contain",
              overflowAnchor: "none",
            }}
          >
            {arr(12).map((i) => (
              <div key={i}>
                {i === 8 && !!n && (
                  <div className="rm-reveal" style={{ height: "36cqw" }}>
                    {printArt(2)}
                  </div>
                )}
                <div style={{ height: "6cqw", paddingTop: "2cqw" }}>
                  <div
                    style={{
                      background: ink,
                      opacity: 0.26,
                      height: "2cqw",
                      width: i % 4 === 3 ? "48%" : "95%",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
