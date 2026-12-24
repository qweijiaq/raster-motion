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
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.22,.62,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const url = () => location.origin + "/motion/anchor-copy#chapter";
  async function copy() {
    if (box.current?.closest("[inert]")) {
      N(1);
      return;
    }
    try {
      await navigator.clipboard.writeText(url());
      N(1);
    } catch {
      N(2);
    }
  }
  useEffect(() => {
    if (n === 1) {
      let id = setTimeout(() => N(0), 1800);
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
        data-study="anchor-copy"
        data-folio="leaf type wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar" id="chapter">
            <b className="rm-h">{t("第二章　归途", "02　Return")}</b>
            <button
              aria-label={t("复制小节链接", "Copy section link")}
              className="rf-square"
              onClick={copy}
            >
              <span key={n} className="rm-reveal">
                {n === 1 ? "✓" : "#"}
              </span>
            </button>
          </div>
          <div role="status" style={{ height: "12cqw" }}>
            {n === 2 ? (
              <input
                aria-label={t("手动复制", "Select link")}
                readOnly
                value={url()}
                onFocus={(e) => e.target.select()}
                style={{ width: "100%", background: "var(--soft)" }}
              />
            ) : n ? (
              t("已复制链接", "Link copied")
            ) : (
              t("点击井号复制本节链接。", "Click # to copy this link.")
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
