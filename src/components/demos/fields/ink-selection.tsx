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
  const text = t(
    "一座城市最好的地图，是你走过的那些小路。",
    "The best map of a city is the collection of paths you walk.",
  );
  const quote = useRef<HTMLDivElement>(null);
  const [span, S] = useState([0, cn ? 10 : 22]);
  function capture() {
    const sel = window.getSelection();
    if (
      !sel?.rangeCount ||
      sel.isCollapsed ||
      !quote.current?.contains(sel.anchorNode) ||
      !quote.current?.contains(sel.focusNode)
    )
      return;
    const r = sel.getRangeAt(0),
      before = r.cloneRange();
    before.selectNodeContents(quote.current);
    before.setEnd(r.startContainer, r.startOffset);
    const from = before.toString().length;
    S([from, from + r.toString().length]);
    sel.removeAllRanges();
    N(1);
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
        data-study="ink-selection"
        data-folio="leaf type"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "80%" }}>
          <div className="rm-row rm-k">
            {t("旅途札记", "Travel journal")}
            <span>32</span>
          </div>
          <div
            ref={quote}
            className="rm-body"
            onPointerUp={capture}
            onKeyUp={capture}
            style={{
              fontSize: "5.6cqw",
              marginBlock: "4cqw",
              userSelect: "text",
            }}
          >
            {text.slice(0, span[0])}
            <span
              style={{
                background:
                  n === 1
                    ? "var(--soft)"
                    : n === 2
                      ? "color-mix(in srgb,var(--ac) 19%,transparent)"
                      : "transparent",
                transition: "background var(--dur)",
              }}
            >
              {text.slice(...span)}
            </span>
            {text.slice(span[1])}
          </div>
          <div className="rm-row">
            <button
              onClick={() => {
                N(n ? 0 : 1);
                if (n === 1) focus();
              }}
            >
              {n === 2
                ? t("移除高亮", "Remove")
                : n
                  ? t("取消", "Cancel")
                  : t("选中摘录", "Select excerpt")}
            </button>
            {n === 1 ? (
              <button
                className="rm-act rm-reveal"
                onClick={() => {
                  N(2);
                  focus();
                }}
              >
                {t("保存高亮", "Highlight")}
              </button>
            ) : n === 2 ? (
              <span className="rm-reveal">{t("已标注", "Marked")}</span>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
