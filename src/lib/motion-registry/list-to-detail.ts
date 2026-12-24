import type { MotionCase } from "./types";

export const listToDetailCase: MotionCase = {
  id: "NAV-01",
  slug: "list-to-detail",
  version: 1,
  driver: "time",
  category: "grid",
  title: { en: "Gallery Transition", zh: "从列表到详情" },
  homeTriggerHint: { en: "Open an image", zh: "点击查看大图" },
  taskPrompt: {
    en: "Carry the same cover image continuously from an index item to its detail view and back.",
    zh: "打开条目时让同一张封面从列表连续过渡到详情，返回时恢复滚动位置与焦点。",
  },
  summary: {
    en: "FLIP geometry links the clicked thumbnail directly to the detail frame while text settles slightly after.",
    zh: "利用 FLIP 几何测量将列表封面连续过渡到详情位置，正文按微延迟显现，支持随时打断返回。",
  },
  scenes: [
    {
      id: "photography",
      label: { en: "Photography index", zh: "摄影作品索引" },
      description: {
        en: "Landscape frames testing aspect ratio consistency from grid to detail.",
        zh: "横幅摄影作品，验证从网格缩略图到大图详情的裁切关系。",
      },
    },
    {
      id: "books",
      label: { en: "Book catalog", zh: "图书目录" },
      description: {
        en: "Portrait book covers testing vertical framing and metadata hierarchy.",
        zh: "竖版图书封面，验证纵向比例与详情页图文层级。",
      },
    },
  ],
  params: [
    {
      key: "duration",
      label: { en: "Image transition", zh: "封面过渡时长" },
      description: {
        en: "Duration of the shared image travel between list and detail.",
        zh: "同一张封面在列表与详情之间位移缩放的时长。",
      },
      unit: "ms",
      min: 180,
      max: 500,
      step: 20,
      defaultValue: 340,
    },
    {
      key: "contentDelay",
      label: { en: "Body text delay", zh: "正文延迟" },
      description: {
        en: "Delay before detail title and description fade in beside the cover.",
        zh: "详情标题与说明文字开始显现前的小幅延迟。",
      },
      unit: "ms",
      min: 0,
      max: 120,
      step: 10,
      defaultValue: 60,
    },
  ],
  behavior: {
    whenToUse: {
      en: [
        "Continuous browsing between a visual index (photos, books, products) and detail view.",
        "Helping users keep spatial context so they remember which item they opened.",
        "Transitions where scroll position and trigger focus must be restored on return.",
      ],
      zh: [
        "摄影作品集、图书目录、商品列表与详情页之间的连续浏览。",
        "帮助读者记住“刚刚点开了哪一项”的空间方位。",
        "要求返回时准确恢复列表滚动位置与原条目焦点的场景。",
      ],
    },
    whenToAvoid: {
      en: [
        "Direct deep-links into a detail page (never fake a source origin).",
        "When the list reordered or the original item disappeared before returning (cut directly).",
        "Rapidly edited admin tables with unrelated row actions.",
      ],
      zh: [
        "用户直接打开详情链接进入时（禁止伪造来源位置）。",
        "返回时列表已重排、原条目已删除或目标不可测（应直接切换并合理放置焦点）。",
        "以批量编辑为主、操作频繁的后台表格。",
      ],
    },
    reducedMotion: {
      en: "With prefers-reduced-motion: reduce enabled, switch immediately between list and detail while still restoring focus and scroll.",
      zh: "开启「减少动态效果」时立即切换列表与详情，但仍保留焦点与滚动位置恢复。",
    },
  },
  checks: {
    en: [
      "Return immediately mid-transition; state and final image match the latest intent with no stuck overlay.",
      "Open several different items rapidly; the final detail content matches the last clicked entry.",
      "On opening detail, verify keyboard focus moves cleanly to the detail main heading.",
      "On closing detail, verify scroll position and focus return to the exact item trigger.",
      "Check both landscape (photography) and portrait (book) aspect ratios without stretched framing.",
    ],
    zh: [
      "在过渡途中立刻点击返回，界面状态与最终图片一致，不留残留浮层。",
      "连续选择不同条目时，最终详情内容与最后一次点击严格一致。",
      "打开详情后，确认键盘焦点移动到详情主标题。",
      "返回列表后，确认恢复原滚动位置与原条目触发器焦点。",
      "分别核对横幅摄影与竖版图书封面的裁切比例，无拉伸变形。",
    ],
  },
  buildPrompt: ({ lang, scope, params, sceneId }) => {
    const duration = params.duration ?? 340;
    const delay = params.contentDelay ?? 60;
    const ratioNote =
      sceneId === "books"
        ? lang === "zh"
          ? "场景包含竖版图书封面，注意保持纵横比一致不拉伸。"
          : "Includes portrait book covers; keep aspect ratio intact with no stretching."
        : lang === "zh"
          ? "场景包含横幅摄影作品，注意保持裁切关系一致。"
          : "Includes landscape photography frames; preserve framing and crop consistently.";

    if (lang === "zh") {
      const styleBlock =
        scope === "swiss-style"
          ? `\n\n样式范围（完整瑞士风格，仅限此列表与详情组件）：\n- 封面保持直角零圆角，无投影。\n- 元信息使用等宽数字编号与固定两列对齐。`
          : "";
      return `请在当前列表与详情视图之间实现同一张封面的连续转场（FLIP 或 View Transitions）。保留项目已有路由、字体、配色与数据结构。${ratioNote}

用户点击条目打开详情时，先测量列表封面的位置与尺寸，在详情挂载后计算逆变换并过渡到最终位置，时长 ${duration} ms，缓动为 cubic-bezier(0.22, 1, 0.36, 1)。详情标题与正文延迟 ${delay} ms 后显现。

支持在过渡途中立即返回或连续点击不同条目，最终画面与最后一次选择一致。打开详情后将焦点移到详情主标题；返回时恢复原列表滚动位置与条目焦点。若直接打开详情链接、原条目已不存在或目标不可测，直接切换且不伪造来源动画。开启减少动态效果时即时切换。优先考虑原生 View Transitions API；存在兼容性或局部容器限制时使用最小化原生 Web Animations API FLIP，不引入重型动画库。不要额外引入弹性过冲、投影或模糊过渡。${styleBlock}

请检查途中返回、连续切换条目、焦点恢复、横竖封面比例及减少动态效果模式。报告改动文件、实际执行的检查和未验证项。`;
    }

    const styleBlockEn =
      scope === "swiss-style"
        ? `\n\nOptional Swiss style (this list/detail component only):\n- Keep cover frames sharp with zero rounding and no drop shadows.\n- Format index numbers and metadata with tabular numerals in a crisp two-column grid.`
        : "";
    return `Implement a shared-image continuous transition (FLIP or View Transitions) between the existing list and detail views. Preserve existing routing, fonts, colors, and data structures. ${ratioNote}

When an item is opened, measure the source thumbnail rect before navigation, compute the inverse transform against the target detail frame, and animate to rest over ${duration} ms using cubic-bezier(0.22, 1, 0.36, 1). Delay detail heading and body appearance by ${delay} ms.

Allow immediate interruption when returning mid-transition or switching rapidly between items so the final state always matches the latest action. Move keyboard focus to the detail heading on open, and restore scroll position and item focus on return. If entered via direct deep-link, or if the original item no longer exists or cannot be measured, cut directly without simulating an origin. Under prefers-reduced-motion: reduce, navigate instantaneously while keeping focus management. Prefer native View Transitions API where supported; otherwise use minimal vanilla Web Animations API FLIP without heavy animation libraries. Do not add bouncy overshoot, drop shadows, or blur transitions.${styleBlockEn}

Verify mid-transition return, rapid item switching, focus restoration, aspect-ratio integrity, and reduced motion. Report changed files, checks actually run, and any unverified cases.`;
  },
  buildCode: ({ scope, params }) => {
    const duration = params.duration ?? 340;
    const delay = params.contentDelay ?? 60;
    const frameStyle =
      scope === "swiss-style" ? "border-radius: 0; box-shadow: none;" : "";

    return `// TypeScript — FLIP Shared Image Transition (NAV-01)
export function runFlipTransition(
  fromRect: DOMRect,
  targetEl: HTMLElement,
  reducedMotion: boolean
): Animation | null {
  if (reducedMotion || !targetEl.animate) return null;

  const toRect = targetEl.getBoundingClientRect();
  if (!toRect.width || !toRect.height) return null;

  const dx = fromRect.left - toRect.left;
  const dy = fromRect.top - toRect.top;
  const sx = fromRect.width / toRect.width;
  const sy = fromRect.height / toRect.height;

  return targetEl.animate(
    [
      {
        transformOrigin: "top left",
        transform: \`translate(\${dx}px, \${dy}px) scale(\${sx}, \${sy})\`,
      },
      {
        transformOrigin: "top left",
        transform: "translate(0px, 0px) scale(1, 1)",
      },
    ],
    {
      duration: ${duration},
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "none",
    }
  );
}

/* Detail text settle: ${frameStyle}
.detail-copy {
  animation: rm-copy-in 200ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms both;
}
@keyframes rm-copy-in {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .detail-copy { animation: none; opacity: 1; transform: none; }
} */`;
  },
};
