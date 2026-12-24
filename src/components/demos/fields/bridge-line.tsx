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
  const curve = "var(--dur) var(--flow)";
  const row: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  };
  const control: React.CSSProperties = {
    fontWeight: 550,
    minHeight: "8cqw",
    color: accent,
  };
  const toggle = () => N(n === 2 ? 0 : n + 1);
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
        data-study="bridge-line"
        data-folio="leaf sky type wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "84%", position: "relative" }}>
          <div style={{ ...row, marginBottom: "4cqw" }}>
            <b style={{ fontSize: "7cqw" }}>{t("窗前", "By the window")}</b>
            <div style={{ ...row, gap: "4cqw" }}>
              <button style={control} onClick={toggle}>
                {n === 0
                  ? t("＋ 过渡句", "+ Bridge")
                  : n === 1
                    ? t("采用", "Accept")
                    : t("撤销", "Undo")}
              </button>
              <button
                disabled={n !== 1}
                style={{
                  visibility: n === 1 ? "visible" : "hidden",
                  position: n === 1 ? "static" : "absolute",
                  minHeight: "8cqw",
                }}
                onClick={() => {
                  N(0);
                  if (!box.current?.closest("[inert]"))
                    box.current
                      ?.querySelector("button")
                      ?.focus({ preventScroll: true });
                }}
              >
                {t("取消", "Cancel")}
              </button>
            </div>
          </div>
          <div
            style={{
              fontSize: cn ? "4.6cqw" : "3.9cqw",
              lineHeight: 1.65,
              minHeight: "38cqw",
            }}
          >
            {t("父亲把椅子搬到了窗边。", "He moved his chair to the window.")}
            <div
              aria-live="polite"
              aria-hidden={!n}
              style={{
                display: "grid",
                gridTemplateRows: n ? "1fr" : "0fr",
                transition: "grid-template-rows " + curve,
              }}
            >
              <div style={{ overflow: "hidden" }}>
                <div
                  style={{
                    paddingTop: "3cqw",
                    transform: n ? "none" : "translateY(-3cqw)",
                    color: n === 1 ? accent : ink,
                    opacity: n ? 1 : 0,
                    transition:
                      "transform " +
                      curve +
                      ", opacity " +
                      curve +
                      ", color " +
                      curve,
                  }}
                >
                  {t(
                    "远处传来一声汽笛。",
                    "A whistle sounded in the distance.",
                  )}
                </div>
              </div>
            </div>
            <div style={{ marginTop: "3cqw" }}>
              {t(
                "他又想起了在码头工作的那些年。",
                "He thought of his years on the docks.",
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
