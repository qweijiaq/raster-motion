"use client";
import React, { useState } from "react";

export function ThreadSwitchSlideDemo({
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
  const [n, setN] = useState(1);

  const values = ["6", "14", "4"];
  const options = [t("设计", "Design"), t("工程", "Dev"), t("文档", "Docs")];
  return (
    <div
      data-craft="thread-switch-slide"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface" style={{ overflow: "hidden" }}>
        <div
          style={{
            display: "flex",
            gap: "10cqw",
            transform:
              "translateX(calc(" + -100 * n + "% - " + 10 * n + "cqw))",
            transition: "transform var(--move)",
          }}
        >
          {values.map((v, i) => (
            <div
              className="row"
              aria-hidden={n !== i}
              style={{ flex: "0 0 100%" }}
              key={i}
            >
              <strong>
                {
                  [
                    t("新版标志", "New logo"),
                    t("合并请求", "Review"),
                    t("校对标题", "Proofread"),
                  ][i]
                }
              </strong>
              <span className="tag">{v}</span>
            </div>
          ))}
        </div>
      </section>
      <div
        className="choose"
        role="group"
        aria-label={t("左右切换会话", "Switch conversations")}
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
