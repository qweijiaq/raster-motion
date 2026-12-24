import type { MotionCase } from "./types";

export const baselineRevealCase: MotionCase = {
  id: "TYPE-01",
  slug: "baseline-reveal",
  version: 1,
  driver: "time",
  category: "typography",
  title: { en: "Baseline Reveal", zh: "标题逐行滑入" },
  homeTriggerHint: { en: "Click to replay", zh: "点击画面重播" },
  taskPrompt: {
    en: "Reveal a multi-line headline along its baseline without shifting body copy below.",
    zh: "让多行标题沿排版基线依次滑入，且不推动下方正文。",
  },
  summary: {
    en: "Each wrapped line rises inside its own tight clipping box and lands on the original baseline.",
    zh: "每一行文字在自身行框裁切区域内向上滑入，精准落在原排版基线上。",
  },
  scenes: [
    {
      id: "poster",
      label: { en: "Alpine Notes", zh: "山间手记" },
      description: {
        en: "Short display headline wrapped across two visual lines.",
        zh: "用于展览海报或首屏的短标题，按实际宽度换行。",
      },
    },
    {
      id: "editorial",
      label: { en: "Tidal Letters", zh: "潮水来信" },
      description: {
        en: "Longer editorial heading showing descender clearance and balanced wrapping.",
        zh: "较长的中文/英文编辑章节标题，展示换行节奏与标点保护。",
      },
    },
  ],
  params: [
    {
      key: "duration",
      label: { en: "Line duration", zh: "单行时长" },
      description: {
        en: "How long each line takes to travel from below the baseline into rest.",
        zh: "单行文字从基线下方滑入落位所需时间。",
      },
      unit: "ms",
      min: 160,
      max: 480,
      step: 20,
      defaultValue: 320,
    },
    {
      key: "stagger",
      label: { en: "Line stagger", zh: "行间延迟" },
      description: {
        en: "Delay between consecutive lines. 0 ms plays all lines together.",
        zh: "相邻两行之间的启动间隔。设为 0 ms 时所有行同步滑入。",
      },
      unit: "ms",
      min: 0,
      max: 80,
      step: 10,
      defaultValue: 40,
    },
  ],
  behavior: {
    whenToUse: {
      en: [
        "Hero display headlines or chapter openers appearing once on entry.",
        "Layouts where body copy and actions below must remain completely stationary.",
        "Short titles up to four wrapped lines in either English or Chinese.",
      ],
      zh: [
        "首次出现的首屏主标题、展览海报或潮水来信。",
        "要求下方正文、按钮和网格线位置全程纹丝不动的排版。",
        "中英文实际换行不超过 4 行的短标题。",
      ],
    },
    whenToAvoid: {
      en: [
        "Paragraphs or headings wrapping past four lines (show them immediately).",
        "Repeatedly revisited utility views where entry delays slow scanning.",
        "Live-updating headlines where text changes frequently.",
      ],
      zh: [
        "超过 4 行的长段落或长标题（应直接静态显示）。",
        "高频往返的后台工具页面，避免每次进入都等待入场。",
        "需要实时高频变更文本的标题区域。",
      ],
    },
    reducedMotion: {
      en: "With prefers-reduced-motion: reduce enabled, the full headline renders immediately at rest with no transform.",
      zh: "开启「减少动态效果」时，直接静态显示完整标题，不做位移裁切。",
    },
  },
  checks: {
    en: [
      "Check English descenders (g, y, p), Chinese punctuation, and the final line are never clipped after landing.",
      "Trigger replay rapidly multiple times; lines never overlap or leave ghost copies.",
      "Confirm screen readers announce the full headline exactly once (aria-label on heading, aria-hidden on line masks).",
      "Switch language or resize container width; lines re-measure cleanly without replaying already-read text.",
      "Verify prefers-reduced-motion: reduce shows the complete headline immediately.",
    ],
    zh: [
      "检查英文下伸字母（g、y、p）、中文标点与末行在落位后均未被裁掉。",
      "连续多次重播时不会叠字或残影。",
      "确认屏幕阅读器只读一次完整标题（标题节点保留完整语义，视觉行设为 aria-hidden）。",
      "切换中英文或调整容器宽度后重新分行，已显示内容不重复入场。",
      "验证「减少动态效果」模式下直接显示完整标题。",
    ],
  },
  buildPrompt: ({ lang, scope, params, sceneId }) => {
    const duration = params.duration ?? 320;
    const stagger = params.stagger ?? 40;
    const total3 = duration + stagger * 2;
    const sceneLabel =
      sceneId === "editorial"
        ? lang === "zh"
          ? "潮水来信"
          : "magazine chapter heading"
        : lang === "zh"
          ? "展览海报主标题"
          : "exhibition poster headline";

    if (lang === "zh") {
      const styleBlock =
        scope === "swiss-style"
          ? `\n\n样式范围（完整瑞士风格，仅限此标题组件）：\n- 紧字距无衬线排版（英文可设 letter-spacing: -0.03em，中文按实际断行微调）。\n- 行高设为 1.12–1.2，使用高对比度正文色，零圆角、无投影。`
          : "";
      return `请在当前页面的${sceneLabel}组件上实现一次逐行基线滑入。先定位现有标题组件，复用项目已有样式和动效能力。保留字体、颜色、布局、文案及其他交互。

标题首次进入视口时按实际换行从上到下播放。每行在自己的裁切区域内从 translateY(100%) 移到 0，单行 ${duration} ms，相邻行间隔 ${stagger} ms，缓动为 cubic-bezier(0.22, 1, 0.36, 1)。三行总耗时 ${total3} ms。预先保留完整标题高度，不移动正文。超过四行直接显示。

保持标题语义完整，辅助技术只读一次。字体加载、容器宽度或语言变化时重新计算换行，已显示内容不重复入场。测量失败、脚本不可用或用户开启减少动态效果时，直接显示完整标题。离开页面清理监听和动画。优先使用原生 HTML + CSS（@keyframes 与 transform）实现，不要过度依赖 JS 或引入额外动画库。不要额外引入弹性过冲、投影或模糊过渡。${styleBlock}

请检查中文两行标题、英文三行标题、下伸字母与标点裁切、窄屏换行及减少动态效果模式。报告改动文件、实际执行的检查和未验证项。`;
    }

    const styleBlockEn =
      scope === "swiss-style"
        ? `\n\nOptional Swiss style (this heading component only):\n- Tight neo-grotesque tracking (-0.03em for Latin, natural tracking for CJK).\n- Line height 1.12-1.2, high-contrast ink color, zero rounding, no shadows.`
        : "";
    return `Implement a one-time baseline reveal on the existing ${sceneLabel} component. Locate the current heading first and reuse the project's existing styling and motion setup. Keep existing fonts, colors, layout, copy, and other interactions intact.

When the headline first enters view, reveal each wrapped visual line from top to bottom. Inside its own tight clipping box, translate each line from translateY(100%) to 0 with duration ${duration} ms, stagger ${stagger} ms between adjacent lines, and easing cubic-bezier(0.22, 1, 0.36, 1). For three lines, total duration is ${total3} ms. Reserve full heading height beforehand so body copy below never shifts. If the headline wraps to more than four lines, render it immediately without animation.

Preserve full heading semantics so assistive technology announces it exactly once. Re-measure wrapped lines on font load, container resize, or language change without replaying already-visible content. Fall back to static text if measurement fails, scripts are unavailable, or prefers-reduced-motion: reduce is active. Clean up observers and animations on unmount. Prefer native HTML + CSS (@keyframes and transform); avoid unnecessary JavaScript or extra animation libraries. Do not add bouncy overshoot, drop shadows, or blur transitions.${styleBlockEn}

Verify with a two-line Chinese headline, a three-line English headline, descender/punctuation clearance, narrow viewport wrapping, and reduced motion. Report changed files, checks actually run, and any unverified cases.`;
  },
  buildCode: ({ scope, params }) => {
    const duration = params.duration ?? 320;
    const stagger = params.stagger ?? 40;
    const swissClass =
      scope === "swiss-style"
        ? `\n  letter-spacing: -0.03em;\n  line-height: 1.14;\n  font-weight: 600;`
        : "";

    return `/* CSS — Baseline Reveal (TYPE-01) */
.baseline-reveal {${swissClass}
  display: block;
}

.baseline-reveal-line {
  display: block;
  overflow: hidden;
  padding-bottom: 0.14em; /* protects g, y, p descenders & CJK punctuation */
  margin-bottom: -0.14em;
}

.baseline-reveal-inner {
  display: block;
  transform: translateY(100%);
  animation: rm-baseline-in ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
  animation-delay: calc(var(--line-index, 0) * ${stagger}ms);
}

.baseline-reveal[data-instant="true"] .baseline-reveal-inner {
  transform: none;
  animation: none;
}

@keyframes rm-baseline-in {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .baseline-reveal-inner {
    transform: none;
    animation: none;
  }
}

/* Usage with semantic safety:
<h1 class="baseline-reveal" aria-label={fullTitle}>
  {lines.map((line, i) => (
    <span key={i} class="baseline-reveal-line" aria-hidden="true">
      <span class="baseline-reveal-inner" style={{ "--line-index": i }}>
        {line}
      </span>
    </span>
  ))}
</h1>
Note: Skip animation (data-instant="true") when lines.length > 4. */`;
  },
};
