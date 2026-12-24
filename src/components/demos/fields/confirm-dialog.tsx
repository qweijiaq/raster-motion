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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 240) / speedScale;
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
  const dim = "var(--ink-secondary, currentColor)";
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.32,.72,0,1)",
    "--gap": "2cqw",
  } as React.CSSProperties;

  const [open, show] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null),
    dialog = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  React.useLayoutEffect(() => {
    if (open) focus(dialog.current?.querySelector("button"));
    else if (wasOpen.current) focus(trigger.current);
    wasOpen.current = open;
  }, [open]);
  function close() {
    show(false);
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
        data-study="confirm-dialog"
        data-folio="archive"
        data-mono={alt}
        data-state={n}
        style={css}
      >
        {/* standalone field skin */}
        <div style={{ width: "79%", fontSize: "3.8cqw" }}>
          <div inert={open} style={{ ...row, height: "17cqw" }}>
            <div
              className="archive-name"
              style={{ overflow: "hidden", flex: 1 }}
              aria-live="polite"
            >
              <div
                style={{
                  translate: n ? "0 -100%" : "none",
                  height: "14cqw",
                  transition:
                    "translate " + flow + (n ? " " + ms * 0.48 + "ms" : ""),
                }}
              >
                <div
                  aria-hidden={!!n}
                  style={{
                    height: "100%",
                    display: "grid",
                    alignContent: "center",
                    opacity: n ? 0 : 1,
                    transition: "opacity " + flow,
                  }}
                >
                  <strong style={{ fontSize: "4.8cqw", fontWeight: 580 }}>
                    {t("春季样刊", "Spring issue")}
                  </strong>
                  <small style={{ color: dim }}>
                    {t("编辑中　·　24 页", "Draft　·　24 pages")}
                  </small>
                </div>
                <div
                  aria-hidden={!n}
                  style={{
                    height: "100%",
                    display: "grid",
                    alignContent: "center",
                  }}
                >
                  <strong style={{ fontSize: "4.8cqw", fontWeight: 580 }}>
                    {t("已归档", "Archived")}
                  </strong>
                  <small style={{ color: dim }}>
                    {t("春季样刊　·　24 页", "Spring issue　·　24 pages")}
                  </small>
                </div>
              </div>
            </div>
            <button
              style={action}
              ref={trigger}
              aria-haspopup={n ? undefined : "dialog"}
              aria-expanded={n ? undefined : open}
              onClick={() => (n ? N(0) : show(true))}
            >
              {n ? t("恢复", "Restore") : t("归档", "Archive")}
            </button>
          </div>
          <div
            inert={!open}
            aria-hidden={!open}
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
            style={{
              position: "absolute",
              inset: 0,
              display: "grid",
              placeItems: "center",
              background: "#0006",
              backdropFilter: open ? "blur(2.5px)" : "blur(0px)",
              opacity: open ? 1 : 0,
              transition:
                "opacity " +
                ms * (open ? 0.78 : 0.62) +
                "ms ease-out, backdrop-filter " +
                ms * (open ? 0.78 : 0.62) +
                "ms ease-out",
              pointerEvents: open ? "auto" : "none",
            }}
          >
            <div
              role="dialog"
              aria-modal="true"
              ref={dialog}
              aria-labelledby={id}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing) return;
                if (e.key === "Escape") {
                  e.stopPropagation();
                  e.preventDefault();
                  close();
                }
                if (e.key === "Tab") {
                  e.preventDefault();
                  const a = Array.from(
                    e.currentTarget.querySelectorAll<HTMLElement>(
                      'button, [tabindex="0"]',
                    ),
                  );
                  focus(
                    a[
                      (a.indexOf(document.activeElement as HTMLButtonElement) +
                        (e.shiftKey ? -1 : 1) +
                        a.length) %
                        a.length
                    ],
                  );
                }
              }}
              style={{
                background: bg,
                width: "75cqw",
                maxHeight: "66cqw",
                display: "flex",
                flexDirection: "column",
                minHeight: 0,
                padding: "6cqw",
                borderRadius: "1.2cqw",
                boxShadow: "0 4cqw 8cqw -1.5cqw #00000038",
                transform: open ? "none" : "translateY(2.6cqw) scale(.96)",
                transformOrigin: "50% 65%",
                transition: open
                  ? "transform var(--dur) cubic-bezier(.22,1,.36,1)"
                  : "transform " + ms * 0.65 + "ms cubic-bezier(.32,.72,0,1)",
              }}
            >
              <b id={id} style={{ fontSize: "5cqw" }}>
                {t("归档春季样刊？", "Archive spring issue?")}
              </b>
              <p
                tabIndex={sceneId === "stress" ? 0 : undefined}
                style={{
                  overflowY: "auto",
                  overscrollBehavior: "contain",
                  overflowWrap: "anywhere",
                  margin: "3cqw 0 6cqw",
                  color: dim,
                }}
              >
                {sceneId === "stress"
                  ? Array.from({ length: 24 }, (_, i) => (
                      <span
                        key={i}
                        style={{ display: "block", marginBottom: "1.5cqw" }}
                      >
                        {String(i + 1).padStart(2, "0")}　
                        {t(
                          "第 " +
                            (i + 1) +
                            " 期的校样、图版和编校记录将一并移到归档。",
                          "Issue " +
                            (i + 1) +
                            " – proofs, artwork and editorial notes will be archived together.",
                        )}
                      </span>
                    ))
                  : t("稍后可从归档中恢复。", "You can restore it later.")}
              </p>
              <div style={row}>
                <button onClick={close}>{t("取消", "Cancel")}</button>
                <button
                  style={action}
                  onClick={() => {
                    N(1);
                    close();
                  }}
                >
                  {t("确认归档", "Archive")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
