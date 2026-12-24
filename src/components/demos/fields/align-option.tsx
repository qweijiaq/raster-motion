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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 180) / speedScale;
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
    "--flow": "cubic-bezier(.2,.65,.24,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const ease = "var(--dur) var(--flow)";
  const options = cn
    ? ["上海", "杭州", "南京", "苏州", "宁波", "成都", "北京"]
    : [
        "Shanghai",
        "Hangzhou",
        "Nanjing",
        "Suzhou",
        "Ningbo",
        "Chengdu",
        "Beijing",
      ];
  const searchable = false;
  const [open, O] = useState(false),
    [q, Q] = useState(""),
    [choice, C] = useState(2),
    [cursor, K] = useState(2);
  const uid = React.useId(),
    field = useRef<HTMLInputElement>(null);
  const visible = options
    .map((x, i) => i)
    .filter((i) => options[i].toLowerCase().includes(q.toLowerCase()));
  function close() {
    O(false);
    Q("");
    focus();
  }
  function select(i: number) {
    C(i);
    N(n + 1);
    close();
  }
  useLayoutEffect(() => {
    if (!open) return;
    const node = box.current?.querySelector<HTMLElement>(
      '[data-row="' + cursor + '"]',
    );
    if (node?.parentElement)
      node.parentElement.scrollTop = node.offsetTop - node.clientHeight;
    if (searchable && !box.current?.closest("[inert]"))
      field.current?.focus({ preventScroll: true });
  }, [cursor, open, q]);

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
        data-study="align-option"
        data-folio="pick"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}
        <span
          aria-hidden
          className="rf-sample"
          style={{
            opacity: open ? 0 : 1,
            transform: open ? "translateY(-4cqw)" : "none",
          }}
        >
          <svg viewBox="0 0 100 40" width="100%" fill="currentColor">
            {[14, 24, 9, 31, 18, 25, 38, 11, 17, 23, 13, 28, 16, 20].map(
              (v, j) => (
                <rect
                  key={j}
                  x={j * 7 + 1}
                  y={40 - v}
                  height={v}
                  width="6"
                  fill={j === choice + 4 ? accent : ink}
                />
              ),
            )}
          </svg>
        </span>

        <div
          style={{ width: "70%", height: "54cqw" }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              O(false);
              Q("");
            }
          }}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return;
            if (e.key === "Escape" && open) {
              e.stopPropagation();
              close();
            }
            if (["ArrowDown", "ArrowUp"].includes(e.key)) {
              e.preventDefault();
              if (!open) {
                K(choice);
                O(true);
                return;
              }
              const d = e.key === "ArrowDown" ? 1 : -1;
              if (visible.length)
                K(
                  visible[
                    (visible.indexOf(cursor) + d + visible.length) %
                      visible.length
                  ],
                );
            }
            if (open && e.key === "Enter") {
              e.preventDefault();
              if (visible.includes(cursor)) select(cursor);
            }
          }}
        >
          <button
            aria-haspopup="listbox"
            aria-controls={open ? uid : undefined}
            aria-expanded={open}
            className="rm-row"
            style={{
              width: "100%",
              height: "11cqw",
              background: "var(--soft)",
              paddingInline: "3cqw",
              fontWeight: 600,
            }}
            onClick={() => {
              K(choice);
              O(!open);
              Q("");
            }}
          >
            {options[choice].replace("/", " · ")}
            <span>{open ? "−" : "+"}</span>
          </button>
          {open && (
            <div className="rm-reveal">
              {searchable && (
                <input
                  aria-label={t("搜索选项", "Filter choices")}
                  role="combobox"
                  aria-controls={uid}
                  aria-expanded={true}
                  aria-activedescendant={
                    visible.includes(cursor) ? uid + cursor : undefined
                  }
                  ref={field}
                  style={{
                    width: "100%",
                    height: "9cqw",
                    paddingInline: "3cqw",
                  }}
                  placeholder={t("搜索选项", "Filter")}
                  value={q}
                  onChange={(e) => {
                    const v = e.target.value;
                    Q(v);
                    K(
                      v
                        ? options.findIndex((x) =>
                            x.toLowerCase().includes(v.toLowerCase()),
                          )
                        : choice,
                    );
                  }}
                />
              )}
              <div
                role="listbox"
                id={uid}
                style={{
                  height: "31cqw",
                  overflow: "auto",
                  overscrollBehavior: "contain",
                  position: "relative",
                }}
              >
                {visible.map((i) => (
                  <button
                    role="option"
                    id={uid + i}
                    data-row={i}
                    aria-selected={choice === i}
                    tabIndex={-1}
                    key={i}
                    onClick={() => select(i)}
                    onPointerMove={() => K(i)}
                    style={{
                      display: "block",
                      width: "100%",
                      height: "8cqw",
                      paddingInline: "3cqw",
                      background: i === cursor ? ink : "transparent",
                      color: i === cursor ? bg : ink,
                      transition: "background " + ease,
                    }}
                  >
                    {options[i].replace("/", " · ")} {i === choice ? "✓" : ""}
                  </button>
                ))}
                {!visible.length && t("没有结果", "No matches")}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
