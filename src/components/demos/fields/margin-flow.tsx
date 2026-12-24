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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 360) / speedScale;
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
  const body = useRef<HTMLDivElement>(null),
    aside = useRef<HTMLDivElement>(null);
  const [top, T] = useState(0);
  React.useLayoutEffect(() => {
    const b = body.current!,
      a = aside.current!;
    function update() {
      if (!b.getBoundingClientRect().width) return;
      T(
        (Math.max(
          b.children[1].getBoundingClientRect().top -
            b.getBoundingClientRect().top,
          a.children[0].getBoundingClientRect().height +
            b.getBoundingClientRect().width * 0.045,
        ) /
          b.getBoundingClientRect().width) *
          84,
      );
    }
    const ob = new ResizeObserver(update);
    ob.observe(b.children[0]);
    ob.observe(a.children[0]);
    update();
    return () => ob.disconnect();
  }, [lang]);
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
        data-study="margin-flow"
        data-folio="leaf"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div style={{ ...row, marginBottom: "4cqw" }}>
            <b style={{ fontSize: "5.5cqw" }}>{t("城市笔记", "City notes")}</b>
            <button style={control} aria-pressed={!!n} onClick={() => N(1 - n)}>
              {n ? t("恢复行宽", "Widen") : t("缩窄正文", "Narrow")} ↔
            </button>
          </div>
          <div style={{ position: "relative", height: "44cqw" }}>
            <div ref={body} style={{ fontSize: "3.5cqw", lineHeight: 1.52 }}>
              <div
                style={{
                  width: n ? "32cqw" : "53cqw",
                  transition: "width " + curve,
                  overflowWrap: "anywhere",
                }}
              >
                {t(
                  "清晨，电车穿过老城。第一班渡船刚离开码头，沿河的书店还没开。",
                  "The first ferry leaves before the bookshop opens. A tram crosses town.",
                )}
              </div>
              <div
                style={{
                  width: n ? "32cqw" : "53cqw",
                  transition: "width " + curve,
                  paddingTop: "2cqw",
                }}
              >
                {t("钟声落在桥上。", "Bells ring.")}
              </div>
            </div>
            <div
              ref={aside}
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                width: "26cqw",
                fontSize: "3cqw",
                lineHeight: 1.45,
              }}
            >
              <div>
                <b style={{ color: accent }}>01</b>
                <br />
                {t(
                  "冬季航班每天早上七点从北岸出发。",
                  "Winter ferries leave the north shore at seven.",
                )}
              </div>
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  transform: "translateY(" + top + "cqw)",
                  transition: "transform " + curve,
                }}
              >
                <b style={{ color: accent }}>02</b>
                <br />
                {t("旧桥建于 1892 年。", "Old bridge, 1892.")}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
