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
    "--flow": "cubic-bezier(.18,.66,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const words = cn ? ["河", "桥"] : ["river", "bridge"],
    text = t(
      "桥横跨河面。河水从桥下流过，倒映着另一座桥。",
      "The bridge crosses the river. The river reflects another bridge.",
    );
  const [input, I] = useState(words[0]),
    [term, T] = useState(input);
  const compose = useRef(false);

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
        data-study="mark-matches"
        data-folio="board leaf"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <input
              value={input}
              onCompositionStart={() => (compose.current = true)}
              onCompositionEnd={(e) => {
                compose.current = false;
                T(e.currentTarget.value);
              }}
              onChange={(e) => {
                I(e.target.value);
                if (!compose.current) T(e.target.value);
              }}
              style={{
                background: "var(--soft)",
                padding: "2cqw",
                width: "44%",
              }}
              aria-label={t("关键词", "Keyword")}
            />
            {words.map((s, i) => (
              <button
                key={s}
                className="rf-action"
                onClick={() => {
                  I(s);
                  T(s);
                  N(i);
                }}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="rm-body" style={{ fontSize: "5cqw" }}>
            {Array.from(text).map((c, i) => {
              const start = term ? text.lastIndexOf(term, i) : -1,
                matched = start >= 0 && i < start + term.length;
              return (
                <span
                  key={i}
                  style={{
                    background: matched ? accent : "transparent",
                    color: matched ? bg : ink,
                    transition: "color " + ease + ",background " + ease,
                  }}
                >
                  {c}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
