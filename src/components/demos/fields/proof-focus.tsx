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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 220) / speedScale;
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
    "--flow": "cubic-bezier(.16,1,.3,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const [last, L] = useState(0);
  const target = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!n) return;
    const el = target.current!,
      parent = el.parentElement!;
    parent.scrollTo({
      top: el.offsetTop + (el.offsetHeight - parent.clientHeight) / 2,
      behavior: ms ? "smooth" : "instant",
    });
    focus();
  }, [n]);
  const lines = cn
    ? [
        "展厅开放前，工作人员重新摆放了展签。",
        "九点十分，三位观众进入一号厅。",
        "他们先看图，再看说明。",
        "其中两人返回入口查看地图。",
        "十点，第二组观众到达。",
      ]
    : [
        "Staff moved the labels before opening.",
        "Three visitors entered at 9:10.",
        "They saw the pictures before the labels.",
        "Two returned to the entrance map.",
        "The next group arrived at ten.",
      ];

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
        data-study="proof-focus"
        data-folio="night"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div key={n ? "detail" : "list"} className="rm-reveal" style={{ width: "80%" }}>
          {n ? (
            <>
              <button
                onClick={() => {
                  N(0);
                  focus(last);
                }}
              >
                ← {t("返回判断", "Claims")}
              </button>
              <div
                tabIndex={0}
                style={{
                  position: "relative",
                  overflowY: "auto",
                  height: "41cqw",
                  marginTop: "3cqw",
                  paddingBlock: "18cqw",
                  overscrollBehavior: "contain",
                }}
              >
                {lines.map((s, i) => (
                  <div
                    key={s}
                    ref={i === last + 2 ? target : null}
                    className={i === last + 2 ? "rm-on rm-lit" : ""}
                    style={{ fontSize: "3.8cqw", marginBottom: "3cqw" }}
                  >
                    {s}
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <svg
                viewBox="0 0 180 42"
                width="100%"
                style={{ marginBottom: "3cqw" }}
                aria-hidden
              >
                <rect width="58" height="42" fill={ink} />
                <circle cx="29" cy="21" r="17" fill={bg} />
                <rect x="61" width="58" height="42" fill={accent} />
                <path d="M61 42L90 0 119 42Z" fill={ink} />
                <rect x="122" width="58" height="42" fill={ink} />
                {Array.from({ length: 8 }, (_, i) => (
                  <rect
                    key={i}
                    x={126 + i * 6.4}
                    y="5"
                    width="3"
                    height="32"
                    fill={bg}
                  />
                ))}
              </svg>
              <div className="rm-k">
                {t("展厅观察", "Gallery study")}　/　04
              </div>
              {(cn
                ? ["观众先看图像", "两人回看地图"]
                : ["Pictures came first", "Two checked the map"]
              ).map((s, i) => (
                <button
                  className="rm-row"
                  style={{
                    width: "100%",
                    marginTop: "6cqw",
                    fontSize: "5cqw",
                    fontWeight: 600,
                  }}
                  key={s}
                  onClick={() => {
                    L(i);
                    N(i + 1);
                  }}
                >
                  {s}
                  <span className="rm-on">[{i + 1}]</span>
                </button>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
