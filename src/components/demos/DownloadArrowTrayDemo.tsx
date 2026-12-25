"use client";
import React, { useState } from "react";
import { useAfter } from "./wave-input";
export function DownloadArrowTrayDemo({
  lang = "zh",
  sceneId = "studio",
  duration = 320,
  travel = 16,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  travel?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const ms = reducedMotion
    ? 0
    : Math.round(duration / Math.max(0.1, speedScale));
  const [result, set] = useState("idle");
  const after = useAfter();
  function save(e: React.MouseEvent<HTMLButtonElement>) {
    if (result === "busy") return;
    const preview =
      !e.isTrusted || !!e.currentTarget.closest(".guide-preview,[inert]");
    if (!preview) {
      const link = document.createElement("a");
      link.download = "raster-motion.txt";
      link.href =
        "data:text/plain;charset=utf-8," +
        encodeURIComponent(
          "Raster Motion\ntransition: transform 320ms cubic-bezier(.2,.82,.24,1);",
        );
      link.click();
    }
    set("busy");
    after(() => set(preview ? "preview" : "started"), ms);
  }
  return (
    <div
      data-craft="download-arrow-tray"
      data-wave="3"
      data-still={reducedMotion}
      data-dark={sceneId === "dark" || undefined}
      style={{ "--tempo": ms + "ms" } as React.CSSProperties}
    >
      <style>{`
.filetray{width:30cqw;height:30cqw;display:grid;place-items:center}.filetray[data-state=busy] .fallarrow{animation:file-fall var(--tempo) var(--settle) both}@keyframes file-fall{24%{translate:0 -2cqw}100%{translate:0 var(--drop);opacity:0}}`}</style>

      <button
        type="button"
        className="plate filetray"
        aria-label={
          cn ? "下载 raster-motion.txt" : "Download raster-motion.txt"
        }
        data-state={result}
        onClick={save}
        style={{ "--drop": travel + "cqw" } as React.CSSProperties}
      >
        <svg
          width="17cqw"
          viewBox="0 0 40 40"
          stroke="currentColor"
          strokeWidth="3.6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M4 28v7h32v-7" />
          {result === "started" || result === "preview" ? (
            <path
              d="M10 15l7 7L30 8"
              stroke="var(--accent)"
              className="wave-step"
            />
          ) : (
            <path
              className="fallarrow"
              d="M20 5v20M11 16l9 9 9-9"
              stroke="var(--accent)"
            />
          )}
        </svg>
      </button>
      <output className="engraved">
        {result === "started"
          ? cn
            ? "已发起下载"
            : "Download started"
          : result === "preview"
            ? cn
              ? "下载预览"
              : "Preview"
            : "raster-motion.txt"}
      </output>
    </div>
  );
}
