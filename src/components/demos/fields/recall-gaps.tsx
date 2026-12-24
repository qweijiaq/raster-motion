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
    "--land": "url(/plates/ridge.jpg)",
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
  const checked = n > 0;
  const fixed = !!(n & 2),
    added = !!(n & 4);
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
        data-study="recall-gaps"
        data-folio="night photohead"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div style={row}>
            <b style={{ fontSize: "5.2cqw" }}>{t("月亮的光", "Moonlight")}</b>
            <button style={control} onClick={() => N(checked ? 0 : 1)}>
              {checked ? t("重来", "Reset") : t("核对讲解", "Review")}
            </button>
          </div>
          <div style={{ height: "42cqw", marginTop: "5cqw" }}>
            {(cn
              ? [
                  "月球围绕地球运行。",
                  fixed ? "月球反射阳光。" : "月球自己发光。",
                  added ? "月相随相对位置改变。" : "还没提到月相。",
                ]
              : [
                  "The Moon orbits Earth.",
                  fixed
                    ? "It reflects sunlight."
                    : "It produces its own light.",
                  added ? "Geometry changes its phase." : "What about phases?",
                ]
            ).map((s, i) => {
              const resolved =
                i === 0 || (i === 1 && fixed) || (i === 2 && added);
              return (
                <div
                  key={i}
                  style={{
                    ...row,
                    height: "13cqw",
                    fontSize: cn ? "4.2cqw" : "3.7cqw",
                    opacity: i === 2 && !checked ? 0 : 1,
                    transform: checked ? "none" : "translateY(-2cqw)",
                    transition: "opacity " + curve + ", transform " + curve,
                    transitionDelay: checked ? i * ms * 0.15 + "ms" : "0ms",
                  }}
                  aria-hidden={i === 2 && !checked}
                >
                  <span>{s}</span>
                  <button
                    aria-pressed={resolved}
                    aria-disabled={i === 0}
                    tabIndex={!checked || !i ? -1 : 0}
                    onClick={() => {
                      if (i) N(n ^ (1 << i));
                    }}
                    style={{
                      ...control,
                      visibility: checked ? "visible" : "hidden",
                      cursor: i ? "pointer" : "default",
                      color: resolved ? ink : accent,
                      fontSize: "3.4cqw",
                    }}
                  >
                    {resolved
                      ? t("✓ 正确", "✓ Right")
                      : i === 1
                        ? t("改正", "Correct")
                        : t("补上", "Add")}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
