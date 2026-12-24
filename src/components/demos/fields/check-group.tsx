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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 200) / speedScale;
  const bg = "var(--rm-paper)",
    ink = "var(--rm-ink)",
    accent = alt ? ink : "var(--rm-accent)";
  const t = (zh: string, en: string) => (cn ? zh : en);
  const [n, N] = useState(3);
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
        data-study="check-group"
        data-folio="desk"
        data-mono={alt}
        data-state={n}
        style={css}
      >
        {/* standalone field skin */}
        <div style={{ width: "41%", marginLeft: "43cqw", fontSize: "3.8cqw" }}>
          <svg
            aria-hidden
            viewBox="0 0 100 140"
            style={{
              width: "36cqw",
              position: "absolute",
              left: "8cqw",
              top: "12cqw",
              boxShadow: "var(--elevation)",
              background: "var(--stock)",
            }}
          >
            <rect
              width="100"
              height="140"
              fill="#e3dac5"
              style={{
                opacity: n & 4 ? 1 : 0,
                transition: "opacity var(--dur)",
              }}
            />
            <g
              style={{
                opacity: n & 2 ? 1 : 0,
                transformOrigin: "50px 80px",
                transform: n & 2 ? "none" : "translateY(12px) scale(.95)",
                transition:
                  "opacity " +
                  ms * 0.75 +
                  "ms ease-out, transform var(--dur) cubic-bezier(.22,1,.36,1)",
              }}
            >
              {Array.from({ length: 9 }, (_, j) => (
                <circle
                  key={j}
                  cx={32 + j * 4.5}
                  cy={100 - j * 4}
                  r="28"
                  fill={j === 8 ? accent : "none"}
                  stroke={alt ? ink : "#211f1e"}
                  strokeWidth="1.3"
                />
              ))}
            </g>
            <g
              fill={n & 4 ? "#191918" : ink}
              style={{
                opacity: n & 1 ? 1 : 0,
                transition: "opacity var(--dur)",
              }}
            >
              <text
                x="6"
                y="24"
                fontSize="23"
                fontWeight="700"
                letterSpacing="-1"
              >
                Orbit
              </text>
              <text x="7" y="36" fontSize="6">
                Vol. 08
              </text>
            </g>
          </svg>
          {(cn
            ? ["全部图层", "文字", "插图", "底色"]
            : ["All layers", "Type", "Artwork", "Paper"]
          ).map((v, i) => {
            const active = i ? !!(n & (1 << (i - 1))) : n > 0,
              mixed = !i && n > 0 && n < 7;
            return (
              <button
                role="checkbox"
                aria-checked={mixed ? "mixed" : active}
                style={{
                  ...row,
                  width: "100%",
                  height: "12cqw",
                  fontWeight: i ? 400 : 650,
                  marginBottom: i ? 0 : "3cqw",
                }}
                key={v}
                onClick={() => N(i ? n ^ (1 << (i - 1)) : n === 7 ? 0 : 7)}
              >
                {v}
                <svg
                  viewBox="0 0 20 20"
                  width="5cqw"
                  aria-hidden
                  style={{
                    borderRadius: ".7cqw",
                    background: active
                      ? ink
                      : "color-mix(in srgb,currentColor 14%,transparent)",
                    transform: active ? "scale(1)" : "scale(.94)",
                    transition:
                      "background-color 180ms cubic-bezier(.22,1,.36,1), transform 180ms cubic-bezier(.22,1,.36,1)",
                  }}
                >
                  <path
                    d={mixed ? "M4 10H16" : "M4 10L8 14L16 6"}
                    stroke={bg}
                    fill="none"
                    strokeWidth="2"
                    pathLength="1"
                    strokeDasharray="1"
                    strokeDashoffset={active ? 0 : 1}
                    style={{ transition: "stroke-dashoffset " + flow }}
                  />
                </svg>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
