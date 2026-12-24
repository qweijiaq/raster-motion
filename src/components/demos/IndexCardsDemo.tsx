"use client";
import React, { useState } from "react";

const CARDS = [
  {
    id: "grid",
    no: "01",
    tab: { zh: "网格", en: "Grid" },
    title: { zh: "模块化网格", en: "Modular Grid" },
    body: {
      zh: "先确立栏宽、行距与装订边距，再把信息落进稳定的节奏里。",
      en: "Define column rhythm and margins before placing content.",
    },
    accent: "#C43419",
  },
  {
    id: "rhythm",
    no: "02",
    tab: { zh: "节奏", en: "Rhythm" },
    title: { zh: "轻重与停顿", en: "Weight & Pause" },
    body: {
      zh: "高频动作轻脆直达，跨越层级的切换才赋予完整的重量感。",
      en: "Keep frequent actions crisp; reserve ceremony for shifts in level.",
    },
    accent: "#2D3A4B",
  },
  {
    id: "ratio",
    no: "03",
    tab: { zh: "比例", en: "Ratio" },
    title: { zh: "不对称平衡", en: "Asymmetric Scale" },
    body: {
      zh: "用字重与面积差建立视觉层级，无需靠堆砌颜色和边框。",
      en: "Contrast scale and weight instead of adding noisy borders.",
    },
    accent: "#9E5B24",
  },
  {
    id: "space",
    no: "04",
    tab: { zh: "留白", en: "Space" },
    title: { zh: "呼吸与秩序", en: "Negative Space" },
    body: {
      zh: "留白不是空余，而是让眼睛自然分辨亲密关系与阅读顺序。",
      en: "White space lets the eye read grouping and sequence at once.",
    },
    accent: "#2F5E4E",
  },
] as const;

export function IndexCardsDemo({
  lang = "zh",
  sceneId = "paper",
  duration = 440,
  spread = 7,
  speedScale = 1,
  reducedMotion = false,
}: {
  lang?: "en" | "zh";
  sceneId?: string;
  duration?: number;
  spread?: number;
  speedScale?: number;
  reducedMotion?: boolean;
}) {
  const cn = lang === "zh";
  const dark = sceneId === "monolith";
  const ms = reducedMotion ? 0 : Math.max(120, Math.round(duration / speedScale));

  const [active, setActive] = useState(0);
  const [peek, setPeek] = useState<number | null>(null);

  return (
    <div
      className="rm-ic"
      data-dark={dark}
      style={{ "--ic-ms": ms + "ms" } as React.CSSProperties}
      onPointerLeave={() => setPeek(null)}
    >
      <style>{`
        .rm-ic{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#ECEBE6;color:#171716;display:flex;align-items:flex-end;justify-content:center;padding:6cqw 6cqw 4.5cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:"Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-ic[data-dark="true"]{background:#141413;color:#f2f0ea}
        .rm-ic *{box-sizing:border-box}
        .ic-deck{position:relative;width:78cqw;height:56cqw}
        .ic-card{position:absolute;inset:auto 0 0 0;height:44cqw;border-radius:1.4cqw;display:flex;flex-direction:column;justify-content:space-between;padding:4.6cqw 5cqw 4.2cqw;transform-origin:50% 100%;border:1px solid #00000018;transition:transform var(--ic-ms) cubic-bezier(.22,1,.36,1),box-shadow var(--ic-ms) cubic-bezier(.22,1,.36,1),filter var(--ic-ms) ease}
        .rm-ic[data-dark="true"] .ic-card{border-color:#ffffff18}
        .ic-tab{appearance:none;position:absolute;top:-6.6cqw;height:7.2cqw;width:17.5cqw;border-radius:1.1cqw 1.1cqw 0 0;border:1px solid #00000018;border-bottom:0;font:inherit;font-size:2.45cqw;font-weight:600;display:flex;align-items:center;justify-content:center;gap:1cqw;cursor:pointer;transition:color 180ms ease}
        .rm-ic[data-dark="true"] .ic-tab{border-color:#ffffff18}
        .ic-tab span{font-size:2cqw;opacity:.62;font-weight:500}
        .ic-no{font-size:2.4cqw;font-weight:700;letter-spacing:.1em}
        .ic-title{font-size:5.6cqw;font-weight:700;letter-spacing:-.04em;line-height:1.1;margin-top:1.2cqw}
        .ic-body{font-size:2.85cqw;line-height:1.55;opacity:.76;max-width:56cqw}
        .ic-rule{height:2px;width:9cqw;border-radius:2px}
        @media(prefers-reduced-motion:reduce){.rm-ic *{transition:none!important}}
      `}</style>

      <div className="ic-deck" role="tablist" aria-label={cn ? "索引卡片" : "Index cards"}>
        {CARDS.map((card, i) => {
          const isFront = i === active;
          const depthRank = isFront
            ? 0
            : (i - active + CARDS.length) % CARDS.length;
          const isPeeked = peek === i && !isFront;
          const y = isFront
            ? 0
            : -depthRank * spread * 0.62 - (isPeeked ? 3.2 : 0);
          const scale = isFront ? 1 : Math.max(0.84, 1 - depthRank * 0.042);
          const cardBg = dark
            ? ["#232322", "#262625", "#292927", "#2c2c2a"][i]
            : ["#FFFFFF", "#F8F6F1", "#F2EFE8", "#ECE8DE"][i];
          const tabLeft = i * 19.8 + "cqw";

          return (
            <div
              key={card.id}
              className="ic-card"
              style={{
                zIndex: isFront ? 20 : 10 - depthRank,
                background: cardBg,
                color: dark ? "#F4F3EE" : "#171716",
                transform: `translateY(${y}cqw) scale(${scale})`,
                boxShadow: isFront
                  ? "0 3cqw 5.5cqw -1.6cqw #0000003d, 0 .5cqw 1cqw #0000001a"
                  : `0 ${1 + depthRank * 0.5}cqw ${2 + depthRank}cqw -1cqw #00000028`,
                filter: isFront
                  ? "brightness(1)"
                  : isPeeked
                    ? "brightness(.98)"
                    : `brightness(${Math.max(0.86, 1 - depthRank * 0.04)})`,
              }}
            >
              <button
                type="button"
                role="tab"
                aria-selected={isFront}
                className="ic-tab"
                style={{
                  left: tabLeft,
                  background: cardBg,
                  color: isFront ? card.accent : dark ? "#d8d6d0" : "#3a3a38",
                }}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setPeek(i);
                }}
                onClick={() => {
                  setActive(i);
                  setPeek(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowRight") {
                    e.preventDefault();
                    const next = (i + 1) % CARDS.length;
                    setActive(next);
                    (
                      e.currentTarget
                        .closest(".ic-deck")
                        ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
                        [next]
                    )?.focus();
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    const prev = (i + CARDS.length - 1) % CARDS.length;
                    setActive(prev);
                    (
                      e.currentTarget
                        .closest(".ic-deck")
                        ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
                        [prev]
                    )?.focus();
                  }
                }}
              >
                <span>{card.no}</span>
                {card.tab[lang]}
              </button>

              <div>
                <div className="ic-no" style={{ color: card.accent }}>
                  {card.no} / 0{CARDS.length}
                </div>
                <div className="ic-title">{card.title[lang]}</div>
              </div>
              <div className="ic-body">{card.body[lang]}</div>
              <div className="ic-rule" style={{ background: card.accent }} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
