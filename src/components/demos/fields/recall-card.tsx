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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 520) / speedScale;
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
    "--flow": "cubic-bezier(.35,.04,.18,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const [score, S] = useState("");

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
        data-study="recall-card"
        data-folio="night type"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ perspective: "140cqw", width: "72%" }}>
          <button
            onClick={() => N(1 - n)}
            aria-expanded={!!n}
            style={{
              width: "100%",
              height: "39cqw",
              position: "relative",
              transition: "transform " + ease,
              transformStyle: "preserve-3d",
              transform: n ? "rotateX(180deg)" : "none",
            }}
          >
            {[
              t("为什么要留白？", "Why leave space?"),
              t(
                "让相关的内容靠近，让不同的组彼此分开。",
                "Group related items. Separate distinct ideas.",
              ),
            ].map((s, i) => (
              <span
                key={i}
                aria-hidden={n !== i}
                style={{
                  background: i ? ink : "var(--rm-panel)",
                  color: i ? bg : ink,
                  backfaceVisibility: "hidden",
                  position: "absolute",
                  inset: 0,
                  padding: "6cqw",
                  transform: i ? "rotateX(180deg)" : "none",
                  fontWeight: 600,
                  fontSize: i ? "4.6cqw" : "6cqw",
                  boxShadow: "0 2cqw 5cqw #0001",
                  borderRadius: "2cqw",
                }}
              >
                <span
                  className="rm-k"
                  style={{ display: "block", marginBottom: "3cqw" }}
                >
                  {i ? t("我的回答", "My answer") : t("点击翻面", "Flip")}
                </span>
                {s}
              </span>
            ))}
          </button>
          <div className="rm-row" style={{ height: "12cqw" }}>
            {n ? (
              [t("再练一次", "Again"), t("记得", "Got it")].map((s) => (
                <button
                  key={s}
                  className="rf-action"
                  onClick={() => {
                    S(s);
                    N(0);
                    focus();
                  }}
                >
                  {s}
                </button>
              ))
            ) : (
              <span aria-live="polite">{score && "✓ " + score}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
