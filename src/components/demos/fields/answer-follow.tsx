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
  const [mode, setMode] = useState(0);
  const chat = mode === 1;
  const lines = [
    cn
      ? [
          "海拔升高，气温降低。",
          "迎风坡的降水更充沛。",
          "山脚生长着阔叶林。",
          "再向上是针叶林。",
          "越过林线，只剩草甸。",
          "山顶终年积雪。",
        ]
      : [
          "Higher up, air cools.",
          "Windward slopes get rain.",
          "Oaks line the foothills.",
          "Pines take over.",
          "Meadows follow.",
          "Snow caps the summit.",
        ],
    cn
      ? [
          "明早在哪集合？",
          "东门，七点。",
          "带相机吗？",
          "带，山顶能看到海。",
          "我拿三脚架。",
          "好，明天见。",
        ]
      : [
          "Where do we meet?",
          "East gate at seven.",
          "Bring a camera?",
          "Yes, for the coast.",
          "I’ll pack the tripod.",
          "See you there.",
        ],
    cn
      ? [
          "新建画板",
          "导入山脊照片",
          "裁切到横幅比例",
          "调整标题字号",
          "更换封面",
          "导出预览图",
        ]
      : [
          "Create board",
          "Import photo",
          "Crop image",
          "Adjust heading",
          "Replace cover",
          "Export preview",
        ],
  ][mode];
  const page = useRef<HTMLDivElement>(null);
  const [unread, U] = useState(0);
  function bottom() {
    const el = page.current!;
    el.scrollTop = el.scrollHeight;
    U(0);
  }
  useLayoutEffect(() => {
    if (!unread) bottom();
  }, [n, mode]);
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
        data-study="answer-follow"
        data-folio="board"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <button className="rf-action" onClick={append}>
              {t("追加一条", "Append")} ＋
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
            role="region"
            aria-label={t("滚动内容", "Scrollable content")}
            tabIndex={0}
            onScroll={(e) => {
              const el = e.currentTarget;
              if (el.scrollTop + el.clientHeight >= el.scrollHeight - 2) U(0);
            }}
            style={{
              height: "30cqw",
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
                  textAlign: chat && i % 2 ? "right" : "left",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    padding: "1cqw",
                    background: chat ? "var(--soft)" : "transparent",
                  }}
                >
                  {chat ? "" : pad(i + 1) + "　"}
                  {lines[i % lines.length]}
                </span>
              </div>
            ))}
          </div>
          <div className="rm-row" style={{ marginTop: "2cqw" }}>
            <button className="rf-action" aria-live="polite" onClick={bottom}>
              {unread
                ? "↓ " + unread + t(" 条新内容", " new")
                : t("回到底部", "Latest")}
            </button>
            <div
              role="group"
              aria-label={t("内容类型", "Content type")}
              style={{ display: "flex", gap: "1cqw" }}
            >
              {(cn ? ["文章", "聊天", "日志"] : ["Text", "Chat", "Log"]).map(
                (v, i) => (
                  <button
                    key={i}
                    aria-pressed={mode === i}
                    style={{
                      fontSize: "3cqw",
                      padding: "1.3cqw 1.6cqw",
                      background: mode === i ? ink : "transparent",
                      color: mode === i ? bg : ink,
                      borderRadius: "1cqw",
                      transition: "background var(--dur),color var(--dur)",
                    }}
                    onClick={() => {
                      if (mode !== i) {
                        setMode(i);
                        N(0);
                        U(0);
                      }
                    }}
                  >
                    {v}
                  </button>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
