"use client";
import { PrintPlate } from "../PrintPlate";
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
  const [n, N] = useState(0);
  const [dir, orient] = useState(0);
  function navigate(to: number) {
    if (to !== n) {
      orient(Math.sign(to - n));
      N(to);
    }
  }

  const labels =
    sceneId === "stress"
      ? (cn
          ? "概览 作者 版本 目录 出版记录 出版社 编者序 译后记 内容简介 书评 装帧 纸张 封面 版式 印刷 印数 发行 馆藏 补遗 勘误 参考文献 术语表 附录 索引"
          : "Overview Author Edition Contents Publication Publisher Preface Afterword Synopsis Reviews Binding Paper Cover Design Printing Circulation Distribution Libraries Addenda Errata References Glossary Appendix Index"
        ).split(" ")
      : cn
        ? ["概览", "作者", "版本"]
        : ["Overview", "Author", "Edition"];
  const books = cn
    ? [
        "纸上花园",
        "林川",
        "初版",
        "八章，两篇附录",
        "2024 年初版",
        "白纸出版社",
        "关于一座花园",
        "重读旧稿",
        "植物与书页",
        "读者来信",
        "裸脊锁线",
        "象牙白",
        "叶脉拓印",
        "双栏",
        "双色",
        "3,000 册",
        "春季发行",
        "馆藏记录",
        "手稿两页",
        "第二次印刷",
        "文献十二篇",
        "名词注释",
        "栽种手记",
        "植物索引",
      ]
    : [
        "Paper garden",
        "Lin Chuan",
        "First edition",
        "Eight chapters",
        "First published in 2024",
        "Paper Press",
        "A garden",
        "Revisiting a draft",
        "Plants and pages",
        "Letters",
        "Sewn",
        "Ivory",
        "Leaf print",
        "Two columns",
        "Duotone",
        "3,000 copies",
        "Spring",
        "Collections",
        "Two pages",
        "Second printing",
        "12 works",
        "Terms",
        "Notes",
        "Plant index",
      ];
  const rail = useRef<HTMLDivElement>(null),
    marker = useRef<HTMLSpanElement>(null);
  React.useLayoutEffect(() => {
    const bar = rail.current!,
      mark = marker.current!;
    const selected = bar.querySelector<HTMLElement>("[aria-selected=true]")!;
    const sync = () => {
      mark.style.width = selected.offsetWidth + "px";
      mark.style.transform = "translateX(" + selected.offsetLeft + "px)";
      if (
        selected.offsetLeft < bar.scrollLeft ||
        selected.offsetLeft + selected.offsetWidth >
          bar.scrollLeft + bar.clientWidth
      )
        bar.scrollLeft =
          selected.offsetLeft - (bar.clientWidth - selected.offsetWidth) / 2;
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(bar);
    ro.observe(selected);
    return () => ro.disconnect();
  }, [n, lang, sceneId]);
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
    "--flow": "cubic-bezier(.32,.72,0,1)",
    "--gap": "2cqw",
  } as React.CSSProperties;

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
        data-study="standard-tabs"
        data-folio="dials"
        data-mono={alt}
        data-state={n}
        data-nav={dir > 0 ? "in" : dir < 0 ? "out" : undefined}
        style={css}
      >
        {/* standalone field skin */}
        <div style={{ width: "79%", fontSize: "3.8cqw" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1.8cqw" }}>
            {labels.length > 4 && (
              <button
                aria-label={t("上一栏", "Previous tab")}
                disabled={!n}
                onClick={() => navigate(n - 1)}
                style={{
                  flex: "none",
                  width: "6cqw",
                  height: "10cqw",
                  textAlign: "center",
                }}
              >
                ←
              </button>
            )}
            <div
              ref={rail}
              role="tablist"
              aria-label={t("书目", "Catalog")}
              style={{
                ...row,
                gap: 0,
                minWidth: 0,
                flex: 1,
                overflowX: "auto",
                overscrollBehaviorX: "contain",
                position: "relative",
                background: "var(--rm-panel)",
              }}
            >
              <span
                ref={marker}
                aria-hidden
                style={{
                  left: 0,
                  position: "absolute",

                  insetBlock: 0,
                  background: ink,

                  transition:
                    "transform var(--dur) cubic-bezier(.22,1,.36,1), width var(--dur) cubic-bezier(.22,1,.36,1)",
                }}
              />
              {labels.map((v, i) => (
                <button
                  key={i}
                  role="tab"
                  id={id + i}
                  aria-controls={id}
                  aria-selected={n === i}
                  tabIndex={n === i ? 0 : -1}
                  onClick={() => navigate(i)}
                  style={{
                    position: "relative",
                    textAlign: "center",
                    flex: labels.length > 4 ? "1 0 auto" : "1 0 0",
                    paddingInline: labels.length > 4 ? "3.4cqw" : 0,
                    whiteSpace: "nowrap",
                    height: "11cqw",
                    color: n === i ? bg : ink,
                  }}
                  onKeyDown={(e) => {
                    const j = (
                      {
                        ArrowLeft: (i + labels.length - 1) % labels.length,
                        ArrowRight: (i + 1) % labels.length,
                        Home: 0,
                        End: labels.length - 1,
                      } as Record<string, number>
                    )[e.key];
                    if (j !== undefined) {
                      e.preventDefault();
                      navigate(j);
                      focus(
                        e.currentTarget.parentElement?.querySelectorAll(
                          "button",
                        )[j],
                      );
                    }
                  }}
                >
                  {v}
                </button>
              ))}
            </div>
            {labels.length > 4 && (
              <button
                aria-label={t("下一栏", "Next tab")}
                disabled={n === labels.length - 1}
                onClick={() => navigate(n + 1)}
                style={{
                  flex: "none",
                  width: "6cqw",
                  height: "10cqw",
                  textAlign: "center",
                }}
              >
                →
              </button>
            )}
          </div>
          <div
            tabIndex={0}
            role="tabpanel"
            id={id}
            aria-labelledby={id + n}
            style={{
              paddingTop: "7cqw",
              display: "flex",
              alignItems: "center",
              gap: "6cqw",
            }}
          >
            <div
              aria-hidden
              style={{
                width: "24cqw",
                flexShrink: 0,
                boxShadow: "var(--elevation)",
                transform: "rotate(" + (-4 + (n % 3) * 3) + "deg)",
                transition: "transform " + flow,
              }}
            >
              <PrintPlate mono={alt} index={5} />
            </div>
            <div key={n} className="rm-h rm-reveal">
              {books[n] ?? labels[n]}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
