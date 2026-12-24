"use client";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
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
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.22,.62,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const [draft, S] = useState(
    t("门口的树又长高了。", "The tree by the door has grown."),
  );
  const input = useRef<HTMLTextAreaElement>(null),
    pos = useRef(4);
  useLayoutEffect(() => {
    if (n === 2 && !box.current?.closest("[inert]")) {
      const el = input.current!;
      el.focus({ preventScroll: true });
      el.setSelectionRange(pos.current, pos.current);
    }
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
        data-study="restore-caret"
        data-folio="quiet board wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b>{t("样稿", "Draft")}</b>
            <button
              className="rf-action"
              style={{
                background: "var(--bg-surface, var(--rm-panel))",
                color: "var(--ink-primary, var(--rm-ink))",
                border: "1px solid var(--line-strong, currentColor)",
              }}
              onClick={() => {
                if (n !== 1) pos.current = input.current?.selectionStart ?? 0;
                N(n === 1 ? 2 : 1);
              }}
            >
              {n === 1 ? t("重新打开", "Reopen") : t("收起草稿", "Close draft")}
            </button>
          </div>
          <textarea
            inert={n === 1}
            aria-label={t("样稿", "Draft")}
            style={{
              height: n === 1 ? "0cqw" : "24cqw",
              opacity: n === 1 ? 0 : 1,
              transition:
                "opacity calc(var(--dur)*.65),height var(--dur) var(--flow),padding var(--dur) var(--flow)",
              padding: n === 1 ? "0cqw 3cqw" : "3cqw",
              resize: "none",
              background: "var(--rm-panel)",
              width: "100%",
              border: 0,
              appearance: "none",
            }}
            ref={input}
            value={draft}
            onChange={(e) => {
              S(e.target.value);
              N(0);
            }}
          />
          {n === 2 && (
            <div className="rm-lit">
              {t("已恢复光标", "Caret restored")} · {pos.current}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
