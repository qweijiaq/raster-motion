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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 240) / speedScale;
  const bg = "var(--rm-paper)",
    ink = "var(--rm-ink)",
    accent = alt ? ink : "var(--rm-accent)";
  const t = (zh: string, en: string) => (cn ? zh : en);
  const [n, N] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const focus = (i = 0) =>
    requestAnimationFrame(() => {
      if (!box.current?.closest("[inert]"))
        box.current
          ?.querySelectorAll("button")
          [i]?.focus({ preventScroll: true });
    });
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.22,.62,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  useEffect(() => {
    if (n === 2) {
      const id = setTimeout(() => {
        N(3);
        focus();
      }, 900);
      return () => clearTimeout(id);
    }
  }, [n]);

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
        data-study="impact-check"
        data-folio="board type wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          className="rf-page"
          style={{
            background: "var(--rm-panel)",
            color: ink,
            padding: "5cqw",
            borderRadius: "2cqw",
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape" && n === 1) {
              N(0);
              focus();
              e.stopPropagation();
            }
          }}
        >
          <b className="rm-h">
            {n === 3 ? t("已移除", "Removed") : t("夏日手记", "Summer notes")}
          </b>
          <div
            style={{ height: "16cqw", paddingBlock: "2cqw" }}
            aria-live="polite"
          >
            {n === 0 ? (
              t("样例合集", "Sample collection")
            ) : n === 3 ? (
              t("仅本次演示", "Demo only")
            ) : n === 2 ? (
              t("正在移除…", "Removing…")
            ) : (
              <div className="rm-reveal">
                {t(
                  "将同时移除 3 篇笔记和 2 张插图。",
                  "Includes 3 notes and 2 illustrations.",
                )}
              </div>
            )}
          </div>
          <div className="rm-row">
            {n === 0 || n === 3 ? (
              <button
                className="rf-action"
                onClick={() => {
                  N(n ? 0 : 1);
                  focus();
                }}
              >
                {n
                  ? t("恢复示例", "Restore")
                  : t("移除合集", "Remove collection")}
              </button>
            ) : (
              <>
                <button
                  disabled={n === 2}
                  onClick={() => {
                    N(0);
                    focus();
                  }}
                >
                  {t("取消", "Cancel")}
                </button>
                <button
                  className="rf-action"
                  disabled={n === 2}
                  onClick={() => N(2)}
                >
                  {t("确认移除", "Confirm")}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
