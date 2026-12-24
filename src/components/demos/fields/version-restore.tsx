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
        data-study="version-restore"
        data-folio="wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>
              {
                [
                  t("当前稿", "Current"),
                  t("历史预览", "Preview"),
                  t("已载入历史稿", "Loaded revision"),
                ][n]
              }
            </b>
            <span>{n ? "07:14" : "09:35"}</span>
          </div>
          <div
            className="rm-body rm-reveal"
            key={n}
            style={{ height: "25cqw" }}
          >
            {n
              ? t("山下有一条河流。", "There is a river below.")
              : t(
                  "河水绕过山脚，流向东边。",
                  "A river bends east around the hill.",
                )}
          </div>
          <div className="rm-row">
            {n === 1 ? (
              <>
                <button
                  onClick={() => {
                    N(0);
                    focus();
                  }}
                >
                  {t("取消", "Cancel")}
                </button>
                <button
                  className="rf-action"
                  onClick={() => {
                    N(2);
                    focus();
                  }}
                >
                  {t("载入旧稿", "Load version")}
                </button>
              </>
            ) : (
              <button className="rf-action" onClick={() => N(n ? 0 : 1)}>
                {n
                  ? t("返回当前稿", "Restore current")
                  : t("预览旧稿", "Preview")}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
