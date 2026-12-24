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
    "--land": "url(/plates/ridge.jpg)",
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.22,.62,.22,1)",
    "--gap": (params.travel ?? 4) + "cqw",
    "--soft": "color-mix(in srgb,currentColor 10%,transparent)",
  } as React.CSSProperties;
  const [v, V] = useState("");
  const field = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (n && !box.current?.closest("[inert]"))
      field.current?.focus({ preventScroll: true });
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
        data-study="first-line"
        data-folio="sky photohead type"
        data-mono={alt}
        style={css}
        data-state={n}
      >
        {/* standalone field skin */}

        <div className="rf-page">
          <div className="rf-bar">
            <b
              style={{
                fontSize: "4.4cqw",
                maxWidth: "64%",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {n
                ? v.split("\n")[0] || t("未命名", "Untitled")
                : t("想法", "Ideas")}
            </b>
            <button className="rf-action" onClick={() => N(1 - n)}>
              {n
                ? t("收起", "Close")
                : v
                  ? t("重新打开", "Open")
                  : t("＋ 新建", "＋ New")}
            </button>
          </div>
          {n > 0 && (
            <div className="rm-reveal">
              <textarea
                ref={field}
                aria-label={t("想法内容", "Note")}
                value={v}
                onChange={(e) => V(e.target.value)}
                style={{
                  background: "var(--rm-panel)",
                  padding: "2cqw",
                  width: "100%",
                  height: "21cqw",
                  border: 0,
                  appearance: "none",
                  resize: "none",
                }}
              />
              {!v && (
                <button
                  onClick={() => {
                    V(
                      t(
                        "河边的早晨\n桥上没有人。",
                        "Morning by the river\nThe bridge is empty.",
                      ),
                    );
                    if (!box.current?.closest("[inert]"))
                      field.current?.focus({ preventScroll: true });
                  }}
                >
                  {t("填入例句", "Try sample text")}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
