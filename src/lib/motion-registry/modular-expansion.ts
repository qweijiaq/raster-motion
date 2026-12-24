import type { MotionCase } from "./types";

export const modularExpansionCase: MotionCase = {
  id: "GRID-02",
  slug: "modular-expansion",
  version: 1,
  driver: "time",
  category: "grid",
  title: { en: "Expanding Panels", zh: "分栏展开" },
  homeTriggerHint: { en: "Select a panel", zh: "点击任意一栏" },
  taskPrompt: {
    en: "Expand one column within a fixed-width grid while neighboring columns yield space smoothly.",
    zh: "在固定总宽的网格内展开一栏，其余栏等比让出空间且总宽不变。",
  },
  summary: {
    en: "One focal column expands to a chosen share of available width; activating it again collapses back to equal columns.",
    zh: "激活某栏后按比例向相邻区域展开，重复激活收起，快速切换时从当前状态接管。",
  },
  scenes: [
    {
      id: "architecture",
      label: { en: "Architecture", zh: "建筑图鉴" },
      description: {
        en: "Full-bleed architectural plates expanding smoothly across the row.",
        zh: "全出血建筑图版丝滑滑门展开。",
      },
    },
    {
      id: "books",
      label: { en: "Book editions", zh: "书展画册" },
      description: {
        en: "Modernist book covers expanding with calm image scale settle.",
        zh: "现代主义书籍封面展开与微距收束。",
      },
    },
  ],
  params: [
    {
      key: "expandRatio",
      label: { en: "Active column width", zh: "展开占比" },
      description: {
        en: "Percentage of available grid width claimed by the active column.",
        zh: "展开栏占可用总宽度的百分比，其余栏均分剩余空间。",
      },
      unit: "%",
      min: 45,
      max: 70,
      step: 1,
      defaultValue: 56,
    },
    {
      key: "duration",
      label: { en: "Transition duration", zh: "展开时长" },
      description: {
        en: "Duration of the column flex interpolation when toggling or switching.",
        zh: "切换或收起时各栏宽度插值所需的时长。",
      },
      unit: "ms",
      min: 140,
      max: 400,
      step: 20,
      defaultValue: 240,
    },
  ],
  behavior: {
    whenToUse: {
      en: [
        "Small sets of 3-4 parallel items where one item deserves temporary focus.",
        "Editorial project indexes or concise product feature comparisons.",
        "Layouts where total container width must stay locked with no horizontal overflow.",
      ],
      zh: [
        "3–4 个并列项目，需要临时放大查看其中一项的细节。",
        "建筑/设计项目索引或精简的产品功能对比。",
        "必须锁定总宽、不允许出现横向滚动条的网格区域。",
      ],
    },
    whenToAvoid: {
      en: [
        "Dense data tables where users compare numeric values across columns simultaneously.",
        "Narrow mobile screens where inactive columns become too thin to read (switch to vertical stack).",
        "Sets with more than five items competing in one horizontal row.",
      ],
      zh: [
        "需要逐列横向比对数值的密集数据表格。",
        "移动端窄屏或非激活栏窄到无法显示标题时（应降级为纵向展开）。",
        "同一行超过 5 个并列项目的场景。",
      ],
    },
    reducedMotion: {
      en: "With prefers-reduced-motion: reduce enabled, column proportions switch instantaneously without transition.",
      zh: "开启「减少动态效果」时，各栏比例立即切换，不执行过渡动画。",
    },
  },
  checks: {
    en: [
      "Click three columns rapidly in sequence; the final selected column stays expanded cleanly.",
      "Total grid width remains constant throughout the transition with zero horizontal scrollbar.",
      "When collapsing an open panel while focus is inside it, return focus to its trigger button.",
      "Resize to a narrow viewport and verify the layout switches to vertical expansion cleanly.",
      "Confirm prefers-reduced-motion: reduce swaps column widths instantly.",
    ],
    zh: [
      "快速连续切换三栏后，最终选中的项目保持展开，无卡死或回跳。",
      "整个过渡期间总宽严格稳定，无横向滚动条。",
      "收起时若焦点在展开内容内部，确保焦点回到对应触发器。",
      "缩小到窄屏时验证是否自动降级为纵向展开。",
      "验证「减少动态效果」下直接切换布局。",
    ],
  },
  buildPrompt: ({ lang, scope, params }) => {
    const ratio = params.expandRatio ?? 56;
    const duration = params.duration ?? 240;
    const restEach = Number(((100 - ratio) / 2).toFixed(1));

    if (lang === "zh") {
      const styleBlock =
        scope === "swiss-style"
          ? `\n\n样式范围（完整瑞士风格，仅限此网格组件）：\n- 严格直角画布，靠留白和字重区分标题与详情。\n- 激活态使用高对比度底色标识，不使用彩色阴影。`
          : "";
      return `请在当前页面的并列网格组件上实现模块化展开。保留项目已有字体、配色、文案和数据结构。

桌面端固定总宽：点击或按 Enter/Space 激活任一栏后，该栏占可用宽度的 ${ratio}%，其余两栏均分剩余空间（各约 ${restEach}%）。过渡时长 ${duration} ms，缓动为 cubic-bezier(0.22, 1, 0.36, 1)。再次激活同一栏时收起回等宽状态。快速切换目标时必须从当前可见比例平滑接管，不能等待上一段播完。

窄屏或剩余列宽不足以完整显示标题时，自动切换为纵向堆叠展开。展开期间总宽保持不变，不产生横向滚动。收起时若焦点在内部内容中，将焦点退回对应触发按钮。开启减少动态效果时立即切换布局。优先使用原生 HTML + CSS transition（flex-grow）实现，不要引入额外动画库。不要额外引入弹性过冲、投影或模糊过渡。${styleBlock}

请检查快速连续切换三栏、重复点击收起、窄屏纵向降级、键盘焦点和减少动态效果模式。报告改动文件、实际执行的检查和未验证项。`;
    }

    const styleBlockEn =
      scope === "swiss-style"
        ? `\n\nOptional Swiss style (this grid component only):\n- Sharp container corners, consistent spacing, and clear typographic hierarchy.\n- Indicate the active panel with a high-contrast surface.`
        : "";
    return `Implement modular column expansion on the existing side-by-side grid component. Preserve the project's fonts, colors, copy, and data structure.

On desktop, keep total grid width locked. When the user clicks or activates a column via keyboard, expand it to ${ratio}% of available width while the remaining two columns share the rest (about ${restEach}% each). Use duration ${duration} ms with easing cubic-bezier(0.22, 1, 0.36, 1). Activating the open column again collapses all columns back to equal width. Switching targets mid-transition must smoothly interrupt and continue from the current visible ratio.

On narrow viewports or when inactive columns become too narrow for their titles, switch to vertical stack expansion. Prevent horizontal overflow throughout the transition. If focus resides inside a collapsing panel, return focus to its trigger button. With prefers-reduced-motion: reduce, switch layout immediately. Prefer native HTML + CSS transitions (flex-grow); avoid extra animation libraries. Do not add bouncy overshoot, drop shadows, or blur transitions.${styleBlockEn}

Verify rapid switching across three columns, repeated toggle collapse, narrow-screen vertical stacking, keyboard focus handling, and reduced motion. Report changed files, checks actually run, and any unverified cases.`;
  },
  buildCode: ({ scope, params }) => {
    const ratio = params.expandRatio ?? 56;
    const duration = params.duration ?? 240;
    const swissRule =
      scope === "swiss-style"
        ? `\n  background: var(--bg-surface, #FFFFFF);`
        : "";

    return `/* CSS — Modular Expansion (GRID-02) */
.modular-grid {
  display: flex;
  flex-direction: row;
  width: 100%;
  gap: 12px;
  overflow: hidden;
}

.modular-cell {
  flex: 1 1 0%;
  min-width: 0;
  transition: flex-grow ${duration}ms cubic-bezier(0.22, 1, 0.36, 1);${swissRule}
}

/* When a cell is active, map flex-grow to match ${ratio}% share */
.modular-grid[data-has-active="true"] .modular-cell[data-active="true"] {
  flex-grow: ${ratio};
}

.modular-grid[data-has-active="true"] .modular-cell[data-active="false"] {
  flex-grow: ${Number(((100 - ratio) / 2).toFixed(2))};
}

@media (max-width: 640px) {
  .modular-grid {
    flex-direction: column;
  }
  .modular-cell {
    flex: 0 0 auto;
    transition: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .modular-cell {
    transition: none;
  }
}

/* State logic:
   onToggle(id): setActiveId(prev => (prev === id ? null : id))
   Ensure focus returns to the trigger button if collapsing while focused inside. */`;
  },
};
