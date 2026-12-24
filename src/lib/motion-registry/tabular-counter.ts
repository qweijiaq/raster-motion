import type { MotionCase } from "./types";

export const tabularCounterCase: MotionCase = {
  id: "DATA-02",
  slug: "tabular-counter",
  version: 1,
  driver: "time",
  category: "data",
  title: { en: "Rolling Numbers", zh: "数字滚动" },
  homeTriggerHint: { en: "Switch quarters", zh: "切换季度" },
  taskPrompt: {
    en: "Roll tabular numeric digits vertically into place with zero horizontal jitter.",
    zh: "开启等宽数字后逐位垂直滚落落定，各位递增微延迟且绝不横向抖动。",
  },
  summary: {
    en: "Each digit sits inside its own clipped 0–9 CSS strip so numbers transition with mechanical clarity and aligned baselines.",
    zh: "每位数字独立置于 0–9 裁切轨道中，靠纯 CSS transform 实现精密机械滚落。",
  },
  scenes: [
    {
      id: "kpi",
      label: { en: "Revenue", zh: "季度收入" },
      description: {
        en: "Switch between Q1, Q2, and Q3 catalog figures cleanly.",
        zh: "在三个季度的档案数据之间切换滚落。",
      },
    },
    {
      id: "edition",
      label: { en: "Print runs", zh: "出版物印数" },
      description: {
        en: "Compare monograph print counts and archive page totals.",
        zh: "切换不同专著版本的印数与总页码。",
      },
    },
  ],
  params: [
    {
      key: "duration",
      label: { en: "Roll duration", zh: "滚落时长" },
      description: {
        en: "Duration for each digit reel to settle onto its target numeral.",
        zh: "单个数字轨道滚动落位所需的时长。",
      },
      unit: "ms",
      min: 220,
      max: 600,
      step: 20,
      defaultValue: 380,
    },
    {
      key: "digitStagger",
      label: { en: "Digit stagger", zh: "逐位延迟" },
      description: {
        en: "Delay offset between adjacent digit columns from left to right.",
        zh: "从左到右相邻数字列之间的启动延迟。",
      },
      unit: "ms",
      min: 20,
      max: 80,
      step: 10,
      defaultValue: 40,
    },
  ],
  behavior: {
    whenToUse: {
      en: [
        "KPI cards, pricing switches, edition counters, and version summaries.",
        "Values that update on user action rather than streaming every millisecond.",
      ],
      zh: [
        "核心指标 KPI、定价周期切换、版本编号与统计汇总。",
        "由用户主动切换触发的数值更新场景。",
      ],
    },
    whenToAvoid: {
      en: [
        "High-frequency stock tickers updating multiple times per second.",
        "Dense financial tables where continuous rolling hurts scan accuracy.",
      ],
      zh: [
        "每秒高频刷新多次的实时行情数字。",
        "需要快速横向核对的密集财务报表。",
      ],
    },
    reducedMotion: {
      en: "Swaps displayed digits immediately with no vertical strip transition.",
      zh: "开启「减少动态效果」时直接替换目标数字，不做垂直滚落。",
    },
  },
  checks: {
    en: [
      "Verify tabular-nums prevents horizontal width jitter between 1 and 8.",
      "Screen readers announce the target number once, not the hidden 0–9 reel.",
      "Rapidly switching presets lands cleanly on the latest number.",
    ],
    zh: [
      "确认开启 font-variant-numeric: tabular-nums，数字 1 与 8 之间零横向抖动。",
      "辅助技术只朗读目标数字一次，不朗读隐藏的 0–9 轨道。",
      "快速切换预设时最终准确停在最新数值。",
    ],
  },
  buildPrompt: ({ lang, scope, params }) => {
    const dur = params.duration ?? 380;
    const stag = params.digitStagger ?? 40;
    if (lang === "zh") {
      const styleBlock =
        scope === "swiss-style"
          ? "\n\n样式范围（完整瑞士风格，仅限此组件）：粗体等宽数字、单位与基线对齐、以留白分组。"
          : "";
      return `请在当前数值组件上实现等宽数字机械滚落。保留原有字体、配色与数据。

必须启用 font-variant-numeric: tabular-nums 防止横向抖动。每位数字放入 overflow: hidden 的行高裁切框内，内部纵排 0–9 轨道通过 CSS transform: translateY(calc(var(--digit) * -1em)) 滚动到位。单列时长 ${dur} ms，相邻列延迟 ${stag} ms，缓动 cubic-bezier(0.22, 1, 0.36, 1)。

容器保留完整 aria-label 语义，内部 0–9 轨道设 aria-hidden="true"。优先用原生 HTML + CSS transition 实现，不要引入动画库。开启减少动态效果时即时切换数值。不要额外引入弹性过冲、投影或模糊过渡。${styleBlock}`;
    }
    const styleBlockEn =
      scope === "swiss-style"
        ? "\n\nOptional Swiss style (this component only): bold tabular numerals aligned with their units on a shared baseline."
        : "";
    return `Implement a mechanical tabular counter roll on the existing numeric display. Keep project fonts, colors, and data intact.

Enable font-variant-numeric: tabular-nums to prevent horizontal jitter. Wrap each digit in an overflow-hidden 1em clipping window containing a vertical 0–9 strip animated via transform: translateY(calc(var(--digit) * -1em)). Use duration ${dur} ms, stagger ${stag} ms per column, and easing cubic-bezier(0.22, 1, 0.36, 1).

Keep an accessible aria-label on the container while marking the 0–9 strips aria-hidden="true". Prefer pure HTML + CSS transitions without animation libraries. Swap immediately under prefers-reduced-motion: reduce. Do not add bouncy overshoot, drop shadows, or blur transitions.${styleBlockEn}`;
  },
  buildCode: ({ params }) => {
    const dur = params.duration ?? 380;
    const stag = params.digitStagger ?? 40;
    return `/* Pure CSS — Tabular Counter Roll (DATA-02) */
.counter-digit-window {
  display: inline-block;
  height: 1.05em;
  line-height: 1.05em;
  overflow: hidden;
  font-variant-numeric: tabular-nums;
}

.counter-reel {
  display: flex;
  flex-direction: column;
  transform: translateY(calc(var(--digit, 0) * -1.05em));
  transition: transform ${dur}ms cubic-bezier(0.22, 1, 0.36, 1);
  transition-delay: calc(var(--col, 0) * ${stag}ms);
}

@media (prefers-reduced-motion: reduce) {
  .counter-reel { transition: none; }
}`;
  },
};
