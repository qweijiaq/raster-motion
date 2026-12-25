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
  const ms = reducedMotion
    ? 0
    : Math.max(120, Math.round(duration / speedScale));

  const [active, setActive] = useState(0);
  const [peek, setPeek] = useState<number | null>(null);

  return (
    <div
      className="rm-ic2"
      data-craft="index-cards"
      data-still={reducedMotion}
      data-dark={dark}
      style={{ "--ic2-ms": ms + "ms" } as React.CSSProperties}
      onPointerLeave={() => setPeek(null)}
    >
      <style>{`
        .rm-ic2{container-type:inline-size;width:100%;aspect-ratio:4/3;background:#F4F4F5;color:#18181B;display:flex;align-items:flex-end;justify-content:center;padding:6cqw 7cqw 6cqw;overflow:hidden;position:relative;user-select:none;-webkit-user-select:none;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,"PingFang SC",sans-serif;font-variant-numeric:tabular-nums}
        .rm-ic2[data-dark="true"],[data-theme="dark"] .rm-ic2{background:#111112;color:#F4F4F5}
        .rm-ic2 *{box-sizing:border-box}
        .ic2-deck{position:relative;width:74cqw;height:52cqw}
        .ic2-card{position:absolute;inset:auto 0 0 0;height:40cqw;border-radius:3cqw;display:flex;flex-direction:column;justify-content:space-between;padding:4.6cqw 5cqw 4.2cqw;transform-origin:50% 100%;transition:transform var(--ic2-ms) var(--settle),box-shadow var(--ic2-ms) var(--settle),opacity var(--ic2-ms) ease}
        :is(.rm-ic2[data-dark="true"],[data-theme="dark"] .rm-ic2) .ic2-card{background:#1E1E21!important;color:#F4F4F5!important;border-color:rgba(255,255,255,.1)!important}
        .ic2-tab{appearance:none;position:absolute;top:-7.6cqw;height:8.2cqw;width:16.2cqw;border-radius:1.8cqw 1.8cqw 0 0;border-bottom:0;font:inherit;font-size:2.84cqw;font-weight:560;display:flex;align-items:center;justify-content:center;gap:.9cqw;cursor:pointer;transition:color 180ms ease}
        :is(.rm-ic2[data-dark="true"],[data-theme="dark"] .rm-ic2) .ic2-tab{background:#1E1E21!important;color:#F4F4F5!important;border-color:rgba(255,255,255,.1)!important}
        .ic2-tab span{font-size:2.52cqw;color:var(--sub);font-weight:500}
        .ic2-no{font-size:2.72cqw;font-weight:560;letter-spacing:.08em;color:#8E8E93}
        .ic2-title{font-size:4.9cqw;font-weight:650;letter-spacing:-.035em;line-height:1.1;margin-top:1cqw}
        .ic2-body{font-size:3.13cqw;line-height:1.58;color:#71717A;max-width:52cqw}
        :is(.rm-ic2[data-dark="true"],[data-theme="dark"] .rm-ic2) .ic2-body{color:#A1A1AA}
        .ic2-rule{height:2px;width:6.4cqw;border-radius:99px;background:#18181B;opacity:.18}
        :is(.rm-ic2[data-dark="true"],[data-theme="dark"] .rm-ic2) .ic2-rule{background:#FFFFFF;opacity:.22}
        @media(prefers-reduced-motion:reduce){.rm-ic2 *{transition:none!important}}
      `}</style>

      <div
        className="ic2-deck"
        role="tablist"
        aria-label={cn ? "索引卡片" : "Index cards"}
      >
        {CARDS.map((card, i) => {
          const isFront = i === active;
          const depthRank = isFront
            ? 0
            : (i - active + CARDS.length) % CARDS.length;
          const isPeeked = peek === i && !isFront;
          const y = isFront
            ? 0
            : -depthRank * spread * 0.56 - (isPeeked ? 2.6 : 0);
          const scale = isFront ? 1 : Math.max(0.86, 1 - depthRank * 0.036);
          const cardBg = dark
            ? ["#1E1E20", "#222225", "#262629", "#2B2B2E"][i]
            : ["#FFFFFF", "#FBFBFC", "#F6F6F7", "#F1F1F3"][i];
          const tabLeft = i * 18.8 + "cqw";

          return (
            <div
              key={card.id}
              className="ic2-card"
              style={{
                zIndex: isFront ? 20 : 10 - depthRank,
                background: cardBg,
                color: dark ? "#F4F4F5" : "#18181B",
                transform: `translateY(${y}cqw) scale(${scale})`,
                boxShadow: isFront
                  ? dark
                    ? "0 2.4cqw 5cqw -1.4cqw rgba(0,0,0,.6)"
                    : "0 2.2cqw 4.8cqw -1.4cqw rgba(0,0,0,.13), 0 .3cqw 1cqw rgba(0,0,0,.04)"
                  : dark
                    ? "0 1cqw 2cqw -0.8cqw rgba(0,0,0,.4)"
                    : "0 .8cqw 2cqw -0.8cqw rgba(0,0,0,.07)",
              }}
            >
              <button
                type="button"
                role="tab"
                aria-selected={isFront}
                className="ic2-tab"
                style={{
                  left: tabLeft,
                  background: cardBg,
                  color: isFront
                    ? dark
                      ? "#FFFFFF"
                      : "#18181B"
                    : dark
                      ? "#A1A1AA"
                      : "#71717A",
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
                    e.currentTarget
                      .closest(".ic2-deck")
                      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
                      [next]?.focus();
                  } else if (e.key === "ArrowLeft") {
                    e.preventDefault();
                    const prev = (i + CARDS.length - 1) % CARDS.length;
                    setActive(prev);
                    e.currentTarget
                      .closest(".ic2-deck")
                      ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
                      [prev]?.focus();
                  }
                }}
              >
                <span>{card.no}</span>
                {card.tab[lang]}
              </button>

              <div>
                <div className="ic2-no">
                  {card.no} / 0{CARDS.length}
                </div>
                <div className="ic2-title">{card.title[lang]}</div>
              </div>
              <div className="ic2-body">{card.body[lang]}</div>
              <div className="ic2-rule" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
