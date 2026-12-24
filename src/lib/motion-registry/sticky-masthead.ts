import type { MotionCase } from "./types";

export const stickyMastheadCase: MotionCase = {
  id: "TYPE-03",
  slug: "sticky-masthead",
  version: 1,
  driver: "scroll",
  category: "typography",
  title: { en: "Shrinking Masthead", zh: "刊头收起" },
  homeTriggerHint: { en: "Scroll inside the article", zh: "在文章内滚动" },
  taskPrompt: {
    en: "Collapse a prominent masthead into a compact navigation bar as the reader scrolls down.",
    zh: "向下滚动收起刊头，向上滚动看看它如何沿原左边缘回来。",
  },
  summary: {
    en: "Scroll distance maps linearly to masthead compression anchored top-left; long titles swap cleanly to a short masthead name.",
    zh: "滚动距离线性映射为 0–100% 压缩进度，以左上角为锚点；长标题收起时切换为短刊名且正文保留完整原标题。",
  },
  scenes: [
    {
      id: "single-line",
      label: { en: "Single-line masthead", zh: "单行报刊刊头" },
      description: {
        en: "Classic newspaper header compressing smoothly with zero body jump.",
        zh: "简洁的单行刊头随滚动比例平滑缩小并固定在顶部。",
      },
    },
    {
      id: "long-title",
      label: { en: "Two-line CJK/EN title", zh: "两行长标题阅读页" },
      description: {
        en: "Two-line article masthead swaps to a short name while preserving the full title in body copy.",
        zh: "两行长标题在收起后切换为短刊名，正文首部仍完整保留原文标题。",
      },
    },
  ],
  params: [
    {
      key: "scrollDistance",
      label: { en: "Collapse distance", zh: "收起滚动距离" },
      description: {
        en: "Vertical scroll distance in pixels required to reach 100% collapsed state.",
        zh: "从展开态完全收起所需的纵向滚动像素距离。",
      },
      unit: "px",
      min: 100,
      max: 320,
      step: 20,
      defaultValue: 180,
    },
    {
      key: "collapsedHeight",
      label: { en: "Collapsed height", zh: "收起后高度" },
      description: {
        en: "Final height of the sticky bar once fully collapsed.",
        zh: "刊头完全收起并吸顶后的固定高度。",
      },
      unit: "px",
      min: 48,
      max: 80,
      step: 4,
      defaultValue: 56,
    },
  ],
  behavior: {
    whenToUse: {
      en: [
        "Long-form editorial articles, digital magazines, and documentation indexes.",
        "Reading views where reclaiming vertical space helps focus after leaving the opening screen.",
        "Headers with a clear top-left anchor so readers recognize the same object collapsing.",
      ],
      zh: [
        "长文阅读页、电子杂志与内容刊物站点。",
        "离开首屏后希望回收顶部空间、突出正文的阅读场景。",
        "有明确左上角对齐锚点、能让读者一眼看出同一对象在收起的刊头。",
      ],
    },
    whenToAvoid: {
      en: [
        "Short pages that barely scroll beyond one viewport.",
        "Apps that already stack multiple fixed toolbars, filters, or announcement banners.",
        "Scroll effects that add trailing easing after the user stops scrolling.",
      ],
      zh: [
        "内容不足一屏或几乎无需滚动的短页面。",
        "顶部已有多层固定导航栏、筛选条或公告条的应用。",
        "在用户手指或滚轮停下后仍继续飘移缓冲的假跟随效果。",
      ],
    },
    reducedMotion: {
      en: "With prefers-reduced-motion: reduce enabled, display a fixed compact header from the start with no scroll-linked scaling.",
      zh: "开启「减少动态效果」时，直接采用固定高度的简洁刊头，不做滚动缩放。",
    },
  },
  checks: {
    en: [
      "Reverse direction halfway through the collapse; the masthead follows immediately along the exact same path.",
      "Refresh while scrolled mid-article and verify the body never jumps or gets hidden under the sticky bar.",
      "Resize the viewport width and confirm the top-left anchor stays aligned.",
      "For long titles, verify the full original title remains readable in the article body.",
      "Check prefers-reduced-motion: reduce renders a static compact bar.",
    ],
    zh: [
      "滚到一半立刻反向滚动，刊头应手停即停、沿原路径无缝返回。",
      "在文章中段刷新页面或跳转锚点，正文不跳动、不被顶栏遮挡。",
      "调整窗口宽度后，刊头左上角锚点与正文左边缘保持对齐。",
      "长标题场景中，确认收起为短刊名后正文仍完整保留原标题。",
      "验证「减少动态效果」时显示固定高度简洁刊头。",
    ],
  },
  buildPrompt: ({ lang, scope, params, sceneId }) => {
    const distance = params.scrollDistance ?? 180;
    const height = params.collapsedHeight ?? 56;
    const sceneNote =
      sceneId === "long-title"
        ? lang === "zh"
          ? "包含两行长标题，收起后平滑切换为预设短刊名，但正文中仍完整保留原文标题。"
          : "Includes a two-line long title that transitions to a preset short masthead label while keeping the full original title in the article body."
        : lang === "zh"
          ? "单行报刊刊头随滚动平滑收起。"
          : "Single-line publication masthead scaling smoothly into the top bar.";

    if (lang === "zh") {
      const styleBlock =
        scope === "swiss-style"
          ? `\n\n样式范围（完整瑞士风格，仅限此刊头组件）：\n- 刊头左边缘对齐正文列，保留清晰的垂直间距。\n- 大标题使用紧字距粗体无衬线，辅助元信息使用等宽数字。`
          : "";
      return `请在当前阅读页实现滚动驱动的刊头吸顶压缩。保留项目已有字体、配色、导航链接和正文结构。${sceneNote}

滚动距离按线性比例映射为 0–100% 压缩进度：前 ${distance} px 内从展开态连续收起到固定高度 ${height} px。以左上角（transform-origin: left top）为锚点缩放展示层，预先为顶栏预留空间避免正文跳动。滚动停止后立刻停在当前帧，不追加惯性或缓动。

滚到一半反向、从文章中段刷新、调整窗口宽度和锚点跳转时，正文均不得跳动或被遮挡。开启减少动态效果时，直接渲染固定 ${height} px 的简洁刊头。离开页面清理滚动监听。优先用 CSS 变量驱动缩放与进度条；仅在目标浏览器对 CSS scroll-driven animations 兼容不足时用最小化原生 JS 同步进度。不要额外引入弹性过冲、投影或模糊过渡。${styleBlock}

请检查反向滚动、中段刷新、两行中文长标题裁切及减少动态效果模式。报告改动文件、实际执行的检查和未验证项。`;
    }

    const styleBlockEn =
      scope === "swiss-style"
        ? `\n\nOptional Swiss style (this masthead component only):\n- Align the masthead to the body column and use vertical spacing.\n- Pair tight bold neo-grotesque display type with tabular numerals for issue metadata.`
        : "";
    return `Implement a scroll-linked sticky masthead compression on the existing reading view. Keep project fonts, colors, navigation links, and article structure intact. ${sceneNote}

Map scroll offset linearly from 0% to 100% across ${distance} px, collapsing the header into a fixed ${height} px top bar. Scale only the visual display layer anchored at transform-origin: left top, and reserve layout height beforehand so body copy never jumps. When scrolling stops, motion stops immediately with no trailing easing.

Handle mid-scroll reversals, page refreshes midway down the article, viewport resizes, and hash anchor jumps without layout shift or obscured headings. Under prefers-reduced-motion: reduce, render a static ${height} px compact masthead. Clean up scroll listeners on unmount. Drive transforms and progress via CSS custom properties; use minimal vanilla JS only where CSS scroll-driven animations lack browser support. Do not add bouncy overshoot, drop shadows, or blur transitions.${styleBlockEn}

Verify reverse scrolling, mid-article refresh, two-line heading behavior, and reduced motion. Report changed files, checks actually run, and any unverified cases.`;
  },
  buildCode: ({ scope, params }) => {
    const distance = params.scrollDistance ?? 180;
    const height = params.collapsedHeight ?? 56;
    const swissBorder =
      scope === "swiss-style"
        ? `\n  background: var(--bg-surface, #FFFFFF);`
        : "";

    return `// TypeScript / React — Sticky Masthead (TYPE-03)
// progress = Math.min(1, Math.max(0, scrollTop / ${distance}))
// collapsedHeight = ${height}px (transform-origin: left top)

import { useEffect, useState } from "react";

export function useMastheadProgress(target: HTMLElement | null) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = target;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setProgress(1);
      return;
    }

    let raf = 0;
    const update = () => {
      const next = Math.min(1, Math.max(0, el.scrollTop / ${distance}));
      setProgress(next);
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, [target]);

  return progress;
}

/* CSS structure:${swissBorder}
.masthead-sticky {
  position: sticky;
  top: 0;
  height: ${height}px;
  display: flex;
  align-items: center;
}
.masthead-display {
  transform-origin: left top;
  transform: scale(calc(1 - var(--p) * 0.42));
} */`;
  },
};
