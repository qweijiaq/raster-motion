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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 400) / speedScale;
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
    "--flow": "cubic-bezier(.22,1,.36,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const [copied, setCopied] = useState<boolean | null>(false);
  const titles = ["Tempo", "Atlas", "Nocturne"];
  const sizes = ["420 × 594", "297 × 420", "210 × 297"];
  const [selected, choose] = useState(0);
  const active = selected;
  const toggle = (i = selected) => {
    N((v) => (v ? 0 : 1));
    choose(i);
    setCopied(false);
    focus(i);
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
        data-study="inline-inspector"
        data-folio="stock"
        data-mono={alt}
        style={css}
        data-state={n}
        onKeyDown={(e) => {
          if (n && e.key === "Escape") {
            e.stopPropagation();
            e.preventDefault();
            toggle();
          }
        }}
      >
        {/* standalone field skin */}
        <div
          style={{
            width: "84%",
            position: "relative",
            height: "54cqw",
            display: "flex",
            alignItems: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              right: 0,
              display: "flex",
              justifyContent: "space-between",
              opacity: n ? 0 : 1,
              transition: "opacity var(--dur)",
            }}
          >
            <b>{t("海报目录", "Poster index")}</b>
            <span>0{active + 1} / 03</span>
          </div>
          {titles.map((title, i) => (
            <button
              key={title}
              aria-expanded={i === active && !!n}
              aria-label={
                title + (n ? t(" 收起", " Close") : t(" 查看", " Inspect"))
              }
              inert={!!n && i !== active}
              onClick={() => toggle(i)}
              style={{
                position: "absolute",
                width: "26cqw",
                height: "36cqw",
                left: i * 29 + "cqw",
                top: "11cqw",
                pointerEvents: n && i !== active ? "none" : "auto",
                transformOrigin: "left center",
                zIndex: i === active ? 1 : 0,
                transform: n
                  ? i !== active
                    ? "translateX(5cqw) scale(.92)"
                    : "translate(" + -i * 29 + "cqw,-2cqw) scale(1.42)"
                  : "none",
                opacity: n && i !== active ? 0 : 1,
                transition:
                  "transform var(--dur) var(--flow), opacity calc(var(--dur)*.45) ease-out",
                background: [alt ? "#ccc" : "#f04a29", "#dededc", "#282828"][i],
                color: i === 2 ? "#eee" : "#171717",
                padding: 0,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <PrintPlate mono={alt} index={[2, 10, 1][i]} />
            </button>
          ))}
          <div
            inert={!n}
            style={{
              position: "absolute",
              left: "51%",
              right: 0,
              opacity: n ? 1 : 0,
              transform: n ? "none" : "translateY(3.2cqw)",
              transition: n
                ? "opacity calc(var(--dur)*.78) ease-out 75ms, transform var(--dur) var(--flow) 75ms"
                : "opacity calc(var(--dur)*.45) ease-out 0ms, transform calc(var(--dur)*.45) var(--flow) 0ms",
            }}
          >
            <button
              style={{ float: "right", padding: "1cqw" }}
              onClick={() => toggle()}
              aria-label={t("关闭", "Close")}
            >
              <svg
                viewBox="0 0 16 16"
                width="4cqw"
                height="4cqw"
                stroke="currentColor"
                aria-hidden
              >
                <path d="M2 2L14 14M2 14L14 2" />
              </svg>
            </button>
            <strong className="rm-h">{titles[active]}</strong>
            <p style={{ margin: "2cqw 0 6cqw" }}>
              A{active + 2} · {sizes[active]} mm
            </p>
            <button
              className="rm-act"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(sizes[active] + " mm");
                  setCopied(true);
                } catch {
                  setCopied(null);
                }
              }}
              aria-live="polite"
            >
              {copied === null
                ? t("请手动复制", "Copy manually")
                : copied
                  ? t("已复制", "Copied")
                  : t("复制尺寸", "Copy size")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
