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
    "--flow": "cubic-bezier(.35,.04,.18,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const [draft, S] = useState(t("我也喜欢那座桥。", "I like that bridge too."));
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (n === 1 && !box.current?.closest("[inert]"))
      input.current?.focus({ preventScroll: true });
  }, [n]);
  function close() {
    N(0);
    focus();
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
        data-study="reply-inline"
        data-folio="leaf "
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          className="rf-page"
          style={{
            background: "var(--rm-panel)",
            borderRadius: "2cqw",
            padding: "5cqw",
          }}
        >
          <div className="rm-row">
            <b>Lou</b>
            <button
              className="rf-action"
              aria-expanded={n === 1}
              onClick={() => N(n === 1 ? 0 : 1)}
            >
              {t("回复", "Reply")}
            </button>
          </div>
          <div>
            {t("喜欢第二张照片里的桥。", "Love the bridge in photo two.")}
          </div>
          {n === 1 && (
            <div
              className="rm-reveal"
              style={{ marginTop: "3cqw", paddingLeft: "4cqw" }}
            >
              <input
                ref={input}
                style={{
                  background: "var(--soft)",
                  width: "100%",
                  padding: "2cqw",
                }}
                aria-label={t("回复内容", "Reply text")}
                value={draft}
                onChange={(e) => S(e.target.value)}
                onKeyDown={(e) => {
                  if (e.nativeEvent.isComposing) return;
                  if (e.key === "Escape") {
                    close();
                    e.stopPropagation();
                  }
                  if (e.key === "Enter" && draft.trim()) {
                    N(2);
                    focus();
                  }
                }}
              />
              <div className="rm-row">
                <button onClick={close}>{t("取消", "Cancel")}</button>
                <button
                  disabled={!draft.trim()}
                  className="rf-action"
                  onClick={() => {
                    N(2);
                    focus();
                  }}
                >
                  {t("本地预览", "Preview reply")}
                </button>
              </div>
            </div>
          )}
          {n === 2 && (
            <div
              className="rm-reveal"
              style={{
                padding: "3cqw",
                overflowWrap: "anywhere",
                maxHeight: "20cqw",
                overflow: "auto",
              }}
            >
              <b>{t("我", "Me")}　</b>
              {draft}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
