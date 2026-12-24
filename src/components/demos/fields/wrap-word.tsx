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
  const [kind, K] = useState(-1);
  const marks = [
    ["**", "**"],
    ["[", "]"],
    ["`", "`"],
  ];
  const pair = marks[kind < 0 ? 0 : kind];
  const words = cn ? ["看见", "细节", "之美"] : ["See", "the", "detail"];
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
        data-study="wrap-word"
        data-folio="leaf type"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div style={row}>
            <b style={{ fontSize: "4.3cqw" }}>
              {t("行内标记", "Inline style")}
            </b>
            <span>Markdown</span>
          </div>
          <div
            style={{
              ...row,
              justifyContent: "center",
              gap: "1cqw",
              height: "34cqw",
              fontSize: "7cqw",
              fontWeight: 600,
            }}
          >
            {words.map((word, i) => (
              <button
                key={i}
                aria-pressed={n === i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  color: n === i ? accent : ink,
                  transition: "color " + curve,
                }}
                onClick={() => N(i)}
              >
                {[0, 1].map((side) => (
                  <React.Fragment key={side}>
                    {side === 1 && word}
                    <span
                      aria-hidden="true"
                      style={{
                        opacity: n === i && kind >= 0 ? 1 : 0,
                        fontFamily: "monospace",
                        overflow: "hidden",
                        display: "inline-block",
                        width:
                          n === i && kind >= 0
                            ? pair[side].length * 0.63 + "em"
                            : "0em",
                        transition: "width " + curve + ", opacity " + curve,
                      }}
                    >
                      {pair[side]}
                    </span>
                  </React.Fragment>
                ))}
              </button>
            ))}
          </div>
          <div style={{ ...row, justifyContent: "space-around" }}>
            {(cn
              ? ["加粗", "方括号", "代码"]
              : ["Bold", "Brackets", "Code"]
            ).map((l, i) => (
              <button
                style={{ ...control, color: kind === i ? accent : ink }}
                key={l}
                aria-pressed={i === kind}
                onClick={() => K(kind === i ? -1 : i)}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
