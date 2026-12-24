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
  const [voted, V] = useState(false);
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
        data-study="suggest-join"
        data-folio="type wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div style={{ ...row, marginBottom: "4cqw" }}>
            <b style={{ fontSize: "5cqw" }}>
              {n ? t("相似建议", "Similar request") : t("我的草稿", "My draft")}
            </b>
            <span>{n ? "#042" : "01"}</span>
          </div>
          <div style={{ position: "relative", height: "33cqw" }}>
            {(cn
              ? ["希望地铁里没网也能读。", "支持离线阅读"]
              : ["Read on the train offline.", "Read offline"]
            ).map((s, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  fontSize: n === i ? "5.3cqw" : "3.6cqw",
                  fontWeight: n === i ? 600 : 400,
                  opacity: n === i ? 1 : 0.65,
                  transform: n === i ? "none" : "translateY(19cqw)",
                  transition:
                    "font-size " +
                    curve +
                    ", transform " +
                    curve +
                    ", opacity " +
                    curve,
                }}
              >
                {s}
              </div>
            ))}
            <span
              aria-live="polite"
              style={{
                position: "absolute",
                top: "18cqw",
                right: 0,
                fontSize: "4.2cqw",
                color: voted ? accent : ink,
                transform: voted ? "translateY(-1cqw)" : "none",
                transition: "color " + curve + ",transform " + curve,
              }}
            >
              {voted ? 29 : 28}
              {t(" 票", " votes")}
            </span>
          </div>
          <div style={row}>
            <button style={control} onClick={() => (n ? V(!voted) : N(1))}>
              {n
                ? voted
                  ? t("撤销投票", "Undo vote")
                  : t("＋ 投一票", "Vote")
                : t("查看相似建议 →", "See match →")}
            </button>
            <button
              style={{
                minHeight: "8cqw",
                visibility: n ? "visible" : "hidden",
              }}
              onClick={(e) => {
                if (e.isTrusted) box.current?.querySelector("button")?.focus();
                N(0);
              }}
            >
              {t("返回草稿", "Back to draft")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
