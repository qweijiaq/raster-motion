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
        data-study="reading-veil"
        data-folio="leaf type"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "74%", position: "relative", height: "60cqw" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              height: "12cqw",
              transition: "transform " + ease + ",opacity " + ease,
              opacity: n ? 0 : 1,
              transform: n ? "translateY(-8cqw)" : "none",
            }}
          >
            <b>{t("雨季", "Rainfall")}</b>
            <span>03 / 08</span>
          </div>
          <div
            tabIndex={0}
            className="rm-body"
            style={{
              overflowY: "auto",
              height: "42cqw",
              fontSize: "4.1cqw",
              lineHeight: 1.55,
              overscrollBehavior: "contain",
            }}
            onFocus={() => N(0)}
            onScroll={() => N(1)}
            onClick={() => N(0)}
          >
            {t(
              "下了一整夜的雨。天亮后，厨房窗外的竹叶还在往下滴水。小路积着水，邮差把自行车停在桥的另一头，把报纸卷起来，塞进油布袋里。",
              "It rained all night. In the morning, water still dripped from the bamboo outside the kitchen. The postman parked his bicycle across the bridge and rolled the paper into a waterproof bag.",
            )}
          </div>
          <button
            onClick={() => N(1 - n)}
            className="rf-action"
            aria-pressed={!!n}
          >
            {n ? t("显示工具", "Show tools") : t("沉浸阅读", "Immerse")}
          </button>
        </div>
      </div>
    </div>
  );
}
