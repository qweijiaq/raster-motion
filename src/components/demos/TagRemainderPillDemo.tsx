"use client";
import React, { useState } from "react";

export function TagRemainderPillDemo({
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
  const tags = [
    t("网格", "Grid"),
    t("排版", "Type"),
    t("字重", "Weight"),
    t("极简", "Calm"),
    t("间距", "Gap"),
    t("动效", "Motion"),
  ];
  return (
    <div
      data-craft="tag-remainder-pill"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        <div className="row">
          {tags.slice(0, 3).map((x) => (
            <b className="tag" key={x}>
              {x}
            </b>
          ))}
          <button
            type="button"
            className="link"
            onClick={() => setN(1 - n)}
            aria-expanded={on}
            aria-label={on ? t("收起", "Collapse") : t("展开标签", "Show tags")}
          >
            {on ? "−" : "+3"}
          </button>
        </div>
        <div className="fold" data-show={on} inert={!on}>
          <div>
            <div style={{ display: "flex", gap: "3cqw" }}>
              {tags.slice(3).map((x) => (
                <b className="tag" key={x}>
                  {x}
                </b>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
