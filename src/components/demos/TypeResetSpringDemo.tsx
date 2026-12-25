"use client";
import React, { useState } from "react";

export function TypeResetSpringDemo({
  lang = "zh",
  sceneId = "light",
  duration = 370,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const t = (zh: string, en: string) => (lang === "zh" ? zh : en);
  const ms = reducedMotion
    ? 0
    : Math.round(
        (duration * 100) / Math.max(1, speed) / Math.max(0.1, speedScale),
      );
  const [n, setN] = useState(0);

  const values = ["1.1", "1.5", "1.9"];
  const value = values[n];
  const options = [t("紧凑", "Tight"), t("默认", "Reset"), t("宽松", "Open")];
  return (
    <div
      data-craft="type-reset-spring"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section
        className="reader"
        style={{
          lineHeight: value,
          letterSpacing: (n - 1) * 0.08 + "em",
          transition: "line-height var(--move),letter-spacing var(--move)",
        }}
      >
        {t(
          "一行能读多少字，取决于字号、间距和页面的宽度。",
          "The size and spacing of type affect how many words fit on a line.",
        )}
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("还原默认排版", "Restore the default spacing")}
        style={
          { "--count": options.length, "--index": n } as React.CSSProperties
        }
      >
        <i aria-hidden />
        {options.map((v, i) => (
          <button
            type="button"
            key={v}
            aria-pressed={n === i}
            onClick={() => setN(i)}
          >
            {v}
          </button>
        ))}
      </div>
    </div>
  );
}
