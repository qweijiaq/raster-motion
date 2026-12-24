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
  const [pending, P] = useState(0),
    [failed, F] = useState(false);
  useEffect(() => {
    if (!pending) return;
    const id = setTimeout(() => {
      if (pending === 1) N((old) => 1 - old);
      F(pending === 2);
      P(0);
    }, 850);
    return () => clearTimeout(id);
  }, [pending]);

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
        data-study="connection-toggle"
        data-folio="dials desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ textAlign: "center" }}>
          <button
            role="switch"
            aria-checked={!!n}
            disabled={!!pending}
            aria-label={t("连接样例", "Sample connection")}
            style={{
              width: "42cqw",
              height: "22cqw",
              background: n ? accent : "#969792",
              padding: "2cqw",
              borderRadius: "12cqw",
              transition: "background " + ease,
            }}
            onClick={() => P(1)}
          >
            <span
              style={{
                display: "block",
                width: "18cqw",
                height: "18cqw",
                background:
                  "radial-gradient(ellipse at 45% 20%, #fff, #efefeb 64%, #bdbcb8)",
                borderRadius: "50%",
                boxShadow: "0 1cqw 1.4cqw #0004, inset 0 .25cqw .4cqw #fff",
                transform: n ? "translateX(20cqw)" : "none",
                transition: "transform " + ease,
              }}
            />
          </button>
          <div role="status" style={{ height: "12cqw", paddingTop: "3cqw" }}>
            {pending
              ? t("等待确认…", "Waiting…")
              : failed
                ? t("失败，状态未变", "Failed, unchanged")
                : n
                  ? t("已连接", "Connected")
                  : t("已断开", "Disconnected")}
          </div>
          <button
            disabled={!!pending}
            onClick={() => P(2)}
            className="rf-action"
          >
            {t("模拟失败", "Simulate failure")}
          </button>
        </div>
      </div>
    </div>
  );
}
