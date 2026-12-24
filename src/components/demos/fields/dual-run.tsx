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
  const rows = cn ? ["模型甲", "模型乙"] : ["Atlas", "Delta"];
  const [retry, Y] = useState(false);
  useEffect(() => {
    if (n !== 1 && n !== 4) return;
    const a = setTimeout(() => {
      if (n === 1) N(2);
    }, 580);
    const b = setTimeout(() => N(5), 870);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [n]);
  useEffect(() => {
    if (n !== 2) return;
    const id = setTimeout(() => N(3), 770);
    return () => clearTimeout(id);
  }, [n]);
  const run = [1, 2, 4].includes(n);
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
        data-study="dual-run"
        data-folio="meter board wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>{t("双栏模拟", "Two streams")}</b>
            <button
              disabled={run}
              className="rf-action"
              onClick={() => {
                if (n === 3) {
                  Y(true);
                  N(4);
                } else {
                  Y(false);
                  N(n === 5 ? 0 : 1);
                }
              }}
            >
              {run
                ? "…"
                : n === 3
                  ? t("重试乙", "Retry Delta")
                  : n === 5
                    ? t("重置", "Reset")
                    : t("开始", "Start")}
            </button>
          </div>
          <div className="rm-row">
            {rows.map((s, i) => {
              const complete = i ? n === 5 : n >= 2,
                failed = i === 1 && n === 3;
              return (
                <div
                  key={s}
                  style={{
                    width: "48%",
                    height: "30cqw",
                    background: "var(--soft)",
                    padding: "3cqw",
                  }}
                >
                  <b>{s}</b>
                  <div
                    style={{
                      height: "2cqw",
                      background: "var(--soft)",
                      marginBlock: "4cqw",
                    }}
                  >
                    <div
                      style={{
                        background: failed ? ink : accent,
                        width: complete
                          ? "100%"
                          : !n
                            ? "0"
                            : failed
                              ? "0"
                              : retry
                                ? "60%"
                                : "35%",
                        height: "100%",
                        transition: "width " + ease,
                      }}
                    />
                  </div>
                  <span>
                    {complete
                      ? t("已完成", "Complete")
                      : failed
                        ? t("失败", "Failed")
                        : run
                          ? t("生成中", "Working")
                          : "—"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
