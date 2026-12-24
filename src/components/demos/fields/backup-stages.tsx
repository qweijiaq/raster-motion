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
  const t = (zh: string, en: string) => (cn ? zh : en);
  const [n, N] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const focus = (i = 0) =>
    requestAnimationFrame(() => {
      if (!box.current?.closest("[inert]"))
        box.current
          ?.querySelectorAll("button")
          [i]?.focus({ preventScroll: true });
    });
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
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const labels = cn
    ? ["等待导出", "选择位置", "准备文件", "正在写入", "导出完成"]
    : ["Ready", "Location", "Preparing", "Writing", "Complete"];

  const busy = n > 0 && n < 4;
  useEffect(() => {
    if (!busy) return;
    const id = setTimeout(() => N(n + 1), 600);
    return () => clearTimeout(id);
  }, [busy, n]);
  const title = "Notes.zip";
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
        data-study="backup-stages"
        data-folio="meter night wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <svg
            viewBox="0 0 36 30"
            aria-hidden
            style={{ width: "19cqw", height: "16cqw", marginBottom: "3cqw" }}
          >
            {[2, 1, 0].map((j) => (
              <g
                key={j}
                style={{
                  transform: "translateY(" + j * (n ? 7 : 5) + "px)",
                  transition: "transform var(--dur)",
                }}
              >
                <rect
                  x="3"
                  y="2"
                  width="30"
                  height="11"
                  rx="2"
                  fill={j < n ? accent : ink}
                  stroke={bg}
                />
                <path d="M6 9h17" stroke={bg} />
                <circle cx="29" cy="8" r="1" fill={bg} />
              </g>
            ))}
          </svg>
          <div className="rf-bar">
            <b style={{ fontSize: "4.7cqw" }}>{title}</b>
            <span>{t("模拟", "Demo")}</span>
          </div>

          <div style={{ display: "flex", gap: "1cqw", height: "12cqw" }}>
            {arr(4).map((i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  background: i < n ? accent : "var(--soft)",
                  transition: "background " + ease,
                }}
              />
            ))}
          </div>
          <div className="rm-row" style={{ marginTop: "5cqw" }}>
            <span key={n} className="rm-reveal" role="status">
              {labels[n]}
            </span>
            <button
              disabled={busy}
              className="rf-action"
              onClick={() => {
                N(n === 4 ? 0 : 1);
              }}
            >
              {n === 4 ? t("重置", "Reset") : t("开始", "Start")}
            </button>
            {busy && (
              <button
                onClick={() => {
                  N(0);
                  focus();
                }}
              >
                {t("取消", "Cancel")}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
