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
    "--flow": "cubic-bezier(.22,.62,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const [mode, M] = useState(0);
  useEffect(() => {
    if (!mode) return;
    const a = setTimeout(() => N(1), 300),
      b = setTimeout(() => {
        M(0);
        N(mode === 3 ? 3 : 2);
      }, [0, 100, 1300, 780][mode]);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [mode]);
  function run(i: number) {
    M(i);
    N(0);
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
        data-study="draft-delay"
        data-folio="quiet board sky wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>{t("写作样例", "Sample draft")}</b>
            <span key={n} role="status" className="rm-reveal">
              {
                [
                  t("待确认", "Pending"),
                  t("保存中…", "Saving…"),
                  t("已保存", "Saved"),
                  t("未保存", "Failed"),
                ][n]
              }
            </span>
          </div>
          <div className="rm-body" style={{ height: "23cqw" }}>
            {t(
              "冬至的下午，太阳从很低的地方照进来。",
              "On the solstice the sun came in low.",
            )}
          </div>
          <div className="rm-row">
            {(cn ? ["快速", "慢速", "失败"] : ["Fast", "Slow", "Fail"]).map(
              (s, i) => (
                <button disabled={!!mode} key={i} onClick={() => run(i + 1)}>
                  {s}
                </button>
              ),
            )}
            {n === 3 && (
              <button
                className="rf-action"
                onClick={() => {
                  run(1);
                  focus();
                }}
              >
                {t("重试", "Retry")}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
