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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 220) / speedScale;
  const bg = "var(--rm-paper)",
    ink = "var(--rm-ink)",
    accent = alt ? ink : "var(--rm-accent)";
  const [n, N] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.18,.66,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const pad = (i: number) => String(i).padStart(2, "0");
  const scroll = useRef<HTMLDivElement>(null),
    [active, A] = useState(-1);
  const names = cn ? ["进站", "途中", "到站"] : ["Arrival", "On board", "Exit"];
  function jump(i: number) {
    N(i);
    A(-1);
    const node = scroll.current!;
    node.scrollTo({
      top: (node.children[i] as HTMLElement).offsetTop,
      behavior: ms ? "smooth" : "instant",
    });
    if (
      Math.abs(node.scrollTop - (node.children[i] as HTMLElement).offsetTop) < 2
    )
      A(i);
  }
  useEffect(() => {
    const el = scroll.current!;
    let id = 0;
    const move = () => {
      clearTimeout(id);
      id = window.setTimeout(() => {
        if (
          Math.abs(el.scrollTop - (el.children[n] as HTMLElement).offsetTop) < 2
        )
          A(n);
      }, 110);
    };
    el.addEventListener("scroll", move);
    return () => {
      clearTimeout(id);
      el.removeEventListener("scroll", move);
    };
  }, [n]);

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
        data-study="toc-anchor"
        data-folio="board wax"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            {names.map((s, i) => (
              <button
                key={i}
                className={i === n ? "rf-action" : ""}
                aria-pressed={n === i}
                onClick={() => jump(i)}
              >
                {s}
              </button>
            ))}
          </div>
          <div
            ref={scroll}
            tabIndex={0}
            style={{
              position: "relative",
              height: "36cqw",
              overflowY: "auto",
              overscrollBehavior: "contain",
            }}
          >
            {names.map((s, i) => (
              <div key={s} style={{ height: "37cqw" }}>
                <b className={active === i ? "rm-h rm-lit" : "rm-h"}>
                  {pad(i + 1)}　{s}
                </b>
                <div className="rm-body" style={{ paddingTop: "3cqw" }}>
                  {
                    (cn
                      ? [
                          "检票员把车票递了回来。",
                          "窗外的风景慢慢退后。",
                          "站台边的树已经开花了。",
                        ]
                      : [
                          "My ticket came back.",
                          "The view slipped away.",
                          "The trees were in bloom.",
                        ])[i]
                  }
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
