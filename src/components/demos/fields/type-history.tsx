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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 260) / speedScale;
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
  const arr = (l: number) => Array.from({ length: l }, (_, i) => i);
  const pad = (i: number) => String(i).padStart(2, "0");
  const lines = cn
    ? ["调整字号至18", "标题向左对齐", "行距改为1.7", "段后增加8像素"]
    : [
        "Size 18",
        "Align headings left",
        "Leading 1.7",
        "Add 8 px after paragraphs",
      ];
  const chat = false;
  const page = useRef<HTMLDivElement>(null);
  const [unread, U] = useState(0);
  function bottom() {
    const el = page.current!;
    el.scrollTop = el.scrollHeight;
    U(0);
  }
  useLayoutEffect(() => {
    if (!unread) bottom();
  }, [n]);
  function append() {
    const el = page.current!;
    if (unread || el.scrollTop + el.clientHeight < el.scrollHeight - 3)
      U(unread + 1);
    N(n + 1);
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
        data-study="type-history"
        data-folio="board wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <button className="rf-action" onClick={append}>
              {t("追加排版指令", "Add change")} ＋
            </button>
            <button
              onClick={() => {
                page.current!.scrollTop = 0;
              }}
            >
              {t("回看开头", "First row")} ↑
            </button>
          </div>
          <div
            ref={page}
            tabIndex={0}
            onScroll={(e) => {
              const el = e.currentTarget;
              if (el.scrollTop + el.clientHeight >= el.scrollHeight - 2) U(0);
            }}
            style={{
              height: "33cqw",
              overflowY: "auto",
              overflowAnchor: "none",
              overscrollBehavior: "contain",
            }}
          >
            {arr(n + 5).map((i) => (
              <div
                key={i}
                className="rm-reveal"
                style={{
                  height: "10cqw",
                  padding: "1cqw",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    padding: "1cqw",
                    background: chat ? "var(--soft)" : "transparent",
                  }}
                >
                  <span style={{ fontSize: "2.8cqw", color: accent }}>
                    {pad(i + 1)}
                  </span>
                  　{lines[i % 4]}
                </span>
                <strong
                  style={{
                    fontSize: i % 4 === 0 ? "5cqw" : "3.5cqw",
                    letterSpacing: i % 4 === 3 ? ".16em" : "normal",
                  }}
                >
                  {["Aa", "≡", "↕", "¶"][i % 4]}
                </strong>
              </div>
            ))}
          </div>
          <button className="rf-action" onClick={bottom}>
            {unread
              ? "↓ " + unread + t(" 条新内容", " new")
              : t("回到底部", "Latest")}
          </button>
        </div>
      </div>
    </div>
  );
}
