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
    "--flow": "cubic-bezier(.28,.08,.16,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const [refs, R] = useState<number[]>([]);
  const texts = cn
    ? ["第一班渡轮六点离港。", "末班船在日落时返航。"]
    : ["The first ferry leaves at six.", "The last one returns at dusk."];
  const titles = cn
    ? ["港口时刻表", "船长日志"]
    : ["Port schedule", "Captain’s log"];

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
        data-study="source-stitch"
        data-folio="leaf"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "82%" }}>
          <svg
            aria-hidden
            width="100%"
            viewBox="0 0 160 22"
            style={{ marginBottom: "3cqw" }}
          >
            <path d="M0 19H160" stroke={ink} strokeWidth=".8" />
            <g
              style={{
                transform: "translateX(" + refs.length * 50 + "px)",
                transition: "transform var(--dur) var(--flow)",
              }}
            >
              <path d="M1 12H53L46 19H7Z" fill={ink} />
              <path d="M9 11V6H37V11M18 6V1H25V6" fill={accent} />
              <path
                d="M12 8H34"
                stroke={bg}
                strokeDasharray="3 2"
                strokeWidth="2"
              />
            </g>
          </svg>
          <div className="rm-row">
            {titles.map((s, i) => (
              <button
                key={s}
                className="rm-on"
                aria-pressed={refs.includes(i)}
                onClick={() => {
                  R(
                    refs.includes(i)
                      ? refs.filter((k) => k !== i)
                      : [...refs, i],
                  );
                  N(n + 1);
                }}
              >
                {refs.includes(i) ? "− " : "＋ "}
                {s}
              </button>
            ))}
          </div>
          <div
            className="rm-body"
            style={{
              height: "28cqw",
              marginTop: "4cqw",
              fontSize: cn ? "4cqw" : "3.55cqw",
            }}
          >
            {t("岛上每天只有两班船。", "Two ferries a day serve the island. ")}
            {refs.map((r, i) => (
              <span key={r}>
                {texts[r]}
                <sup className="rm-on rm-lit">[{i + 1}] </sup>
              </span>
            ))}
          </div>
          <div style={{ height: "12cqw" }}>
            {refs.length ? (
              refs.map((r, i) => (
                <div key={r} className="rm-reveal">
                  <span className="rm-lit">
                    [{i + 1}]　{titles[r]}
                  </span>
                </div>
              ))
            ) : (
              <span>
                {t(
                  "选择上方素材插入引文",
                  "Choose a source to insert a citation",
                )}
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
