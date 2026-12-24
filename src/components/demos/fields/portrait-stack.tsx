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
  const ease = "var(--dur) var(--flow)";
  const people = ["Ada Kern", "Lou Vega", "Yuki Park", "Max Frei", "Noa Bell"];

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
        data-study="portrait-stack"
        data-folio="graph"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            {people.map((s, i) => (
              <button
                key={s}
                aria-label={(cn ? "查看成员 " : "View member ") + s}
                aria-pressed={n === i}
                onClick={() => N(i)}
                onPointerEnter={() => N(i)}
                onFocus={() => N(i)}
                style={{
                  position: "relative",
                  zIndex: i === n ? 10 : i,
                  width: "18cqw",
                  height: "18cqw",
                  overflow: "hidden",
                  borderRadius: "50%",
                  boxShadow: "0 0 0 .8cqw " + bg,
                  marginLeft: i === 0 ? 0 : "-4cqw",
                  transition: "transform " + ease,
                  transform:
                    "translate(" +
                    Math.sign(i - n) * (Math.abs(i - n) === 1 ? 3.3 : 2.5) +
                    "cqw," +
                    (n === i ? -3 : 0) +
                    "cqw) scale(" +
                    (n === i ? 1.16 : 1) +
                    ")",
                }}
              >
                <svg filter="grayscale(1)" viewBox="0 0 50 50" width="100%">
                  <rect
                    width="50"
                    height="50"
                    fill={
                      alt
                        ? "#bbb"
                        : [
                            "#e88b6b",
                            "#9dbeb5",
                            "#f1cb70",
                            "#b0bfe2",
                            "#efadbc",
                          ][i]
                    }
                  />
                  <path fill="#191919" d="M6 54Q9 33 25 34T44 54Z" />
                  <ellipse
                    cx="25"
                    cy="24"
                    rx="13"
                    ry="15"
                    fill={
                      ["#ffdbb3", "#ab6546", "#f3a574", "#e7a17e", "#fccead"][i]
                    }
                  />
                  <path
                    fill="#191919"
                    d={
                      [
                        "M9 25Q6 2 28 5Q45 7 39 25L31 13 12 24Z",
                        "M10 21Q2 4 20 6Q30 0 41 9L38 22 34 14 15 15Z",
                        "M8 34Q2 4 25 4T42 34L37 29 36 18H14V31Z",
                        "M12 18Q17 2 32 6L40 17Z",
                        "M9 29L8 10 20 12Q41 -5 39 27L28 15Z",
                      ][i]
                    }
                  />
                  <path
                    d="M20 23v3m10-3v3m-8 5q3 3 6 0"
                    stroke="#191919"
                    strokeWidth="1.6"
                    fill="none"
                  />
                </svg>
              </button>
            ))}
          </div>
          <div
            key={n}
            className="rm-reveal"
            style={{
              textAlign: "center",
              marginTop: "6cqw",
              fontSize: "5cqw",
              fontWeight: 600,
            }}
          >
            {people[n]}
          </div>
        </div>
      </div>
    </div>
  );
}
