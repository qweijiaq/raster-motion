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
  const [text, T] = useState(
    t("留白让这张海报更安静。", "The space makes the poster feel quiet."),
  );
  useEffect(() => {
    if (n === 1 || n === 2) {
      const id = setTimeout(() => N(n === 1 ? 3 : 4), 660);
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
        data-study="post-in-place"
        data-folio="board wax exhibit"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-print" aria-hidden>
            <PrintPlate index={11} mono={alt} />
          </div>
          <div className="rf-bar">
            <b>{t("回复练习", "Reply demo")}</b>
            <span>{n === 4 ? "01" : "00"}</span>
          </div>
          {n !== 4 ? (
            <>
              <textarea
                value={text}
                aria-label={t("回复", "Reply")}
                disabled={n === 1 || n === 2}
                onChange={(e) => T(e.target.value)}
                style={{
                  resize: "none",
                  appearance: "none",
                  border: 0,
                  background: "var(--soft)",
                  padding: "3cqw",
                  width: "100%",
                  height: "18cqw",
                }}
              />
              <div className="rm-row">
                <button
                  className="rf-action"
                  disabled={!text.trim() || n === 1 || n === 2}
                  onClick={() => N(2)}
                >
                  {t("模拟提交", "Submit locally")}
                </button>
                <button disabled={n === 1 || n === 2} onClick={() => N(1)}>
                  {t("模拟失败", "Fail")}
                </button>
              </div>
              <div role="status">
                {n === 3
                  ? t("未提交，内容已保留", "Failed. Text retained.")
                  : n
                    ? t("处理中", "Pending")
                    : ""}
              </div>
            </>
          ) : (
            <div className="rm-reveal">
              <b>{t("我的回复", "My reply")}</b>
              <div
                style={{
                  maxHeight: "22cqw",
                  overflow: "auto",
                  overflowWrap: "anywhere",
                }}
              >
                {text}
              </div>
              <button className="rf-action" onClick={() => N(0)}>
                {t("重新编辑", "Edit again")}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
