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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 300) / speedScale;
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
    "--flow": "cubic-bezier(.22,.62,.22,1)",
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
  const [answer, A] = useState(-1),
    [score, S] = useState(0);
  const correct = [1, 2, 0][n],
    solved = answer === correct;
  const words = cn
    ? ["基线", "字腔", "字距"]
    : ["Baseline", "Counter", "Tracking"];
  function next() {
    if (n === 2) S(0);
    N((n + 1) % 3);
    A(-1);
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
        data-study="pair-glyph"
        data-folio="type"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div style={row}>
            <b>0{n + 1} / 03</b>
            <button
              onClick={(e) => {
                next();
                if (e.isTrusted)
                  box.current
                    ?.querySelectorAll("button")[1]
                    ?.focus({ preventScroll: true });
              }}
              disabled={!solved}
              style={{ ...control, padding: "0 2cqw" }}
            >
              {n === 2 ? t("重来", "Reset") : t("下一题 →", "Next →")}
            </button>
          </div>
          <svg
            viewBox="0 0 200 82"
            style={{ display: "block", width: "100%" }}
            aria-label={t(
              "辨认强调的字形结构",
              "Identify the highlighted feature",
            )}
          >
            <text
              x="100"
              y="65"
              fill={ink}
              fontSize="76"
              fontWeight="bold"
              textAnchor="middle"
              letterSpacing={n === 1 ? 14 : 0}
              style={{ transition: "letter-spacing " + curve }}
            >
              {n === 0 ? "O" : "Ag"}
            </text>
            <ellipse
              cx="100"
              cy="39"
              rx="15"
              ry="20"
              fill={accent}
              style={{
                opacity: n === 0 ? 1 : 0,
                transition: "opacity " + curve,
              }}
            />
            <path
              d={n === 1 ? "M93 38H108M93 32V44M108 32V44" : "M32 66H168"}
              stroke={accent}
              strokeWidth="2"
              style={{ opacity: n ? 1 : 0, transition: "opacity " + curve }}
            />
          </svg>
          <div style={{ ...row, justifyContent: "space-around" }}>
            {words.map((word, i) => (
              <button
                key={word}
                aria-pressed={answer === i}
                style={{
                  fontSize: "4cqw",
                  fontWeight: 550,
                  padding: "1cqw 3cqw",
                  background: answer === i && solved ? ink : "transparent",
                  color: answer === i ? (solved ? bg : accent) : ink,
                  transition: "background-color " + curve + ",color " + curve,
                }}
                onClick={() => {
                  if (solved) return;
                  if (answer < 0 && i === correct) S(score + 1);
                  A(i);
                }}
              >
                {word}
              </button>
            ))}
          </div>
          <div
            aria-live="polite"
            style={{ textAlign: "center", height: "5cqw", marginTop: "2cqw" }}
          >
            {answer < 0
              ? t("标出的部分叫什么？", "Name the highlighted part")
              : solved
                ? t("正确　首次答对 ", "Correct · First tries ") + score + "/3"
                : t("再看一眼标记的位置", "Try another term")}
          </div>
        </div>
      </div>
    </div>
  );
}
