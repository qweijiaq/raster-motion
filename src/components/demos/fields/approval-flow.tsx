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
  const ease = "var(--dur) var(--flow)";
  const [busy, B] = useState(false);
  useEffect(() => {
    if (!busy) return;
    const id = setTimeout(() => {
      N(n + 1);
      B(false);
    }, 600);
    return () => clearTimeout(id);
  }, [busy, n]);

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
        data-study="approval-flow"
        data-folio="board wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page" style={{ height: "52cqw" }}>
          <div className="rf-bar">
            {t("示例申请", "Demo queue")}
            <b>0{3 - n}</b>
            <button
              className="rf-action"
              disabled={busy}
              onClick={() => {
                if (n === 3) N(0);
                else B(true);
              }}
            >
              {busy
                ? "…"
                : n === 3
                  ? t("重置", "Reset")
                  : t("处理首项", "Process first")}
            </button>
          </div>
          {["Lin", "Ali", "Mo"].map((s, i) => (
            <div
              key={s}
              style={{
                height: i < n ? 0 : "12cqw",
                overflow: "hidden",
                opacity: i < n ? 0 : 1,
                transition: "height " + ease + ", opacity " + ease,
              }}
            >
              <div className="rm-row">
                <b style={{ fontSize: "4cqw" }}>{s}</b>
                <span>
                  {i === n && busy ? t("处理中", "Working") : "# 00" + (i + 1)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
