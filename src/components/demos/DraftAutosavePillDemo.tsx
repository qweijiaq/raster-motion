"use client";
import React, { useState } from "react";

export function DraftAutosavePillDemo({
  lang = "zh",
  sceneId = "light",
  duration = 370,
  speed = 100,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "zh" | "en";
  sceneId?: string;
  duration?: number;
  speed?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const t = (zh: string, en: string) => (lang === "zh" ? zh : en);
  const ms = reducedMotion
    ? 0
    : Math.round(
        (duration * 100) / Math.max(1, speed) / Math.max(0.1, speedScale),
      );
  const [n, setN] = useState(0);

  const [text, setText] = useState(t("周五的雨", "Friday rain"));
  const input = React.useRef<HTMLInputElement>(null);
  const [ime, setIme] = useState(false);
  const [saved, setSaved] = useState(text);
  React.useEffect(() => {
    if (!n || ime) return;
    const id = setTimeout(() => {
      setSaved(text);
      setN(0);
    }, 850);
    return () => clearTimeout(id);
  }, [n, text, ime]);
  return (
    <div
      data-craft="draft-autosave-pill"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="draft-autosave-pill"] input:focus{background:var(--paper);box-shadow:var(--lift-shadow)}[data-craft="draft-autosave-pill"] input{transition:background var(--move),box-shadow var(--move);min-height:9cqw;border-radius:2cqw}[data-craft="draft-autosave-pill"] .cut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
        }
      </style>
      <section className="surface">
        <div className="row">
          <strong>{t("文稿标题", "Draft title")}</strong>
          <small key={n} className="appear" role="status">
            {n ? t("编辑中", "Editing") : t("已保存", "Saved")}
          </small>
        </div>
        <input
          ref={input}
          aria-label={t("文稿标题", "Draft title")}
          autoComplete="off"
          maxLength={64}
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            setN(1);
          }}
          onCompositionStart={() => setIme(true)}
          onCompositionEnd={() => setIme(false)}
        />
        <div className="row">
          <small className="cut">{saved || t("未命名", "Untitled")}</small>
          <button
            type="button"
            className="link"
            onClick={() => {
              setText(
                text === t("周五的雨", "Friday rain")
                  ? t("周六的晴天", "Saturday sun")
                  : t("周五的雨", "Friday rain"),
              );
              setN(1);
            }}
          >
            {t("换个标题", "Rename")}
          </button>
        </div>
      </section>
    </div>
  );
}
