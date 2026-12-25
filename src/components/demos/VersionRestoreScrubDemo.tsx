"use client";
import React, { useState } from "react";

export function VersionRestoreScrubDemo({
  lang = "zh",
  sceneId = "light",
  duration = 420,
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
      data-craft="version-restore-scrub"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        <small>
          {t("当前版本", "Current")}　0{on ? 8 : 9}
        </small>
        <strong className="appear" key={n} style={{ fontSize: "5cqw" }}>
          {on ? t("写给春天", "To spring") : t("春天来信", "Spring letters")}
        </strong>
        <div className="row">
          <small>08</small>
          <span>{t("写给春天", "To spring")}</span>
        </div>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("撤销", "Undo") : t("恢复 08", "Restore 08")}
      </button>
    </div>
  );
}
