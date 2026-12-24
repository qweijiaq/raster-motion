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
  const [n, N] = useState(1);
  const box = useRef<HTMLDivElement>(null);
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.35,.04,.18,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const paper = useRef<HTMLDivElement>(null);
  const rows = cn
    ? [
        "天刚亮，我们就从码头出发。",
        "河面很宽，水流几乎看不出来。",
        "一个穿蓝衣的人正在收网。",
        "船向东拐了个弯，驶过两座桥。",
        "这时，远处才传来第一声汽笛。",
        "岸边的芦苇一起倒向南方。",
      ]
    : [
        "We set off just before dawn.",
        "The river was wide and nearly still.",
        "A man in blue drew in his nets.",
        "We turned east under two bridges.",
        "A whistle sounded far away.",
        "Reeds bowed to the south.",
      ];
  const change = (i: number) => {
    const p = paper.current!,
      top = p.getBoundingClientRect().top;
    const target = Array.from(p.children).find(
      (el) => el.getBoundingClientRect().bottom > top + 1,
    );
    if (!target) return;
    const prev = target.getBoundingClientRect().top;
    const left = p.getBoundingClientRect().left;
    p.getAnimations().forEach((a) => a.cancel());
    N(i);
    p.style.width = [55, 72, 88][i] + "%";
    p.scrollTop += target.getBoundingClientRect().top - prev;
    if (ms) {
      const dx = left - p.getBoundingClientRect().left;
      p.animate(
        [{ transform: "translateX(" + dx + "px)" }, { transform: "none" }],
        { duration: ms, easing: "cubic-bezier(.22,.65,.22,1)" },
      );
      target.getAnimations().forEach((a) => a.cancel());
      target.animate(
        [
          { background: "color-mix(in srgb, currentColor 12%, transparent)" },
          { background: "transparent" },
        ],
        ms * 2,
      );
    }
  };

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
        data-study="line-measure"
        data-folio="leaf"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div style={{ width: "100%" }}>
          <div
            className="rm-row"
            style={{ margin: "0 auto 4cqw", width: "70%" }}
          >
            {(cn ? ["窄版", "标准", "宽版"] : ["Narrow", "Book", "Wide"]).map(
              (s, i) => (
                <button
                  key={s}
                  onClick={() => change(i)}
                  className={n === i ? "rm-on" : ""}
                  aria-pressed={n === i}
                >
                  {s}
                </button>
              ),
            )}
          </div>
          <div
            className="rm-body"
            tabIndex={0}
            ref={paper}
            style={{
              overflowAnchor: "none",
              width: [55, 72, 88][n] + "%",
              height: "46cqw",
              margin: "auto",
              overflowY: "auto",
              overscrollBehavior: "contain",
              paddingBottom: "40cqw",
            }}
          >
            {rows.map((s) => (
              <div key={s}>{s}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
