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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 420) / speedScale;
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
  const counts = [3, 5, 6, 2, 4],
    years = [2019, 2020, 2021, 2022, 2023];
  const books = cn
    ? "远海 日光 海岸 浮桥 松林 渡口 春山 南风 盐与风 午后 长日 水岸 晚钟 漫游 花期 山月 云影 潮声 北川 夜航".split(
        " ",
      )
    : "Sea Sun Bay Pier Pine Boat Peak Wind Salt Noon Day River Bells Roam Bud Moon Cloud Tide North Dusk".split(
        " ",
      );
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
        data-study="shelf-year"
        data-folio="night"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div style={{ ...row, marginBottom: "4cqw" }}>
            <b style={{ fontSize: "5cqw" }}>
              {n
                ? years[n - 1] + t(" 年书目", " titles")
                : t("每年读完的书", "Books read")}
            </b>
            <span>
              {n ? counts[n - 1] : 20}
              {t(" 本", " books")}
            </span>
          </div>
          <div style={{ position: "relative", height: "43cqw" }}>
            {counts.map((count, i) => {
              const open = n === i + 1,
                offset = counts.slice(0, i).reduce((a, b) => a + b, 0);
              return (
                <button
                  key={i}
                  aria-expanded={open}
                  aria-label={
                    open ? t("返回年份", "Back to years") : String(years[i])
                  }
                  tabIndex={n && !open ? -1 : 0}
                  aria-hidden={!!n && !open}
                  onClick={() => N(open ? 0 : i + 1)}
                  onKeyDown={(e) => {
                    if (e.key === "Escape" && open) {
                      e.preventDefault();
                      N(0);
                    }
                  }}
                  style={{
                    position: "absolute",
                    bottom: 0,
                    height: "43cqw",
                    width: open ? "84cqw" : "14cqw",
                    left: open ? 0 : i * 17.5 + "cqw",
                    opacity: n && !open ? 0 : 1,
                    pointerEvents: n && !open ? "none" : "auto",
                    transition:
                      "opacity " + curve + ",left " + curve + ",width " + curve,
                  }}
                >
                  {books.slice(offset, offset + count).map((b, j) => (
                    <span
                      key={j}
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        width: "12cqw",
                        height: open ? "29cqw" : "4.6cqw",
                        transform: `translate(${open ? (84 - 14 * count) / 2 + 1 + 14 * j : 1}cqw,${open ? -10 : -9 - 5.3 * j}cqw)`,
                        background: (open ? j % 3 === 1 : i === 2)
                          ? accent
                          : ink,
                        color: (open ? j % 3 === 1 : i === 2) ? "#fff" : bg,
                        transition:
                          "height " +
                          curve +
                          ", transform " +
                          curve +
                          ", background-color " +
                          curve,
                        transitionDelay:
                          (open ? j : count - j - 1) * ms * 0.025 + "ms",
                        display: "grid",
                        placeItems: "center",
                        overflow: "hidden",
                      }}
                    >
                      <span
                        style={{
                          writingMode: "vertical-rl",
                          fontSize: "3.8cqw",
                          fontWeight: 600,
                          opacity: open ? 1 : 0,
                          transition: "opacity " + ms * 0.4 + "ms",
                          transitionDelay: open ? ms * 0.45 + "ms" : "0ms",
                        }}
                      >
                        {b}
                      </span>
                    </span>
                  ))}
                  <span
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      width: "100%",
                      textAlign: "center",
                      height: "7cqw",
                    }}
                  >
                    {open ? t("← 回到年份", "← Years") : years[i]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
