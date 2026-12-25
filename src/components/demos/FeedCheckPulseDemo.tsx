"use client";
import React, { useState } from "react";

export function FeedCheckPulseDemo({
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
      data-craft="feed-check-pulse"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        <div className="row">
          <strong>{t("未读", "Unread")}</strong>
          <b className="digits appear" key={n}>
            {on ? 2 : 0}
          </b>
        </div>
        <div className="fold" data-show={on} inert={!on}>
          <div>
            <div className="stack">
              <span>{t("网格之外", "Beyond the grid")}</span>
              <span
                style={{
                  opacity: on ? 1 : 0,
                  transition: "opacity var(--move) " + ms * 0.35 + "ms",
                }}
              >
                {t("排版的节奏", "Type rhythm")}
              </span>
            </div>
          </div>
        </div>
      </section>
      <button type="button" className="action" onClick={() => setN(on ? 0 : 1)}>
        {on ? t("全部已读", "Read all") : t("检查更新", "Check feed")}
      </button>
    </div>
  );
}
