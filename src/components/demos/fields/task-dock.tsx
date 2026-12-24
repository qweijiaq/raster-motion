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
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.35,.04,.18,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const items = cn
    ? ["索引章节", "整理摘录", "绘制封面"]
    : ["Index chapters", "Collect notes", "Render cover"];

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
        data-study="task-dock"
        data-folio="board"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          style={{
            position: "absolute",
            bottom: "10cqw",
            width: n ? "40%" : "75%",
            background: ink,
            color: bg,
            padding: "3cqw 5cqw",
            borderRadius: n ? "6cqw" : "2cqw",
            transition: "width " + ease + ",border-radius " + ease,
          }}
        >
          <button
            className="rm-row"
            style={{ width: "100%", height: "7cqw", whiteSpace: "nowrap" }}
            aria-expanded={!n}
            onClick={() => N(1 - n)}
          >
            <b>{n ? t("运行中", "Active") : t("任务中心", "Tasks")}</b> 2
            <span>{n ? "↑" : "↓"}</span>
          </button>
          <div
            aria-hidden={!!n}
            style={{
              height: n ? 0 : "32cqw",
              transition: "height " + ease + ",opacity " + ease,
              overflow: "hidden",
              opacity: 1 - n,
            }}
          >
            {items.map((s, i) => (
              <div
                key={i}
                style={{
                  height: "10cqw",
                  minWidth: "64cqw",
                  whiteSpace: "nowrap",
                }}
                className="rm-row"
              >
                {s}
                <span>{["✓", "62%", "24%"][i]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
