"use client";
import React, { useState } from "react";

export function ReferenceCopyChipDemo({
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
  const citation = "@misc{grid,\n  title = {Grid Studies},\n  year = {2026}\n}";
  async function copy(e: React.MouseEvent<HTMLButtonElement>) {
    if (!e.isTrusted || e.currentTarget.closest("[inert],.guide-preview")) {
      setN(3);
      return;
    }
    try {
      await navigator.clipboard.writeText(citation);
      setN(1);
    } catch {
      setN(2);
    }
  }
  React.useEffect(() => {
    if (!n || n === 2) return;
    const id = setTimeout(() => setN(0), 1500);
    return () => clearTimeout(id);
  }, [n]);
  return (
    <div
      data-craft="reference-copy-chip"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <section className="surface">
        <strong>BibTeX</strong>
        <code
          style={{
            whiteSpace: "pre-wrap",
            fontSize: "3cqw",
            userSelect: "text",
            WebkitUserSelect: "text",
          }}
        >
          {citation}
        </code>
        <div className="row">
          <small key={n} role="status" className="appear">
            {n === 2
              ? t("请选中文字复制", "Select text to copy")
              : n === 3
                ? t("演示中", "Preview")
                : on
                  ? t("已复制", "Copied")
                  : " .bib"}
          </small>
          <button type="button" className="action" onClick={copy}>
            {t("复制引用", "Copy citation")}
          </button>
        </div>
      </section>
    </div>
  );
}
