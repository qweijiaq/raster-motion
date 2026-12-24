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
        data-study="preview-expand"
        data-folio="board sky wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page" style={{ height: "53cqw" }}>
          <div className="rf-bar">
            <b className="rm-h">{t("雾中山径", "In the mist")}</b>
            <button
              aria-expanded={!!n}
              className="rf-action"
              onClick={() => N(1 - n)}
            >
              {n ? t("返回", "Back") : t("全文", "Read")}
            </button>
          </div>
          <div className="rm-body">
            {t("山路在雾中忽隐忽现。", "The trail faded in and out.")}
          </div>
          <div
            aria-hidden={!n}
            style={{
              opacity: n,
              height: n ? "27cqw" : 0,
              overflow: "hidden",
              transition: "height " + ease + ",opacity " + ease,
            }}
            className="rm-body"
          >
            {t(
              "每隔十来步，树干上就有一道红漆。我们跟着它走到山顶。",
              "A red blaze marked every tenth tree. We followed the marks to the summit.",
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
