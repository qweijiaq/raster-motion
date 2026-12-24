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
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.22,.62,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const data = ["news.example", "docs.example", "news.example", "-"];
  useEffect(() => {
    if (n === 1 || n === 2) {
      const id = setTimeout(() => N(n + 1), 720);
      return () => clearTimeout(id);
    }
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
        data-study="feed-check"
        data-folio="night wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>{t("订阅样例", "Feeds")}</b>
            <button
              disabled={n === 1 || n === 2}
              onClick={() => N(n ? 0 : 1)}
              className="rf-action"
            >
              {n === 3 ? t("重置", "Reset") : t("模拟检查", "Check")}
            </button>
          </div>
          {data.map((s, i) => (
            <div className="rm-row" key={i} style={{ height: "9cqw" }}>
              {s}
              {n > 0 && (
                <span
                  className="rm-reveal"
                  style={{ color: i < 2 ? accent : ink }}
                >
                  {i < 2
                    ? n > i + 1
                      ? t("有效 ✓", "Valid ✓")
                      : t("处理中", "Queued")
                    : i === 2
                      ? t("重复", "Duplicate")
                      : t("无效", "Invalid")}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
