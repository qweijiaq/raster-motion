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
  const [msg, M] = useState("");
  const text = [
    "Lin, A. (2025). Coast. Tide Press.",
    "Lin, Ada. Coast. Tide Press, 2025.",
  ][n];
  async function copy() {
    try {
      if (!box.current?.closest("[inert]"))
        await navigator.clipboard.writeText(text);
      M(t("已复制", "Copied"));
    } catch {
      M(t("请手动选择文本", "Select text manually"));
    }
  }
  useEffect(() => {
    if (msg) {
      const id = setTimeout(() => M(""), 1700);
      return () => clearTimeout(id);
    }
  }, [msg]);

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
        data-study="reference-copy"
        data-folio="leaf type wax exhibit"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-print" aria-hidden>
            <PrintPlate index={0} mono={alt} />
          </div>
          <div className="rf-bar">
            {["APA", "MLA"].map((s, i) => (
              <button
                key={i}
                aria-pressed={i === n}
                className={n === i ? "rf-action" : ""}
                onClick={() => {
                  M("");
                  N(i);
                }}
              >
                {s}
              </button>
            ))}
          </div>
          <div
            className="rm-body rm-reveal"
            key={n}
            style={{ height: "22cqw", fontSize: "4.5cqw", userSelect: "text" }}
          >
            {text}
          </div>
          <button className="rf-action" onClick={copy}>
            {msg || t("复制示例引用", "Copy sample")}
          </button>
        </div>
      </div>
    </div>
  );
}
