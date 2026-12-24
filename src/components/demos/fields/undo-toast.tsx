"use client";
import { PrintPlate } from "../PrintPlate";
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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 300) / speedScale;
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

  const trigger = useRef<HTMLButtonElement>(null),
    undo = useRef<HTMLButtonElement>(null);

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
        data-study="undo-toast"
        data-folio="board board exhibit"
        data-mono={alt}
        data-state={n}
        style={css}
      >
        {/* standalone field skin */}
        <div style={{ width: "79%", fontSize: "3.8cqw" }}>
          <div className="rf-print" aria-hidden>
            <PrintPlate index={1} mono={alt} />
          </div>
          <div style={{ ...row, marginBottom: "9cqw" }}>
            <b className="rm-reveal" key={n}>
              {n ? t("已归档", "Archived") : t("设计手记", "Design notes")}
            </b>
            <button
              ref={trigger}
              style={action}
              disabled={!!n}
              onClick={() => {
                N(1);
                requestAnimationFrame(() => focus(undo.current));
              }}
            >
              {t("归档", "Archive")}
            </button>
          </div>
          <div
            style={{
              ...action,
              ...row,
              position: "absolute",
              bottom: "5cqw",
              left: "6cqw",
              right: "6cqw",
              boxShadow: "0 2.5cqw 5cqw -1cqw #00000030",
              opacity: n,
              transform: n ? "none" : "translateY(4.5cqw) scale(.96)",
              transition: n
                ? "transform var(--dur) cubic-bezier(.22,1,.36,1), opacity " +
                  ms * 0.72 +
                  "ms ease-out"
                : "transform " +
                  ms * 0.7 +
                  "ms cubic-bezier(.32,.72,0,1), opacity " +
                  ms * 0.55 +
                  "ms ease-out",
            }}
            inert={!n}
          >
            <span role="status">
              {n ? t("已移入归档", "Moved to archive") : ""}
            </span>
            <button
              ref={undo}
              onClick={() => {
                N(0);
                requestAnimationFrame(() => focus(trigger.current));
              }}
            >
              {t("撤销", "Undo")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
