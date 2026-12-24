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
  const curve = "var(--dur) var(--flow)";
  const row: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  };
  const control: React.CSSProperties = {
    fontWeight: 550,
    minHeight: "8cqw",
    color: accent,
  };
  const [correct, C] = useState(false);
  const editing = n === 1;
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
        data-study="review-return"
        data-folio="quiet board sky"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div style={{ ...row, marginBottom: "6cqw" }}>
            <b style={{ fontSize: "5cqw" }}>
              {editing
                ? t("正文 · 第二节", "Section 2")
                : t("发布检查", "Preflight")}
            </b>
            <span aria-live="polite">
              {n === 2
                ? t("示例已导出", "Demo exported")
                : correct
                  ? t("已通过", "Passed")
                  : t("1 项阻断", "1 blocker")}
            </span>
          </div>
          <div style={{ height: "23cqw", overflow: "hidden" }}>
            <div
              style={{
                transform: editing ? "translateY(-23cqw)" : "none",
                transition: "transform " + curve,
              }}
            >
              <div
                aria-hidden={editing}
                style={{ height: "23cqw", fontSize: "4cqw", lineHeight: 2.3 }}
              >
                <b>
                  {correct
                    ? t("✓  图 02 已补图注", "✓  Caption added")
                    : t("图 02 缺少图注", "Missing caption · Fig. 02")}
                </b>
                <div style={{ opacity: 0.72 }}>
                  {t("建议　缩短副标题", "Tip　Shorten subtitle")}
                </div>
              </div>
              <div aria-hidden={!editing} style={{ ...row, height: "23cqw" }}>
                <svg viewBox="0 0 100 60" style={{ width: "33cqw" }}>
                  <rect width="100" height="60" fill="#dadad7" />
                  <circle cx="69" cy="18" r="11" fill={accent} />
                  <path
                    d="M0 56L40 10L87 60H0Z M54 60L90 26L100 35V60"
                    fill="#212121"
                  />
                </svg>
                <b>{t("图 02　日出", "Fig. 02　Sunrise")}</b>
              </div>
            </div>
          </div>
          <div style={{ ...row, marginTop: "5cqw" }}>
            <button
              style={control}
              onClick={() => {
                if (editing) {
                  C(true);
                  N(0);
                } else if (correct) {
                  C(false);
                  N(0);
                } else N(1);
              }}
            >
              {editing
                ? t("采用图注并复检", "Add and recheck")
                : correct
                  ? t("重置", "Reset")
                  : t("定位图 02 →", "Find Fig. 02 →")}
            </button>
            <button
              style={{ padding: "2cqw 4cqw", background: ink, color: bg }}
              disabled={!correct || n === 2}
              onClick={() => N(2)}
            >
              {t("模拟导出", "Simulate export")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
