"use client";
import React, { useState, useRef, useEffect, useId } from "react";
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
  const ms = os || reducedMotion ? 0 : (params.duration ?? 300) / speedScale;
  const bg = "var(--rm-paper)",
    ink = "var(--rm-ink)",
    accent = alt ? ink : "var(--rm-accent)";
  const t = (zh: string, en: string) => (cn ? zh : en);
  const [n, N] = useState(sceneId === "stress" ? 11 : 3);
  const [dir, orient] = useState(0);
  function navigate(to: number) {
    if (to !== n) {
      orient(Math.sign(to - n));
      N(to);
    }
  }

  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const focus = (node: HTMLElement | null | undefined) => {
    if (!box.current?.closest("[inert]")) node?.focus({ preventScroll: true });
  };
  const flow = "var(--dur) var(--flow)";
  const row: React.CSSProperties = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "3cqw",
  };
  const action: React.CSSProperties = {
    background: ink,
    color: bg,
    padding: "2.5cqw 5cqw",
    borderRadius: ".8cqw",
    fontWeight: 550,
  };
  const panel: React.CSSProperties = {
    background: "var(--rm-panel)",
    borderRadius: ".8cqw",
    padding: "4cqw",
  };
  const dim = "var(--ink-secondary, currentColor)";
  const css = {
    background: bg,
    color: ink,
    "--ac": accent,
    "--dur": ms + "ms",
    "--flow": "cubic-bezier(.26,.08,.18,1)",
    "--gap": "2cqw",
  } as React.CSSProperties;

  const labels =
    sceneId === "stress"
      ? (cn
          ? "资料 城市 旅行 亚洲 日本 京都 建筑 园林 植物 苔藓 夏季 图版"
          : "Files Cities Travels Asia Japan Kyoto Architecture Gardens Plants Moss Summer Plates"
        ).split(" ")
      : cn
        ? ["资料", "图像", "建筑", "立面"]
        : ["Files", "Images", "City", "Facades"];
  const head = useRef<HTMLDivElement>(null);
  const [expanded, expand] = useState(false);
  const more = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  function go(i: number) {
    expand(false);
    navigate(i);
    requestAnimationFrame(() => focus(head.current));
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
        data-study="breadcrumb"
        data-folio="board dials sky type"
        data-mono={alt}
        data-state={n}
        data-nav={dir > 0 ? "in" : dir < 0 ? "out" : undefined}
        style={css}
      >
        {/* standalone field skin */}
        <div style={{ width: "79%", fontSize: "3.8cqw" }}>
          <nav
            ref={nav}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) expand(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape" && expanded) {
                e.stopPropagation();
                e.preventDefault();
                expand(false);
                more.current?.focus({ preventScroll: true });
              }
            }}
            aria-label={t("面包屑", "Breadcrumbs")}
            style={{
              minHeight: "10cqw",
              position: "relative",
              flexWrap: "wrap",
              display: "flex",
              alignItems: "center",
              gap: "2cqw",
            }}
          >
            {labels.slice(0, n + 1).map((v, i) =>
              n > 3 && i === 1 ? (
                <React.Fragment key="menu">
                  <span aria-hidden>/</span>
                  <button
                    aria-label={t("中间层级", "Intermediate folders")}
                    aria-expanded={expanded}
                    ref={more}
                    onClick={() => {
                      expand(!expanded);
                      if (!expanded)
                        requestAnimationFrame(() =>
                          nav.current
                            ?.querySelector<HTMLButtonElement>(
                              "[data-ancestor]",
                            )
                            ?.focus({ preventScroll: true }),
                        );
                    }}
                  >
                    …
                  </button>
                  {expanded && (
                    <div
                      className="ancestor-list"
                      style={{
                        position: "absolute",
                        left: 0,
                        top: "100%",
                        background: bg,
                        boxShadow: "0 2cqw 8cqw #0002",
                        zIndex: 2,
                        width: "62cqw",
                        maxHeight: "37cqw",
                        overflowY: "auto",
                        overscrollBehavior: "contain",
                        padding: "2cqw",
                      }}
                    >
                      {labels.slice(1, n - 1).map((v, j) => (
                        <button
                          key={j}
                          data-ancestor={j + 1}
                          style={{
                            display: "block",
                            width: "100%",
                            textAlign: "left",
                            padding: "2cqw 3cqw",
                          }}
                          onClick={() => go(j + 1)}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  )}
                </React.Fragment>
              ) : n > 3 && i > 1 && i < n - 1 ? null : (
                <React.Fragment key={i}>
                  {i > 0 && (
                    <span aria-hidden style={{ color: dim }}>
                      /
                    </span>
                  )}
                  {i === n ? (
                    <strong aria-current="page">{v}</strong>
                  ) : (
                    <button
                      style={{ color: dim, paddingBlock: "2cqw" }}
                      onClick={() => go(i)}
                    >
                      {v}
                    </button>
                  )}
                </React.Fragment>
              ),
            )}
          </nav>
          <div key={n} className="rm-reveal" style={{ marginTop: "7cqw" }}>
            <div tabIndex={-1} ref={head} className="rm-h">
              {labels[n]}
            </div>
            <button
              style={{
                ...row,
                width: "100%",
                marginTop: "3cqw",
                paddingBlock: "2cqw",
              }}
              onClick={() => go(n === labels.length - 1 ? n - 1 : n + 1)}
            >
              {n === labels.length - 1
                ? t("返回上级", "Go back")
                : labels[n + 1]}
              <span aria-hidden>{n === labels.length - 1 ? "←" : "→"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
