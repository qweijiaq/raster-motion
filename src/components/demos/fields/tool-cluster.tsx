"use client";
import React, { useEffect, useId, useRef, useState } from "react";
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
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  const grouped = sceneId === "stress";
  const [group, change] = useState(0);
  const [sel, S] = useState(0);
  useEffect(() => {
    if (!n || box.current?.closest("[inert]")) return;
    box.current
      ?.querySelector<HTMLButtonElement>(
        '[aria-selected="true"],[data-tool="selected"]',
      )
      ?.focus({ preventScroll: true });
  }, [n]);
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.35,.04,.18,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const categories = cn
    ? ["字符", "段落", "页面"]
    : ["Type", "Paragraph", "Page"];
  const labels = grouped
    ? cn
      ? [
          "字体",
          "字号",
          "字重",
          "字距",
          "斜体",
          "下划线",
          "行间距",
          "段前距",
          "段后距",
          "对齐",
          "首行缩进",
          "列表",
          "纸张",
          "页边距",
          "分栏",
          "页眉",
          "页脚",
          "页码",
        ]
      : [
          "Typeface",
          "Size",
          "Weight",
          "Tracking",
          "Italic",
          "Underline",
          "Leading",
          "Before",
          "After",
          "Align",
          "Indent",
          "List",
          "Paper",
          "Margins",
          "Columns",
          "Header",
          "Footer",
          "Folio",
        ]
    : cn
      ? ["字号", "行间距", "页边距"]
      : ["Type", "Leading", "Margins"];
  function close() {
    N(0);
    if (!box.current?.closest("[inert]"))
      trigger.current?.focus({ preventScroll: true });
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
        data-study="tool-cluster"
        data-folio="night dials"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          className="rf-page"
          onKeyDown={(e) => {
            if (n && e.key === "Escape" && !e.nativeEvent.isComposing) {
              e.preventDefault();
              e.stopPropagation();
              close();
            }
          }}
        >
          <div id={id} style={{ height: grouped ? "49cqw" : "28cqw" }}>
            {n ? (
              <>
                {grouped && (
                  <div
                    role="tablist"
                    aria-label={t("工具分组", "Tool groups")}
                    style={{
                      display: "flex",
                      marginBottom: "2cqw",
                      position: "relative",
                    }}
                  >
                    <span
                      aria-hidden
                      style={{
                        position: "absolute",
                        insetBlock: 0,
                        width: "33.3333%",
                        background: ink,
                        transform: "translateX(" + group * 100 + "%)",
                        transition: "transform var(--dur) var(--flow)",
                      }}
                    />
                    {categories.map((item, i) => (
                      <button
                        key={i}
                        role="tab"
                        id={id + "-tab" + i}
                        aria-selected={group === i}
                        tabIndex={group === i ? 0 : -1}
                        aria-controls={id + "-tools"}
                        style={{
                          flex: 1,
                          position: "relative",
                          textAlign: "center",
                          height: "11cqw",
                          fontSize: "3.7cqw",
                          color: i === group ? bg : ink,
                        }}
                        onClick={() => change(i)}
                        onKeyDown={(e) => {
                          const next = (
                            {
                              ArrowRight: (i + 1) % categories.length,
                              ArrowLeft:
                                (i + categories.length - 1) % categories.length,
                              Home: 0,
                              End: categories.length - 1,
                            } as Record<string, number>
                          )[e.key];
                          if (next === undefined) return;
                          e.preventDefault();
                          change(next);
                          e.currentTarget.parentElement
                            ?.querySelectorAll("button")
                            [next]?.focus({ preventScroll: true });
                        }}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                )}
                <div
                  className="rm-row rm-reveal"
                  key={group}
                  role={grouped ? "tabpanel" : "group"}
                  id={id + "-tools"}
                  aria-labelledby={grouped ? id + "-tab" + group : undefined}
                  style={
                    grouped
                      ? {
                          display: "grid",
                          gridTemplateColumns: "repeat(3,minmax(0,1fr))",
                        }
                      : undefined
                  }
                >
                  {labels.map((s, i) =>
                    grouped && Math.floor(i / 6) !== group ? null : (
                      <button
                        key={i}
                        data-tool={sel === i ? "selected" : i}
                        aria-pressed={sel === i}
                        style={{
                          width: grouped ? "100%" : "30%",
                          textAlign: "center",
                          paddingBlock: grouped ? 0 : "3cqw",
                          height: grouped ? "15cqw" : undefined,
                          fontSize: grouped ? "3.8cqw" : undefined,
                          background: grouped
                            ? "var(--rm-panel)"
                            : "var(--soft)",
                          color: grouped && sel === i ? accent : undefined,
                          fontWeight: grouped && sel === i ? 600 : undefined,
                        }}
                        onClick={() => {
                          S(i);
                          close();
                        }}
                      >
                        {!grouped && (
                          <b
                            aria-hidden
                            style={{ display: "block", fontSize: "6cqw" }}
                          >
                            {["Aa", "↕", "↔"][i]}
                          </b>
                        )}
                        {s}
                      </button>
                    ),
                  )}
                </div>
              </>
            ) : (
              <div
                className="rm-h rm-reveal"
                style={grouped ? { paddingTop: "14cqw" } : undefined}
              >
                {grouped && (
                  <div className="rm-k" style={{ marginBottom: "2cqw" }}>
                    {categories[Math.floor(sel / 6)]}
                  </div>
                )}
                <span>{labels[sel]}</span>
              </div>
            )}
          </div>
          <button
            ref={trigger}
            className="rf-action"
            aria-expanded={!!n}
            aria-controls={id}
            style={
              grouped ? { minHeight: "11cqw", fontSize: "3.8cqw" } : undefined
            }
            onClick={() => {
              if (n) close();
              else {
                change(grouped ? Math.floor(sel / 6) : 0);
                N(1);
              }
            }}
          >
            {n ? t("收起", "Close") : t("更多工具", "More tools")}　
            {n ? "−" : "＋"}
          </button>
        </div>
      </div>
    </div>
  );
}
