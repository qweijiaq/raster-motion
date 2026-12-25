"use client";
import React, { useState } from "react";

export function PageOverlaySheetDemo({
  lang = "zh",
  sceneId = "light",
  duration = 465,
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
  const on = n === 1;

  return (
    <div
      data-craft="page-overlay-sheet"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section
        className="surface"
        style={{
          width: on ? "72cqw" : "56cqw",
          transition: "width var(--move)",
        }}
      >
        <strong>{t("第 12 页", "Page 12")}</strong>
        <div className="fold" data-show={on} inert={!on}>
          <div>
            <div className="reader">
              {t(
                "分栏前，先确定一行能放多少字。",
                "Set the line length before choosing columns.",
              )}
            </div>
          </div>
        </div>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("收起", "Close") : t("展开阅读", "Read")}
      </button>
    </div>
  );
}
