import type { MotionCase } from "./types";

export const asymmetricSplitWipeCase: MotionCase = {
  id: "GRID-03",
  slug: "asymmetric-split-wipe",
  version: 1,
  driver: "time",
  category: "media",
  title: { en: "Split Wipe", zh: "分屏转场" },
  homeTriggerHint: { en: "Click to change poster", zh: "点击切换海报" },
  taskPrompt: {
    en: "Transition between editorial plates using a crisp 38/62 asymmetric clip-path wipe.",
    zh: "按 38% / 62% 非对称分屏比例，用 clip-path 同步硬切揭示新画幅。",
  },
  summary: {
    en: "Two unequal panels slice into place cleanly like a Swiss paper guillotine, with zero blur or dissolve.",
    zh: "如切纸机般干脆利落的非对称双栏遮罩转场，零模糊、零溶解。",
  },
  scenes: [
    {
      id: "plates",
      label: { en: "Graphic posters", zh: "平面海报" },
      description: {
        en: "Switch between three prints.",
        zh: "点击切换三张海报。",
      },
    },
    {
      id: "editions",
      label: { en: "Book editions", zh: "版本封面切换" },
      description: {
        en: "Compare editorial covers and release notes across a 38/62 split.",
        zh: "在 38/62 比例下对比不同版本封面与出版说明。",
      },
    },
  ],
  params: [
    {
      key: "duration",
      label: { en: "Wipe duration", zh: "遮罩时长" },
      description: {
        en: "Time required for the clip-path inset to reveal the incoming plate.",
        zh: "clip-path 遮罩完全揭示新画幅所需的时间。",
      },
      unit: "ms",
      min: 220,
      max: 560,
      step: 20,
      defaultValue: 360,
    },
    {
      key: "offsetDelay",
      label: { en: "Panel offset", zh: "双栏错峰" },
      description: {
        en: "Small delay between the left index column and right artwork plate.",
        zh: "左侧信息栏与右侧图版之间的启动微差。",
      },
      unit: "ms",
      min: 0,
      max: 100,
      step: 10,
      defaultValue: 50,
    },
  ],
  behavior: {
    whenToUse: {
      en: [
        "Gallery plate switchers, monograph chapters, and campaign lookbooks.",
        "Editorial transitions where sharp geometric framing strengthens brand voice.",
      ],
      zh: [
        "画廊图版切换、品牌专刊章节、作品集展示。",
        "希望用锋利几何裁切强化视觉气质的转场。",
      ],
    },
    whenToAvoid: {
      en: [
        "High-frequency utility tabs switched dozens of times per minute.",
        "Tiny thumbnails where clip-path wipes feel overly dramatic.",
      ],
      zh: ["每分钟高频切换的工具类 Tab 组件。", "尺寸极小的缩略图。"],
    },
    reducedMotion: {
      en: "Swaps plates instantaneously with no clip-path animation.",
      zh: "开启「减少动态效果」时直接硬切画幅，不执行遮罩过渡。",
    },
  },
  checks: {
    en: [
      "Verify outgoing frame never flashes white or collapses height during switch.",
      "Rapid clicking switches cleanly to the latest selected plate.",
      "Confirm reduced motion switches immediately.",
    ],
    zh: [
      "确认切换时旧图版不会白闪或塌陷高度。",
      "快速连续点击时能正确落到最后选中的画幅。",
      "验证「减少动态效果」下直接切换。",
    ],
  },
  buildPrompt: ({ lang, scope, params }) => {
    const dur = params.duration ?? 360;
    const delay = params.offsetDelay ?? 50;
    if (lang === "zh") {
      const styleBlock =
        scope === "swiss-style"
          ? "\n\n样式范围（完整瑞士风格，仅限此组件）：采用 38% / 62% 非对称分栏、零圆角与清晰等宽编目。"
          : "";
      return `请在当前图版切换组件上实现非对称硬切遮罩（clip-path: inset）。保留原有图片、字体与数据结构。

将视图拆分为左 38% 与右 62%，两层均使用同一张完整画幅。切换时新层覆盖在旧层之上，左侧从下向上、右侧从上向下执行 clip-path 硬切揭示，时长 ${dur} ms，双栏错峰 ${delay} ms，缓动 cubic-bezier(0.22, 1, 0.36, 1)。

优先使用原生 HTML + CSS @keyframes 实现，不要过度依赖 JS 或引入动画库。快速切换时直接重置新层动画。开启减少动态效果时即时切换。不要额外引入弹性过冲、投影或模糊过渡。${styleBlock}`;
    }
    const styleBlockEn =
      scope === "swiss-style"
        ? "\n\nOptional Swiss style (this component only): 38/62 asymmetric split, sharp corners, crisp tabular metadata."
        : "";
    return `Implement an asymmetric split clip-path wipe on the existing plate switcher. Keep existing imagery, fonts, and data intact.

Divide the view into two masks of the same full-size image (38% left and 62% right). Reveal incoming layers via CSS clip-path: inset()—upward wipe on the left, downward wipe on the right—over ${dur} ms with a ${delay} ms panel offset and easing cubic-bezier(0.22, 1, 0.36, 1).

Prefer native HTML + CSS @keyframes; avoid heavy JS or animation libraries. Switch immediately under prefers-reduced-motion: reduce. Do not add bouncy overshoot, drop shadows, or blur transitions.${styleBlockEn}`;
  },
  buildCode: ({ params }) => {
    const dur = params.duration ?? 360;
    const delay = params.offsetDelay ?? 50;
    return `/* Pure CSS — Asymmetric Split Wipe (GRID-03) */
.split-grid {
  position: relative; overflow: hidden;
  /* Place both full-size copies above the outgoing image. */
}
.split-meta-in, .split-plate-in {
  position: absolute; inset: 0; width: 100%; height: 100%;
}

.split-meta-in {
  animation: rm-wipe-up ${dur}ms cubic-bezier(0.22, 1, 0.36, 1) both;
}

.split-plate-in {
  animation: rm-wipe-in ${dur}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms both;
}

@keyframes rm-wipe-in {
  from { clip-path: inset(0 0 100% 38%); }
  to   { clip-path: inset(0 0 0 38%); }
}

@keyframes rm-wipe-up {
  from { clip-path: inset(100% 62% 0 0); }
  to   { clip-path: inset(0 62% 0 0); }
}
@media (prefers-reduced-motion: reduce) {
  .split-meta-in,.split-plate-in { animation:none; }
}`;
  },
};
