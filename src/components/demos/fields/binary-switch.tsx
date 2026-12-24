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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 220) / speedScale;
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
        data-study="binary-switch"
        data-folio="night dials"
        data-mono={alt}
        data-state={n}
        style={css}
      >
        {/* standalone field skin */}
        <div style={{ width: "79%", fontSize: "3.8cqw" }}>
          <svg
            viewBox="0 0 160 62"
            aria-hidden
            style={{ display: "block", width: "100%", marginBottom: "6cqw" }}
          >
            {Array.from({ length: 21 }, (_, i) => (
              <ellipse
                key={i}
                cx={80}
                cy={31}
                rx="43"
                ry="12"
                fill="none"
                stroke={n ? accent : ink}
                strokeWidth=".95"
                style={{
                  transformOrigin: "80px 31px",
                  transform:
                    "translateX(" +
                    (i - 10) * 3 +
                    "px) rotate(" +
                    (i - 10) * (n ? 3.4 : 0.35) +
                    "deg)",
                  transition:
                    "transform " +
                    ms * 1.45 +
                    "ms cubic-bezier(.22,1,.36,1) " +
                    (n ? i : 20 - i) * ms * 0.022 +
                    "ms, stroke " +
                    flow,
                }}
              />
            ))}
          </svg>
          <button
            role="switch"
            aria-checked={!!n}
            aria-label={t("实时预览", "Live preview")}
            onClick={() => N(1 - n)}
            style={{ ...row, width: "100%" }}
          >
            <span>
              <b style={{ fontSize: "5cqw" }}>
                {t("实时预览", "Live preview")}
              </b>
              <span style={{ display: "block", marginTop: "2cqw", color: dim }}>
                {n ? t("已开启", "On") : t("已关闭", "Off")}
              </span>
            </span>
            <span
              style={{
                width: "19cqw",
                transition: "background-color " + flow,
                padding: "1cqw",
                borderRadius: "6cqw",
                background: n
                  ? accent
                  : "color-mix(in srgb,currentColor 25%,transparent)",
              }}
            >
              <span
                style={{
                  display: "block",
                  background: "#faf9f6",
                  width: "8cqw",
                  height: "8cqw",
                  borderRadius: "50%",
                  transform: "translateX(" + 9 * n + "cqw)",
                  transition:
                    "transform var(--dur) cubic-bezier(.34,1.42,.64,1)",
                }}
              />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
