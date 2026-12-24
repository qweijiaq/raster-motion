"use client";
import React, { useState, useRef, useEffect, useId } from "react";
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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 180) / speedScale;
  const bg = "var(--rm-paper)",
    ink = "var(--rm-ink)",
    accent = alt ? ink : "var(--rm-accent)";
  const t = (zh: string, en: string) => (cn ? zh : en);
  const [n, N] = useState(0);
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const focus = (node: HTMLElement | null | undefined) => {
    if (!box.current?.closest("[inert]")) node?.focus({ preventScroll: true });
  };
  const flow = "var(--dur) var(--flow)";
  const row: React.CSSProperties = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "3cqw",
  };
  const action: React.CSSProperties = {
    background: ink,
    color: bg,
    padding: "2.5cqw 5cqw",
    borderRadius: ".8cqw",
    fontWeight: 550,
  };
  const panel: React.CSSProperties = {
    background: "var(--rm-panel)",
    borderRadius: ".8cqw",
    padding: "4cqw",
  };
  const dim = "var(--ink-secondary, currentColor)";
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.32,.72,0,1)",
    "--gap": "2cqw",
  } as React.CSSProperties;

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
        data-study="radio-group"
        data-folio="board"
        data-mono={alt}
        data-state={n}
        style={css}
      >
        {/* standalone field skin */}
        <div style={{ width: "79%", fontSize: "3.8cqw" }}>
          <div role="radiogroup" aria-label={t("排版", "Layout")}>
            {(cn
              ? ["紧凑", "标准", "宽松"]
              : ["Compact", "Default", "Relaxed"]
            ).map((v, i) => (
              <button
                role="radio"
                aria-checked={n === i}
                tabIndex={n === i ? 0 : -1}
                key={v}
                style={{ ...row, height: "14cqw", width: "100%" }}
                onClick={() => N(i)}
                onKeyDown={(e) => {
                  if (
                    ![
                      "ArrowUp",
                      "ArrowDown",
                      "ArrowRight",
                      "ArrowLeft",
                    ].includes(e.key)
                  )
                    return;
                  e.preventDefault();
                  const j = (i + (/Up|Left/.test(e.key) ? 2 : 1)) % 3;
                  N(j);
                  focus(
                    e.currentTarget.parentElement?.querySelectorAll("button")[
                      j
                    ],
                  );
                }}
              >
                <span
                  style={{ display: "flex", alignItems: "center", gap: "5cqw" }}
                >
                  <svg
                    aria-hidden
                    viewBox="0 0 40 26"
                    width="10cqw"
                    fill={n === i ? accent : ink}
                    style={{ transition: "fill var(--dur) var(--flow)" }}
                  >
                    {[0, 1, 2].map((j) => (
                      <rect
                        key={j}
                        x="0"
                        y={11 + (j - 1) * (5 + 3 * i)}
                        width={j === 2 ? 25 : 40}
                        height="3.5"
                      />
                    ))}
                  </svg>
                  {v}
                </span>
                <span
                  aria-hidden
                  style={{
                    display: "grid",
                    placeItems: "center",
                    borderRadius: "50%",
                    width: "5cqw",
                    height: "5cqw",
                    background:
                      n === i
                        ? accent
                        : "color-mix(in srgb,currentColor 18%,transparent)",
                    transition: "background-color var(--dur) var(--flow)",
                  }}
                >
                  <span
                    style={{
                      width: "2cqw",
                      height: "2cqw",
                      background: bg,
                      borderRadius: "50%",
                      transform: n === i ? "scale(1)" : "scale(0)",
                      transition:
                        "transform var(--dur) cubic-bezier(.22,.9,.35,1.25)",
                    }}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
