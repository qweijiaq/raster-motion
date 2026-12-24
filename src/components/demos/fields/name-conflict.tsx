"use client";
import { PrintPlate } from "../PrintPlate";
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
  function printArt(i: number) {
    return <PrintPlate index={i + 2} mono={alt} />;
  }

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
        data-study="name-conflict"
        data-folio="leaf stock desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page rm-row">
          <div
            style={{
              height: "40cqw",
              width: "30cqw",
              boxShadow: "0 2cqw 4cqw #0002",
            }}
          >
            {printArt(2)}
          </div>
          <div style={{ width: "52%" }}>
            <b style={{ fontSize: "4.25cqw" }}>
              {n === 2 ? "Coast (2).pdf" : "Coast.pdf"}
            </b>
            <div
              role="status"
              style={{
                marginBlock: "2.2cqw",
                lineHeight: 1.45,
                fontSize: "3.5cqw",
              }}
            >
              <span key={n} className="rm-reveal">
                {
                  [
                    t("回收站", "Trash"),
                    t("已有同名文件", "Name already in use"),
                    t("已还原，原文件保留", "Restored as a copy"),
                  ][n]
                }
              </span>
            </div>
            <div style={{ display: "flex", gap: "3cqw", flexWrap: "wrap" }}>
              <button className="rf-action" onClick={() => N((n + 1) % 3)}>
                {
                  [
                    t("还原", "Restore"),
                    t("保留两份", "Keep both"),
                    t("重试演示", "Reset"),
                  ][n]
                }
              </button>
              {n === 1 && (
                <button
                  onClick={(e) => {
                    (
                      e.currentTarget.previousElementSibling as HTMLElement
                    )?.focus();
                    N(0);
                  }}
                >
                  {t("取消", "Cancel")}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
