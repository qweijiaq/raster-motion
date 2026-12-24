"use client";
import { PrintPlate } from "../PrintPlate";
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
  const ease = "var(--dur) var(--flow)";
  const [value, V] = useState("Paper-042");
  const ref = useRef<HTMLInputElement>(null);
  function toggle() {
    const p = ref.current!,
      a = p.selectionStart,
      b = p.selectionEnd,
      x = p.scrollLeft;
    N(1 - n);
    requestAnimationFrame(() => {
      p.setSelectionRange(a, b);
      p.scrollLeft = x;
    });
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
        data-study="eye-shutter"
        data-folio="board  exhibit"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-print" aria-hidden>
            <PrintPlate index={4} mono={alt} />
          </div>
          <div style={{ width: "22cqw", margin: "0 auto 6cqw" }}>
            <svg viewBox="0 0 72 44" width="100%">
              <path
                d="M2 23Q35 -16 70 23Q36 61 2 23"
                fill={ink}
                style={{
                  transformOrigin: "center",
                  transform: n ? "none" : "scaleY(.11)",
                  transition: "transform " + ease,
                }}
              />
              <circle
                cx="36"
                cy="22"
                r="14"
                fill={bg}
                style={{ opacity: n, transition: "opacity " + ease }}
              />
              <circle cx="40" cy="17" r="4" fill={ink} opacity={n} />
            </svg>
          </div>
          <div
            className="rm-row"
            style={{
              background: "var(--soft)",
              padding: "3cqw",
              borderRadius: "1.5cqw",
            }}
          >
            <input
              ref={ref}
              aria-label={t("示例密码", "Sample password")}
              autoComplete="off"
              spellCheck={false}
              value={value}
              onChange={(e) => V(e.target.value)}
              type={n ? "text" : "password"}
              style={{ fontSize: "4cqw", width: "70%", letterSpacing: ".05em" }}
            />
            <button
              className="rf-action"
              aria-pressed={!!n}
              onPointerDown={(e) => e.preventDefault()}
              onClick={toggle}
            >
              {n ? t("隐藏", "Hide") : t("显示", "Show")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
