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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 240) / speedScale;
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
    "--flow": "cubic-bezier(.22,.62,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const [msgs, M] = useState<number[]>([]),
    names = ["Noa", "Kim", "Sam"];
  useEffect(() => {
    const id = setTimeout(() => M((list) => [...new Set([...list, n])]), 950);
    return () => clearTimeout(id);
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
        data-study="thread-switch"
        data-folio="board board"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          className="rm-row"
          style={{
            width: "84%",
            height: "47cqw",
            background: "var(--rm-panel)",
            borderRadius: "2cqw",

            padding: "3cqw",
          }}
        >
          <div style={{ width: "30%" }}>
            {names.map((s, i) => (
              <button
                style={{
                  display: "block",
                  width: "100%",
                  padding: "3cqw",
                  background: n === i ? ink : "transparent",
                  color: n === i ? bg : ink,
                  transition: "background-color " + ease + ", color " + ease,
                }}
                key={i}
                onClick={() => N(i)}
                aria-pressed={n === i}
              >
                {s}
              </button>
            ))}
          </div>
          <div
            style={{ width: "66%", height: "100%", padding: "3cqw" }}
            key={n}
            className="rm-reveal"
          >
            <b>{names[n]}</b>
            <div
              style={{
                marginTop: "4cqw",
                background: "var(--soft)",
                padding: "2cqw 3cqw",
                borderRadius: "1.5cqw",
              }}
            >
              {
                (cn
                  ? ["几点出发？", "车票买好了吗？", "明天见！"]
                  : ["What time?", "Got tickets?", "See you tomorrow!"])[n]
              }
            </div>
            {msgs.includes(n) && (
              <div
                className="rm-reveal"
                style={{ textAlign: "right", paddingTop: "3cqw" }}
              >
                {
                  (cn
                    ? ["早上八点。", "买好了。", "明天见！"]
                    : ["8 AM.", "Yes.", "See you!"])[n]
                }
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
