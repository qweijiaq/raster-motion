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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 320) / speedScale;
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
  const editor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (n === 1) {
      const id = setTimeout(() => N(2), 880);
      return () => clearTimeout(id);
    }
  }, [n]);
  function insert() {
    if (n) {
      N(0);
      return;
    }
    const el = editor.current!,
      selection = window.getSelection();
    const i =
      selection?.anchorNode?.parentNode === el
        ? selection.anchorOffset
        : el.innerText.length;
    const value = el.innerText;
    el.innerText = value.slice(0, i);
    S(value.slice(i));
    N(1);
  }
  const [tail, S] = useState("");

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
        data-study="image-insert"
        data-folio="leaf files"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rm-row">
            <div
              ref={editor}
              contentEditable
              suppressContentEditableWarning
              role="textbox"
              aria-label={t("图前文字", "Before image")}
              style={{ maxWidth: "60%", maxHeight: "10cqw", overflow: "auto" }}
            >
              {t("雨后的海面", "After rain")}
            </div>
            <button
              className="rf-action"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                if (n && editor.current) editor.current.innerText += tail;
                insert();
              }}
            >
              {n ? t("移除", "Remove") : t("插入图", "Insert")}
            </button>
          </div>
          {!n && (
            <button
              type="button"
              aria-label={t("插入海景", "Insert seascape")}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => insert()}
              style={{
                width: "100%",
                display: "block",
                padding: 0,
                height: "32cqw",
                marginTop: "2.5cqw",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <img
                alt=""
                src="/plates/sea.jpg"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  opacity: 0.35,
                  filter: "grayscale(1)",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "grid",
                  placeItems: "center",
                  fontSize: "10cqw",
                }}
              >
                ＋
              </span>
            </button>
          )}
          {n > 0 && (
            <>
              <div
                style={{
                  height: "30cqw",
                  background: "var(--soft)",
                  overflow: "hidden",
                  marginBlock: "3cqw",
                }}
              >
                {n === 1 ? (
                  "…"
                ) : (
                  <div className="rm-reveal" style={{ height: "100%" }}>
                    <img
                      src="/plates/sea.jpg"
                      draggable={false}
                      alt=""
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        filter: "saturate(.72)",
                      }}
                    />
                  </div>
                )}
              </div>
              <input
                aria-label={t("图后文字", "After image")}
                style={{ width: "100%", height: "8cqw" }}
                value={tail}
                onChange={(e) => S(e.target.value)}
                placeholder={t("继续写…", "Continue…")}
              />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
