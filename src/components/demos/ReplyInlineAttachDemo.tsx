"use client";
import React, { useState } from "react";

export function ReplyInlineAttachDemo({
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
  const on = n === 1;
  const [text, setText] = useState(t("试试中等字重。", "Try medium weight."));
  const input = React.useRef<HTMLInputElement>(null);
  const [ime, setIme] = useState(false);
  const [posted, setPosted] = useState("");
  const trigger = React.useRef<HTMLButtonElement>(null);
  const selection = React.useRef([text.length, text.length]);
  React.useEffect(() => {
    const el = input.current;
    if (!on || !el || el.closest("[inert],.guide-preview")) return;
    el.focus({ preventScroll: true });
    el.setSelectionRange(selection.current[0], selection.current[1]);
  }, [on]);
  function close(save: boolean) {
    if (save && (!text.trim() || ime)) return;
    const el = input.current;
    if (el) selection.current = [el.selectionStart ?? 0, el.selectionEnd ?? 0];
    if (save) setPosted(text.trim());
    setN(0);
    trigger.current?.focus({ preventScroll: true });
  }
  return (
    <div
      data-craft="reply-inline-attach"
      data-sample=""
      data-dark={sceneId === "dark"}
      data-still={reducedMotion}
      data-state={n}
      style={{ "--ms": ms + "ms" } as React.CSSProperties}
    >
      <style>
        {
          '[data-craft="reply-inline-attach"] input:focus{background:var(--paper);box-shadow:var(--lift-shadow)}[data-craft="reply-inline-attach"] input{transition:background var(--move),box-shadow var(--move);min-height:9cqw;border-radius:2cqw}[data-craft="reply-inline-attach"] .cut{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
        }
      </style>
      <section className="surface">
        <div className="row">
          <strong>{t("标题再轻一点？", "A lighter heading?")}</strong>
          <button
            ref={trigger}
            className="link"
            type="button"
            aria-expanded={on}
            onClick={() => (on ? close(false) : setN(1))}
          >
            {on
              ? t("取消", "Cancel")
              : posted
                ? t("修改", "Edit")
                : t("回复", "Reply")}
          </button>
        </div>
        {posted && !on && (
          <p className="appear cut" role="status">
            {posted}
          </p>
        )}
        <div className="fold" data-show={on} inert={!on}>
          <div>
            <div className="stack">
              <input
                ref={input}
                aria-label={t("标题再轻一点？", "A lighter heading?")}
                autoComplete="off"
                maxLength={64}
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                }}
                onCompositionStart={() => setIme(true)}
                onCompositionEnd={() => setIme(false)}
                onKeyDown={(e) => {
                  if (ime || e.nativeEvent.isComposing || e.keyCode === 229)
                    return;
                  if (e.key === "Enter" || e.key === "Escape") {
                    e.preventDefault();
                    e.stopPropagation();
                    close(e.key === "Enter");
                  }
                }}
              />
              <button
                disabled={!text.trim() || ime}
                type="button"
                className="action"
                onClick={() => close(true)}
              >
                {t("确认回复", "Add reply")}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
