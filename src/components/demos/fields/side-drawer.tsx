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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 360) / speedScale;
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

  const drawer = true;
  const chapters =
    sceneId === "stress"
      ? Array.from(
          { length: 60 },
          (_, i) =>
            (cn
              ? [
                  "城南旧事",
                  "回程的车票",
                  "屋顶花园",
                  "北方来信",
                  "秋日小记",
                  "新雪初晴",
                ]
              : [
                  "Old town",
                  "Ticket home",
                  "Roof garden",
                  "Letters",
                  "Autumn",
                  "First snow",
                ])[i % 6] +
            " " +
            (i + 1),
        )
      : cn
        ? ["出发", "途中", "抵达"]
        : ["Departure", "On the way", "Arrival"];
  const [open, show] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null),
    dialog = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  React.useLayoutEffect(() => {
    if (open) {
      const item =
        dialog.current?.querySelector<HTMLElement>('[aria-current="page"]') ||
        dialog.current?.querySelector("button");
      focus(item);
      if (item?.parentElement)
        item.parentElement.scrollTop =
          item.offsetTop - item.parentElement.clientHeight / 2;
    } else if (wasOpen.current) focus(trigger.current);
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
        data-study="side-drawer"
        data-folio=" type exhibit"
        data-mono={alt}
        data-state={n}
        style={css}
      >
        {/* standalone field skin */}
        <div style={{ width: "79%", fontSize: "3.8cqw" }}>
          <div className="rf-print" aria-hidden>
            <PrintPlate index={4} mono={alt} />
          </div>
          <div inert={open} style={{ textAlign: "center" }}>
            <div
              aria-live="polite"
              className="rm-h"
              style={{ marginBottom: "5cqw" }}
            >
              {drawer
                ? chapters[n]
                : n
                  ? t("已归档", "Archived")
                  : t("春季样刊", "Spring issue")}
            </div>
            <button
              style={action}
              ref={trigger}
              aria-haspopup="dialog"
              aria-expanded={open}
              onClick={() => (!drawer && n ? N(0) : show(true))}
            >
              {drawer
                ? t("章节目录", "Contents")
                : n
                  ? t("恢复", "Restore")
                  : t("归档", "Archive")}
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
              overflow: "clip",
              display: "grid",
              placeItems: drawer ? "stretch end" : "center",
              background: "#0006",
              backdropFilter: open ? "blur(2px)" : "blur(0px)",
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
                if (e.key === "Escape") {
                  e.stopPropagation();
                  e.preventDefault();
                  close();
                }
                if (e.key === "Tab") {
                  e.preventDefault();
                  const a = Array.from(
                    e.currentTarget.querySelectorAll("button"),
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
                width: drawer ? "61cqw" : "75cqw",
                maxHeight: "75cqw",
                minHeight: 0,
                padding: "6cqw",
                borderRadius: drawer ? 0 : "1cqw",
                transform: open
                  ? "none"
                  : drawer
                    ? "translateX(100%)"
                    : "translateY(3cqw) scale(.965)",
                transformOrigin: "50% 65%",
                transition: open
                  ? "transform " + flow
                  : "transform " + ms * 0.76 + "ms cubic-bezier(.36,0,.64,.45)",
              }}
            >
              <b id={id} style={{ fontSize: "5cqw" }}>
                {drawer
                  ? t("章节目录", "Contents")
                  : t("归档这期样刊？", "Archive this issue?")}
              </b>
              {drawer ? (
                <div style={{ marginTop: "4cqw" }}>
                  <div
                    data-chapters
                    style={{
                      maxHeight: "40cqw",
                      overflowY: "auto",
                      overscrollBehavior: "contain",
                      position: "relative",
                    }}
                    onFocus={(e) => {
                      const b = e.target,
                        r = e.currentTarget;
                      if (
                        b.offsetTop < r.scrollTop ||
                        b.offsetTop + b.offsetHeight >
                          r.scrollTop + r.clientHeight
                      )
                        r.scrollTop = b.offsetTop - r.clientHeight / 2;
                    }}
                  >
                    {chapters.map((v, i) => (
                      <button
                        key={i}
                        data-chapter={i + 1}
                        aria-current={i === n ? "page" : undefined}
                        onClick={() => {
                          N(i);
                          close();
                        }}
                        style={{
                          ...row,
                          width: "100%",
                          minHeight: "12cqw",
                          overflowWrap: "anywhere",
                          opacity: open ? 1 : 0,
                          translate: open ? "0 0" : "4cqw 0",
                          transition: "opacity " + flow + ",translate " + flow,
                          transitionDelay: open
                            ? ms * (0.08 + Math.min(4, i) * 0.045) + "ms"
                            : "0ms",
                          color: n === i ? accent : ink,
                        }}
                      >
                        {chapters.length > 3 ? v.replace(/ [0-9]+$/, "") : v}
                        <span>{String(i + 1).padStart(2, "0")}</span>
                      </button>
                    ))}
                  </div>
                  <button onClick={close} style={{ marginTop: "4cqw" }}>
                    {t("关闭", "Close")}
                  </button>
                </div>
              ) : (
                <>
                  <p style={{ margin: "3cqw 0 6cqw", color: dim }}>
                    {t("稍后可从归档中恢复。", "You can restore it later.")}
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
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
