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
  const rows = cn
    ? ["出发", "途经", "抵达"]
    : ["Depart", "Pass through", "Arrive"];
  const [done, D] = useState(0);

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
        data-study="serial-read"
        data-folio="leaf type"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div
            aria-hidden
            style={{
              height: "13cqw",
              marginBottom: "3cqw",
              background: "var(--land) center 54%/cover",
              filter: "grayscale(.66)",
            }}
          />
          {n ? (
            <div className="rm-reveal">
              <div className="rm-h">{rows[n - 1]}</div>
              <div className="rm-body" style={{ marginBlock: "5cqw" }}>
                {
                  (cn
                    ? [
                        "我们在天亮时上车。",
                        "桥下的河正在涨水。",
                        "小城的灯已经亮了。",
                      ]
                    : [
                        "We boarded at dawn.",
                        "The river was rising.",
                        "Town lights were on.",
                      ])[n - 1]
                }
              </div>
              <button
                className="rf-action"
                onClick={() => {
                  D(done | (1 << (n - 1)));
                  focus(n % 3);
                  N(0);
                }}
              >
                {t("读完并返回", "Finish & return")}
              </button>
            </div>
          ) : (
            rows.map((s, i) => (
              <button
                className="rm-row"
                key={s}
                style={{ height: "15cqw", width: "100%", fontSize: "5cqw" }}
                onClick={() => {
                  N(i + 1);
                  focus();
                }}
              >
                <span>
                  0{i + 1}　{s}
                </span>
                <span className={done & (1 << i) ? "rm-lit" : ""}>
                  {done & (1 << i) ? "✓" : "→"}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
