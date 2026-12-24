"use client";
import { PrintPlate } from "../PrintPlate";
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
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.22,.62,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const pad = (i: number) => String(i).padStart(2, "0");
  const [items, S] = useState([{ id: 0, text: t("观察时间", "Observation") }]);
  const jump = (i: number) =>
    requestAnimationFrame(() => {
      if (!box.current?.closest("[inert]"))
        box.current
          ?.querySelectorAll("input")
          [i]?.focus({ preventScroll: true });
    });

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
        data-study="report-rows"
        data-folio="board board exhibit"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-print" aria-hidden>
            <PrintPlate index={3} mono={alt} />
          </div>
          <div className="rf-bar">
            <b>{t("观察记录", "Field notes")}</b>
            <span>{pad(items.length)} / 03</span>
          </div>
          {items.map(({ id, text }, i) => (
            <div
              key={id}
              className="rm-row rm-reveal"
              style={{ height: "12cqw" }}
            >
              <input
                style={{
                  background: "var(--rm-panel)",
                  width: "82%",
                  padding: "2cqw",
                }}
                aria-label={t("记录", "Item ") + (i + 1)}
                placeholder={t("输入要点", "New point")}
                value={text}
                onChange={(e) =>
                  S(
                    items.map((a) =>
                      a.id === id ? { id, text: e.target.value } : a,
                    ),
                  )
                }
              />
              <button
                aria-label={t("删除", "Delete ") + (i + 1)}
                className="rf-square"
                disabled={items.length === 1}
                onClick={() => {
                  S(items.filter((a) => a.id !== id));
                  jump(Math.min(i, items.length - 2));
                }}
              >
                −
              </button>
            </div>
          ))}
          <button
            disabled={items.length === 3}
            className="rf-action"
            onClick={() => {
              N(n + 1);
              S([...items, { id: n + 1, text: "" }]);
              jump(items.length);
            }}
          >
            ＋ {t("新增一条", "Add a point")}
          </button>
        </div>
      </div>
    </div>
  );
}
