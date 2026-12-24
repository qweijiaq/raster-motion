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
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--land": "url(/plates/valley.jpg)",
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
        data-study="orphan-note"
        data-folio="type leaf sky photohead type"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div
            className="rm-body"
            style={{ fontSize: "5cqw", userSelect: "text" }}
          >
            {t(
              "“枝头的雪化了，像下了一场很小的雨。”",
              "“Snow melted on the branch like a very small rain.”",
            )}
          </div>
          <div className="rm-row" style={{ marginTop: "4cqw" }}>
            <span>§ 06</span>
            <button className="rf-action" onClick={() => N(1 - n)}>
              {n ? t("关闭", "Close") : t("模拟恢复", "Try restore")}
            </button>
          </div>
          <div style={{ height: "12cqw" }}>
            {!!n && (
              <div className="rm-reveal" role="status">
                {t(
                  "找不到原章节。仍可选中上面的文字复制。",
                  "Chapter missing. Select the text above to keep it.",
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
