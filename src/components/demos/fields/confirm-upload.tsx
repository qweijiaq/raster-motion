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
    "--flow": "cubic-bezier(.28,.08,.16,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";

  const labels = cn
    ? ["等待上传", "传输中", "已传完", "等待确认", "已确认"]
    : ["Idle", "Transferring", "Sent", "Awaiting receipt", "Confirmed"];

  const busy = n > 0 && n < 4;
  useEffect(() => {
    if (!busy) return;
    const id = setTimeout(() => N(n + 1), 600);
    return () => clearTimeout(id);
  }, [busy, n]);
  const title = "Lake.jpg";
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
        data-study="confirm-upload"
        data-folio="meter board wax"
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
            <path
              d="M12 22H9a7 7 0 0 1 0-14A10 10 0 0 1 28 11a6 6 0 0 1 0 11h-4"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
            <path
              d="M18 27V12m-6 6 6-6 6 6"
              stroke="var(--ac)"
              strokeWidth="2"
              fill="none"
              style={{
                transform: n ? "translateY(-3px)" : "none",
                transition: "transform var(--dur)",
              }}
            />
          </svg>
          <div className="rf-bar">
            <b style={{ fontSize: "4.7cqw" }}>{title}</b>
            <span>{t("模拟", "Demo")}</span>
          </div>
          <div style={{ display: "flex", gap: "2cqw" }}>
            {[t("传输", "Transfer"), t("确认", "Receipt")].map((label, i) => (
              <div key={i} style={{ flex: 1 }}>
                <span>{label}</span>
                <div
                  style={{
                    height: "7cqw",
                    marginTop: "2cqw",
                    background: "var(--soft)",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      background: i ? accent : ink,
                      transformOrigin: "left",
                      transform:
                        "scaleX(" + Math.max(0, Math.min(1, n / 2 - i)) + ")",
                      transition: "transform " + ease,
                    }}
                  />
                </div>
              </div>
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
          </div>
        </div>
      </div>
    </div>
  );
}
