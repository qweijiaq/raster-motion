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
    "--flow": "cubic-bezier(.2,.65,.24,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const list = cn
    ? ["山间车站", "山谷的风", "夜行列车", "河岸来信"]
    : ["Mountain station", "Mountain air", "Night train", "River letters"];
  const [q, Q] = useState(""),
    [done, D] = useState("");
  const items = list.filter((s) => s.toLowerCase().includes(q.toLowerCase()));
  const [jump, J] = useState(false);
  function go(i: number) {
    J(Math.abs(n - i) > 1);
    N(i);
  }
  const uid = React.useId();
  function choose(i: number) {
    if (items[i]) {
      go(i);
      D(items[i]);
    }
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
        data-study="search-glide"
        data-folio="board desk"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div
          style={{
            width: "80%",
            background: bg,
            borderRadius: "2cqw",
            padding: "3cqw",
          }}
        >
          <div
            className="rm-row"
            style={{ height: "9cqw", paddingInline: "2cqw" }}
          >
            <svg
              width="4cqw"
              viewBox="0 0 20 20"
              stroke="currentColor"
              fill="none"
              strokeWidth="2"
            >
              <circle cx="8" cy="8" r="6" />
              <path d="M13 13L19 19" />
            </svg>
            <input
              style={{ width: "75%" }}
              role="combobox"
              aria-label={t("搜索", "Search")}
              aria-expanded="true"
              aria-controls={uid}
              aria-activedescendant={items[n] ? uid + n : undefined}
              placeholder={t("查找文档", "Find a document")}
              value={q}
              onChange={(e) => {
                Q(e.target.value);
                N(0);
                D("");
              }}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing) return;
                if ((q || done || n) && e.key === "Escape") {
                  Q("");
                  D("");
                  N(0);
                  e.stopPropagation();
                }
                if (!items.length) return;
                if (e.key === "Enter") choose(n);
                if (["ArrowDown", "ArrowUp", "End", "Home"].includes(e.key)) {
                  e.preventDefault();
                  go(
                    e.key === "Home"
                      ? 0
                      : e.key === "End"
                        ? items.length - 1
                        : (n +
                            (e.key === "ArrowDown" ? 1 : -1) +
                            items.length) %
                          items.length,
                  );
                }
              }}
            />
            <span>↵</span>
          </div>
          <div
            id={uid}
            role="listbox"
            style={{ height: "40cqw", position: "relative" }}
          >
            {!!items.length && (
              <div
                style={{
                  position: "absolute",
                  background: "var(--soft)",
                  height: "10cqw",
                  width: "100%",
                  borderRadius: "1cqw",
                  transform: "translateY(" + 100 * n + "%)",
                  transition: jump
                    ? "none"
                    : "transform var(--dur) var(--flow)",
                }}
              />
            )}
            {items.map((s, i) => (
              <button
                key={s}
                role="option"
                id={uid + i}
                aria-selected={n === i}
                onPointerMove={() => {
                  if (n !== i) go(i);
                }}
                onFocus={() => go(i)}
                onClick={() => choose(i)}
                className="rm-row"
                style={{
                  position: "relative",
                  width: "100%",
                  height: "10cqw",
                  paddingInline: "3cqw",
                  color: n === i ? accent : ink,
                }}
              >
                <span>{s}</span>
                {done === s ? "✓" : "0" + (list.indexOf(s) + 1)}
              </button>
            ))}
            {!items.length && (
              <div role="status">{t("没有结果", "No matches")}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
