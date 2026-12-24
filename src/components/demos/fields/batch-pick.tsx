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
  const count = arr(3).filter((i) => n & (1 << i)).length;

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
        data-study="batch-pick"
        data-folio="board wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div style={{ height: "12cqw" }}>
            {n ? (
              <div className="rm-row rm-reveal">
                <b>{count} / 2</b>
                <button
                  className="rf-action"
                  onClick={() => {
                    N(0);
                    focus();
                  }}
                >
                  {t("取消选择", "Clear")}
                </button>
              </div>
            ) : (
              <b>{t("选择两条笔记", "Pick two notes")}</b>
            )}
          </div>
          {(cn
            ? ["一场春雨", "下一个车站", "桥上的人"]
            : ["Spring rain", "Next stop", "On the bridge"]
          ).map((s, i) => {
            const checked = !!(n & (1 << i));
            return (
              <button
                key={i}
                className="rm-row"
                role="checkbox"
                aria-checked={checked}
                disabled={count === 2 && !checked}
                style={{
                  height: "13cqw",
                  width: "100%",
                  background: checked ? ink : "var(--soft)",
                  color: checked ? bg : ink,
                  paddingInline: "4cqw",
                  marginBottom: "1cqw",
                  transition: "background " + ease,
                }}
                onClick={() => N(n ^ (1 << i))}
              >
                {s}
                <span aria-hidden>{checked ? "✓" : "＋"}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
