import type { MotionCase } from "./types";

export const typographicInversionCase: MotionCase = {
  id: "TYPE-02",
  slug: "typographic-inversion",
  version: 1,
  driver: "time",
  category: "typography",
  title: { en: "Index Preview", zh: "目录预览" },
  homeTriggerHint: { en: "Move between titles", zh: "切换目录条目" },
  taskPrompt: {
    en: "Wipe a dark curtain upward across the active row while hard-clipping the linked artwork plate beside it.",
    zh: "悬停行时炭黑幕布从底向上擦过，右侧同步硬切揭示对应作品图。",
  },
  summary: {
    en: "Zero-shadow editorial index interaction pairing curtain inversion with a clipped preview plate.",
    zh: "不靠阴影与圆角，用干脆的幕布反色联动右侧作品图硬切揭示。",
  },
  scenes: [
    {
      id: "index",
      label: { en: "Architecture", zh: "建筑目录" },
      description: {
        en: "Curtain inversion synced to architectural plates.",
        zh: "幕布反色联动建筑摄影图版。",
      },
    },
    {
      id: "books",
      label: { en: "Publications", zh: "书展目录" },
      description: {
        en: "Curtain inversion synced to monograph covers.",
        zh: "幕布反色联动专著封面。",
      },
    },
  ],
  params: [
    {
      key: "duration",
      label: { en: "Inversion speed", zh: "反色时长" },
      description: {
        en: "Duration for foreground/background inversion and horizontal shift.",
        zh: "背景反色与编号横向位移的过渡时间。",
      },
      unit: "ms",
      min: 80,
      max: 240,
      step: 10,
      defaultValue: 130,
    },
    {
      key: "shift",
      label: { en: "Index shift", zh: "编号位移" },
      description: {
        en: "Horizontal translation of the row index and arrow on hover/focus.",
        zh: "悬停/聚焦时左侧编号与右侧箭头横向移动的距离。",
      },
      unit: "px",
      min: 4,
      max: 16,
      step: 2,
      defaultValue: 8,
    },
  ],
  behavior: {
    whenToUse: {
      en: [
        "Text-first article indexes, changelogs, navigation menus, and event agendas.",
        "High-contrast editorial lists where thumbnails would add visual noise.",
      ],
      zh: [
        "文字为主的文章目录、更新日志、导航菜单与日程表。",
        "希望克制呈现、避免堆砌缩略图的高对比索引列表。",
      ],
    },
    whenToAvoid: {
      en: [
        "Rows filled with colorful avatars, thumbnails, or nested action menus.",
        "Touch-only lists where hover cannot fire (pair with active/focus feedback).",
      ],
      zh: [
        "已包含大量彩色图片、头像或复杂操作按钮的列表行。",
        "纯触屏列表需配合点击态反馈。",
      ],
    },
    reducedMotion: {
      en: "Contrast inversion still signals active rows clearly, with horizontal translation disabled.",
      zh: "保留清晰的反色高亮以传达选中状态，仅禁用横向位移动画。",
    },
  },
  checks: {
    en: [
      "Verify inverted text meets strong contrast in both paper and dark themes.",
      "Keyboard Tab navigation triggers the exact same inversion as mouse hover.",
      "Confirm moving rapidly across rows causes zero layout shift.",
    ],
    zh: [
      "检查浅色与深色主题下反色文字的对比度均清晰锐利。",
      "使用键盘 Tab 聚焦时触发与悬停一致的反色状态。",
      "快速滑过整列时无任何布局抖动。",
    ],
  },
  buildPrompt: ({ lang, scope, params }) => {
    const dur = params.duration ?? 130;
    const shift = params.shift ?? 8;
    if (lang === "zh") {
      const styleBlock =
        scope === "swiss-style"
          ? "\n\n样式范围（完整瑞士风格，仅限此列表组件）：以行距分组、等宽数字编号、零圆角无阴影。"
          : "";
      return `请在当前索引列表上实现排版瞬间反色交互。保留原有链接、路由与数据结构。

悬停或键盘聚焦（:hover / :focus-visible）列表行时，在 ${dur} ms（cubic-bezier(0.22, 1, 0.36, 1)）内完成前景与背景色高对比反转，左侧编号与右侧箭头同步横移 ${shift} px。仅使用纯 HTML + CSS 实现，不要依赖 JS 或动画库。

开启减少动态效果时保留反色态但去掉位移。不要额外引入弹性过冲、投影或模糊过渡。${styleBlock}`;
    }
    const styleBlockEn =
      scope === "swiss-style"
        ? "\n\nOptional Swiss style (this list only): spaced rows, tabular index numerals, zero rounding or shadows."
        : "";
    return `Implement crisp typographic inversion on the existing index list. Keep links, routing, and data intact.

On :hover or :focus-visible, invert foreground and background colors over ${dur} ms (cubic-bezier(0.22, 1, 0.36, 1)) while nudging the row index and arrow horizontally by ${shift} px. Build purely with native HTML + CSS—no JS required.

Under prefers-reduced-motion: reduce, keep the color inversion and remove translation. Do not add bouncy overshoot, drop shadows, or blur transitions.${styleBlockEn}`;
  },
  buildCode: ({ params }) => {
    const dur = params.duration ?? 130;
    const shift = params.shift ?? 8;
    return `/* Pure CSS — Typographic Inversion (TYPE-02) */
.inv-row {
  display: grid;
  grid-template-columns: 56px 1fr auto;
  align-items: center;
  padding: 14px 12px;
  background: transparent;
  color: var(--ink-primary);
  transition:
    background-color ${dur}ms cubic-bezier(0.22, 1, 0.36, 1),
    color ${dur}ms cubic-bezier(0.22, 1, 0.36, 1);
}

.inv-row:hover,
.inv-row:focus-visible {
  background: var(--ink-primary);
  color: var(--bg-surface);
}

.inv-shift {
  transition: transform ${dur}ms cubic-bezier(0.22, 1, 0.36, 1);
}

.inv-row:hover .inv-shift,
.inv-row:focus-visible .inv-shift {
  transform: translateX(${shift}px);
}

@media (prefers-reduced-motion: reduce) {
  .inv-shift { transform: none !important; transition: none; }
}`;
  },
};
