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
        data-study="graph-islands"
        data-folio="night graph"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rm-row" style={{ height: "29cqw" }}>
            {[t("城市", "City"), t("气候", "Climate")].map((s, i) => (
              <React.Fragment key={s}>
                {!!i && (
                  <svg width="36%" viewBox="0 0 100 30">
                    <path
                      d="M0 15H100"
                      stroke={n === 2 ? accent : ink}
                      strokeWidth="2"
                      strokeDasharray={n === 2 ? "100" : "5 5"}
                      opacity={n === 2 ? 1 : 0.4}
                    />
                  </svg>
                )}
                <span
                  style={{
                    background: ink,
                    color: bg,
                    borderRadius: "50%",
                    width: "23cqw",
                    height: "23cqw",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  {s}
                </span>
              </React.Fragment>
            ))}
          </div>
          <div key={n} className="rm-reveal" role="status">
            {
              (cn
                ? ["没有共同来源", "样例载入失败，请重试", "发现 1 篇共同来源"]
                : [
                    "No shared source",
                    "Sample failed. Retry.",
                    "One shared source",
                  ])[n]
            }
          </div>
          <div className="rm-row" style={{ marginTop: "4cqw" }}>
            {(cn ? ["无路径", "失败", "重试"] : ["None", "Fail", "Retry"]).map(
              (s, i) => (
                <button className="rf-action" key={s} onClick={() => N(i)}>
                  {s}
                </button>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
