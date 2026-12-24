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
  const tags =
    sceneId === "stress"
      ? (cn
          ? "建筑 纸张 铅字 排印 创作 街区 版画 山谷 画册 海岸 田野 影像 天光 摄影 木材 织物 钢铁 水泥 尺度 展览 设计 装帧 印刷 留白 立面 字形 构图 视线 层次 速度 节奏 结构 展厅 光线 街角 气候 植物 地貌 园林 色彩 器物 版式 排列 导视 图案 校样 书店 博物馆"
          : "Form Paper Type Print Art Blocks Plate Peaks Books Coast Field Film Sky Photo Wood Wool Steel Stone Scale Show Idea Bind Ink Space Face Serif Frame Sight Depth Speed Pulse Grid Room Light Street Air Trees Soil Park Color Tools Layout Order Signs Motif Proof Shop Museum"
        ).split(" ")
      : cn
        ? ["空间", "建筑", "城市", "景观", "家具", "材料", "色彩", "光线"]
        : ["Space", "Form", "City", "Land", "Room", "Wood", "Color", "Light"];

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
        data-study="tag-fold"
        data-folio="board dials"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page" style={{ height: "49cqw" }}>
          <div className="rf-bar">
            <b className="rm-h">{t("空间手册", "Field guide")}</b>
            <span>{String(tags.length).padStart(2, "0")}</span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,minmax(0,1fr))",
              gap: "2cqw",
            }}
          >
            {tags.slice(0, 3).map((s) => (
              <span
                key={s}
                style={{
                  background: "var(--soft)",
                  textAlign: "center",
                  paddingBlock: "2cqw",
                }}
              >
                {s}
              </span>
            ))}
            <button
              aria-label={
                n
                  ? t("收起标签", "Collapse tags")
                  : t("展开标签", "Show all tags")
              }
              aria-expanded={!!n}
              onClick={() => {
                const list = box.current?.querySelector(".more-tags");
                if (list) list.scrollTop = 0;
                N(1 - n);
              }}
              style={{
                background: accent,
                color: bg,
                textAlign: "center",
              }}
            >
              {n ? "−" : "+" + (tags.length - 3)}
            </button>
          </div>
          <div
            className="more-tags"
            inert={!n}
            tabIndex={n && tags.length > 12 ? 0 : undefined}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,minmax(0,1fr))",
              gap: "2cqw",
              marginTop: "2cqw",
              maxHeight: "32cqw",
              overflowY: n ? "auto" : "hidden",
              overscrollBehavior: "contain",
            }}
          >
            {tags.slice(3).map((s, i) => (
              <span
                key={s}
                aria-hidden={!n}
                style={{
                  background: "var(--soft)",
                  paddingBlock: "2cqw",
                  textAlign: "center",
                  opacity: n,
                  transform: n ? "none" : "translateY(-3cqw)",
                  transition:
                    "all " +
                    ease +
                    " " +
                    (n ? ms * Math.min(5, i) * 0.1 : 0) +
                    "ms",
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
