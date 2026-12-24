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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 320) / speedScale;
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
  const rows = cn ? ["封面", "地图", "插画"] : ["Cover", "Map", "Art"];

  const [run, R] = useState(false),
    [retry, Y] = useState(false);
  const fail = !retry;
  const complete = n === rows.length;
  useEffect(() => {
    if (!run) return;
    const id = setTimeout(() => {
      if (n + 1 >= rows.length) R(false);
      N(n + 1);
    }, 570);
    return () => clearTimeout(id);
  }, [run, n]);
  function start() {
    if (complete) {
      if (fail) Y(true);
      else {
        Y(false);
        N(0);
      }
    } else R(!run);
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
        data-study="image-batch"
        data-folio="leaf files"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>
              {t("替换配图", "Images")}　{n - (fail && n >= 2 ? 1 : 0)} /{" "}
              {rows.length}
            </b>
            <button disabled={run} className="rf-action" onClick={start}>
              {complete
                ? fail
                  ? t("重试失败项", "Retry failed")
                  : t("重置", "Reset")
                : run
                  ? t("暂停", "Pause")
                  : n
                    ? t("继续", "Resume")
                    : t("开始", "Start")}
            </button>
          </div>
          {rows.map((s, i) => {
            const done = i < n,
              error = done && i === 1 && fail;
            return (
              <div
                key={s}
                className="rm-row"
                style={{
                  height: "13cqw",
                  background: done && !error ? "var(--soft)" : "transparent",
                  transition: "background " + ease,
                  paddingInline: "2cqw",
                }}
              >
                <b>{s}</b>

                <span key={String(done) + error} className="rm-reveal">
                  {error
                    ? t("失败", "Failed")
                    : done
                      ? "✓"
                      : n === i && run
                        ? t("处理中", "Working")
                        : n === i && n
                          ? t("待继续", "Resume here")
                          : "—"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
