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
  const [draft, D] = useState("");
  const field = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (n && !box.current?.closest("[inert]"))
      field.current?.focus({ preventScroll: true });
  }, [n]);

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
        data-study="continue-thread"
        data-folio="board wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page" style={{ height: "50cqw" }}>
          <div className="rf-bar">
            <b>{t("上次回答", "Last answer")}</b>
            <span>14:20</span>
          </div>
          <div className="rm-body">
            {t(
              "近处的树比远山移动得快。",
              "Nearby trees move faster than distant hills.",
            )}
          </div>
          <button className="rf-action" onClick={() => N(1 - n)}>
            {n ? t("收起", "Close") : t("接着追问", "Follow up")}
          </button>
          {n === 1 && (
            <input
              className="rm-reveal"
              aria-label={t("追问", "Follow-up")}
              value={draft}
              onChange={(e) => D(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Escape" && !e.nativeEvent.isComposing) {
                  N(0);
                  focus();
                  e.stopPropagation();
                }
              }}
              placeholder={t("写下追问…", "Draft a question…")}
              style={{
                padding: "2cqw",
                background: "var(--soft)",
                width: "100%",
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
