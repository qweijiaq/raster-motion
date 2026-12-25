"use client";
import React, { useState } from "react";

export function ProjectActionStripDemo({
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
  const on = n === 1;
  const rows = [
    t("重命名", "Rename"),
    t("复制副本", "Duplicate"),
    t("移入归档", "Archive"),
  ];
  const [last, act] = useState(-1);
  return (
    <div
      data-craft="project-action-strip"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="project-action-strip"] .line{padding-block:1.65cqw;color:var(--sub);transition:opacity var(--move),transform var(--move)}'
        }
      </style>
      <section className="surface" style={{ width: "78cqw" }}>
        <button
          type="button"
          aria-label={t("展开项目操作", "Reveal project actions")}
          aria-expanded={on}
          className="row"
          style={{ background: "transparent", padding: 0 }}
          onClick={() => setN(1 - n)}
        >
          <strong>
            {
              [
                t("网格实验", "Grid study"),
                t("新版网格", "Grid v2"),
                t("网格副本", "Grid copy"),
                t("已归档", "Archived"),
              ][last + 1]
            }
          </strong>
          <span className="accent" style={{ fontSize: "4.8cqw" }}>
            {on ? "−" : "+"}
          </span>
        </button>
        <div className="fold" data-show={on} inert={!on}>
          <div>
            <div className="row">
              {rows.map((v, i) => (
                <button
                  type="button"
                  key={i}
                  style={{ flex: 1, paddingInline: ".45cqw" }}
                  onClick={(e) => {
                    act(i);
                    setN(0);
                    if (e.isTrusted)
                      e.currentTarget
                        .closest("section")
                        ?.querySelector("button")
                        ?.focus({ preventScroll: true });
                  }}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
