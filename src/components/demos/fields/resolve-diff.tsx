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
        data-study="resolve-diff"
        data-folio="board"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            {(cn ? ["本地", "快照"] : ["Local", "Snapshot"]).map((s, i) => (
              <button
                aria-pressed={n === i}
                key={s}
                onClick={() => N(i)}
                style={{
                  height: "10cqw",
                  width: "48%",
                  textAlign: "center",
                  background: n === i ? ink : "var(--soft)",
                  color: n === i ? bg : ink,
                  transition: "background " + ease,
                }}
              >
                {s}
              </button>
            ))}
          </div>
          {[
            t("章节", "Chapter"),
            t("笔记数", "Notes"),
            t("修改时间", "Edited"),
          ].map((s, i) => (
            <div key={s} className="rm-row" style={{ height: "10cqw" }}>
              <span>{s}</span>
              <b key={i ? n : 0} className={i ? "rm-lit rm-on" : ""}>
                {
                  [
                    ["03", "12", "11:14"],
                    ["03", "15", "13:46"],
                  ][n][i]
                }
              </b>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
