import type { MotionCase } from "./types";

export const crosshairGridCase: MotionCase = {
  id: "09",
  slug: "crosshair-grid",
  version: 1,
  driver: "time",
  category: "data",
  title: { en: "Magnetic Crosshair", zh: "十字定位" },
  homeTriggerHint: { en: "Move across the image", zh: "移动指针定位" },
  taskPrompt: {
    en: "Track the pointer with 1px crosshair lines that magnetically snap to grid intersections.",
    zh: "用 1px 十字准星丝滑跟随指针，靠近网格交点时红点精准磁吸。",
  },
  summary: {
    en: "Reinforces architectural grid awareness without cluttering the canvas.",
    zh: "用克制的十字准星与坐标读数强化空间精密感。",
  },
  scenes: [
    {
      id: "light",
      label: { en: "Paper canvas", zh: "纸白画布" },
      description: {
        en: "Light drafting grid with ink crosshairs.",
        zh: "浅色绘图纸网格配油墨准星。",
      },
    },
    {
      id: "dark",
      label: { en: "Obsidian canvas", zh: "深炭黑画布" },
      description: {
        en: "Dark studio surface with high-contrast reticle.",
        zh: "深色工业底色配高对比准星。",
      },
    },
  ],
  params: [
    {
      key: "snapRadius",
      label: { en: "Snap radius", zh: "磁吸半径" },
      description: {
        en: "Distance in pixels where the reticle snaps to a grid intersection.",
        zh: "指针靠近交点多少像素时触发磁吸。",
      },
      unit: "px",
      min: 12,
      max: 48,
      step: 4,
      defaultValue: 28,
    },
  ],
  behavior: {
    whenToUse: {
      en: ["Portfolio hero canvases", "Design or drafting tools"],
      zh: ["作品集首屏画布", "设计工具或图纸预览区"],
    },
    whenToAvoid: {
      en: ["Long reading paragraphs", "Touch-only mobile screens"],
      zh: ["长篇文字阅读区", "纯触屏小屏设备"],
    },
    reducedMotion: {
      en: "Crosshair tracks directly with zero interpolation delay.",
      zh: "关闭过渡延迟，准星直接定位。",
    },
  },
  checks: {
    en: [
      "Crosshair stays strictly inside container bounds.",
      "Magnetic dot expands cleanly on grid intersections.",
    ],
    zh: ["准星严格限制在容器边界内。", "靠近交点时红点平滑放大吸附。"],
  },
  buildPrompt: ({ lang, scope, params }) => {
    const r = params.snapRadius ?? 28;
    const extra =
      scope === "swiss-style"
        ? lang === "zh"
          ? "\n附加瑞士样式：1px 中性网格线，磁吸时圆点切为信号红，右下角用等宽字体显示 X/Y 与栏号。"
          : "\nAdd Swiss style: 1px neutral grid lines, signal-red snap dot, tabular X/Y and column readout."
        : "";
    if (lang === "zh") {
      return `在当前画布容器内实现精密坐标十字准星交互。保留现有样式与内容。
用两条 1px 水平/垂直参考线跟随 pointermove，并计算最近网格交点；当距离 ≤ ${r} px 时磁吸到交点并放大提示点。用纯 CSS transition 控制吸附缩放，JS 仅同步位置坐标。不要引入重型动画库或投影模糊。${extra}`;
    }
    return `Implement a precision crosshair coordinate grid inside the existing canvas. Preserve existing content and styles.
Follow pointermove with two 1px axis hairlines; when within ${r} px of a grid intersection, magnetically snap and enlarge the indicator dot. Animate dot scale purely with CSS transitions and keep JS minimal for coordinates. Avoid animation libraries, shadows, or blur.${extra}`;
  },
  buildCode: ({ params }) => {
    const r = params.snapRadius ?? 28;
    return `/* Crosshair snap logic (snapRadius = ${r}px) */
const nearestX = Math.round(x / (100 / COLS)) * (100 / COLS);
const nearestY = Math.round(y / (100 / ROWS)) * (100 / ROWS);
const snapped = Math.hypot(dxPx, dyPx) <= ${r};
if (snapped) { x = nearestX; y = nearestY; }`;
  },
};
