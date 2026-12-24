"use client";
import React, { useState, useRef, useEffect, useId } from "react";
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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 180) / speedScale;
  const bg = "var(--rm-paper)",
    ink = "var(--rm-ink)",
    accent = alt ? ink : "var(--rm-accent)";
  const t = (zh: string, en: string) => (cn ? zh : en);
  const [n, N] = useState(0);
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const focus = (node: HTMLElement | null | undefined) => {
    if (!box.current?.closest("[inert]")) node?.focus({ preventScroll: true });
  };
  const flow = "var(--dur) var(--flow)";
  const row: React.CSSProperties = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "3cqw",
  };
  const action: React.CSSProperties = {
    background: ink,
    color: bg,
    padding: "2.5cqw 5cqw",
    borderRadius: ".8cqw",
    fontWeight: 550,
  };
  const panel: React.CSSProperties = {
    background: "var(--rm-panel)",
    borderRadius: ".8cqw",
    padding: "4cqw",
  };
  const dim = "var(--ink-secondary, currentColor)";
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.32,.72,0,1)",
    "--gap": "2cqw",
  } as React.CSSProperties;

  const timer = useRef<number | undefined>(undefined);
  const hide = () => {
    clearTimeout(timer.current);
    N(0);
  };
  useEffect(() => () => clearTimeout(timer.current), []);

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
        data-study="help-tip"
        data-folio="dials sky"
        data-mono={alt}
        data-state={n}
        style={css}
      >
        {/* standalone field skin */}
        <div style={{ width: "79%", fontSize: "3.8cqw" }}>
          <div
            style={{
              ...row,
              width: "fit-content",
              margin: "auto",
              position: "relative",
            }}
          >
            <b>{t("出血范围", "Bleed")}</b>
            <button
              aria-label={t("查看说明", "Help")}
              aria-describedby={id}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse")
                  timer.current = window.setTimeout(() => N(1), 140);
              }}
              onPointerLeave={hide}
              onBlur={hide}
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) N(1);
              }}
              onClick={() => {
                clearTimeout(timer.current);
                N(1 - n);
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape" && n) {
                  e.stopPropagation();
                  hide();
                }
              }}
              style={{
                ...panel,
                borderRadius: "50%",
                padding: 0,
                width: "8cqw",
                height: "8cqw",
                textAlign: "center",
              }}
            >
              ?
            </button>
            <span
              role="tooltip"
              id={id}
              style={{
                ...action,
                position: "absolute",
                left: "50%",
                bottom: "calc(100% + 3cqw)",
                whiteSpace: "nowrap",
                pointerEvents: "none",
                boxShadow: "0 2cqw 4.5cqw -1cqw #00000033",
                transformOrigin: "50% 100%",
                transform:
                  "translate(-50%," +
                  (n ? 0 : 1.4) +
                  "cqw) scale(" +
                  (n ? 1 : 0.92) +
                  ")",
                opacity: n,
                transition: n
                  ? "transform var(--dur) cubic-bezier(.22,1,.36,1), opacity " +
                    ms * 0.75 +
                    "ms ease-out"
                  : "transform " +
                    ms * 0.68 +
                    "ms cubic-bezier(.32,.72,0,1), opacity " +
                    ms * 0.55 +
                    "ms ease-out",
              }}
            >
              {t("裁切线外各保留 3 毫米", "Add 3 mm on each edge")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
