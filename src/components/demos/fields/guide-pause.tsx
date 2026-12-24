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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 340) / speedScale;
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
    "--flow": "cubic-bezier(.35,.04,.18,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const [show, S] = useState(true);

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
        data-study="guide-pause"
        data-folio="board leaf wax exhibit"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-print" aria-hidden>
            <PrintPlate index={8} mono={alt} />
          </div>
          {show ? (
            <div
              style={{
                background: "var(--rm-panel)",
                padding: "5cqw",
                borderRadius: "2cqw",
              }}
            >
              <div className="rf-bar">
                <b>0{n + 1} / 03</b>
                <button
                  onClick={() => {
                    S(false);
                    focus();
                  }}
                >
                  {t("收起", "Pause")}
                </button>
              </div>
              <div
                key={n}
                className="rm-h rm-reveal"
                style={{ height: "15cqw" }}
              >
                {
                  (cn
                    ? ["选择一本书", "划出一句话", "写下想法"]
                    : ["Pick a book", "Select a line", "Write a note"])[n]
                }
              </div>
              <div className="rm-row">
                <div
                  style={{
                    width: "53%",
                    background: "var(--soft)",
                    height: "1cqw",
                  }}
                >
                  <div
                    style={{
                      width: ((n + 1) / 3) * 100 + "%",
                      background: accent,
                      height: "100%",
                      transition: "width " + ease,
                    }}
                  />
                </div>
                <button className="rf-action" onClick={() => N((n + 1) % 3)}>
                  {n === 2 ? t("重播", "Replay") : t("下一步", "Next")}
                </button>
              </div>
            </div>
          ) : (
            <button
              className="rf-action"
              onClick={() => {
                S(true);
                focus(1);
              }}
            >
              {t("继续引导", "Resume")}　0{n + 1} / 03 →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
