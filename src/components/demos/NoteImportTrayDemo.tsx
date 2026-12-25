"use client";
import React, { useState } from "react";

export function NoteImportTrayDemo({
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
  const rows = ["Grid.md", "Motion.md", "Notes.md"];
  return (
    <div
      data-craft="note-import-tray"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="note-import-tray"] .line{padding-block:1.65cqw;color:var(--sub);transition:opacity var(--move),transform var(--move)}[data-craft="note-import-tray"] .line{position:relative}[data-craft="note-import-tray"] .line:before{content:"";position:absolute;top:42%;height:1.6cqw;width:55%;background:var(--tone);border-radius:1cqw;transition:opacity var(--move);transition-delay:inherit}[data-craft="note-import-tray"][data-state="1"] .line:before{opacity:0}[data-craft="note-import-tray"] .line:nth-child(2):before{width:80%}'
        }
      </style>
      <section className="surface">
        <button
          type="button"
          aria-label={t("试导入三篇笔记", "Preview a note import")}
          aria-expanded={on}
          className="row"
          style={{ background: "transparent", padding: 0 }}
          onClick={() => setN(1 - n)}
        >
          <strong>
            {t("导入预览", "Import preview")}
            {on ? "　3 / 3" : "　0 / 3"}
          </strong>
          <span className="accent" style={{ fontSize: "4.8cqw" }}>
            {on ? "↺" : "→"}
          </span>
        </button>
        <div>
          {rows.map((v, i) => (
            <div
              key={i}
              style={{ transitionDelay: i * ms * 0.18 + "ms" }}
              className="line"
            >
              <span
                style={{
                  opacity: n,
                  transition: "opacity var(--move)",
                  transitionDelay: "inherit",
                }}
              >
                {v}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
