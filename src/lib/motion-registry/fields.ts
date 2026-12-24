import info from "./fields.json";
import type { MotionCase } from "./types";
import { handoff } from "./handoff";
// Fixtures use the same interaction code as the standard scenes.
const dense: Record<string, [string, string, string, string]> = {
  "simple-select": [
    "120 项",
    "120 options",
    "跳到最后一项，确认后再展开。长名称会换行，勾选仍在视野内。",
    "Choose the last option and reopen. The label wraps and the selection stays in view.",
  ],
  "tool-cluster": [
    "18 个工具",
    "18 tools",
    "在「页面」下选「页码」。下次展开，仍从上次用过的那组工具开始。",
    "Choose Page \u2192 Folio. Reopen to resume in the same group.",
  ],
  "standard-tabs": [
    "24 栏",
    "24 tabs",
    "按 End 到最后一栏，再往回切一栏。留意标签和指示条是否对齐。",
    "Press End and step back one tab. Watch the marker stay aligned.",
  ],
  "confirm-dialog": [
    "长说明",
    "Long text",
    "滚到第 24 段。只让说明滚动，确认与取消始终留在原位。",
    "Read through paragraph 24. Both actions stay in place as the copy scrolls.",
  ],
  "side-drawer": [
    "60 章",
    "60 chapters",
    "选第 60 章再打开目录，看看高亮章节停在哪里。",
    "Choose chapter 60, then reopen the drawer to find the active chapter.",
  ],
  "faq-panel": [
    "长问答",
    "Long answers",
    "翻到末尾展开最后一问，长回答可以单独滚动。",
    "Open the last question. The long answer scrolls independently.",
  ],
  breadcrumb: [
    "12 层",
    "12 levels",
    "打开省略的九层路径，选中最后一层，回到两级之前。",
    "Open the nine hidden levels and choose the last one to go back two levels.",
  ],
  "tag-fold": [
    "48 个标签",
    "48 tags",
    "展开余下 45 个标签。滚到末尾，收起入口仍在原位。",
    "Reveal the other 45 tags and scroll to the end. The collapse control stays put.",
  ],
  "loop-gallery": [
    "60 张图",
    "60 photos",
    "从第一张向前翻一张，再收起。缩略图跟到第 60 张。",
    "Step back from the first photo, then close. The strip follows you to plate 60.",
  ],
  "option-search": [
    "120 项",
    "120 options",
    "输入 120 缩小范围，回车确认。再打开时，完整列表回到刚选的颜色。",
    "Filter by 120 and confirm. Reopen the full list at the selected color.",
  ],
};
export const fieldCases: MotionCase[] = info.map((m) => {
  const name = { zh: m.zh, en: m.en };
  return {
    id: "F" + m.id,
    slug: m.slug,
    title: name,
    category: m.category as MotionCase["category"],
    version: 1,
    driver: "time",
    summary: m.task,
    homeTriggerHint: m.hint,
    taskPrompt: m.task,
    scenes: [
      {
        id: "print",
        label: { zh: "标准", en: "Standard" },
        description: m.task,
      },
      { id: "mono", label: { zh: "黑白", en: "Mono" }, description: m.task },
      ...(dense[m.slug]
        ? [
            {
              id: "stress",
              label: { zh: dense[m.slug][0], en: dense[m.slug][1] },
              description: { zh: dense[m.slug][2], en: dense[m.slug][3] },
            },
          ]
        : []),
    ],
    params: [
      {
        key: "duration",
        label: { zh: "时长", en: "Duration" },
        description: m.task,
        unit: "ms",
        min: 120,
        max: 960,
        step: 20,
        defaultValue: m.ms,
      },
    ],
    behavior: {
      whenToUse: { zh: [m.use], en: [m.useEn] },
      whenToAvoid: { zh: [m.avoid.zh], en: [m.avoid.en] },
      reducedMotion: { zh: "直接切换状态", en: "Switch instantly" },
    },
    checks: { zh: [m.task.zh], en: [m.useEn] },
    buildPrompt: ({ lang, scope, params, sceneId }) =>
      [
        name[lang],
        m.hint[lang],
        m.task[lang],
        handoff(m.slug, lang),
        lang === "zh"
          ? "实现独立 React TypeScript 组件。支持键盘与触控。减少动态效果时立即切换，保留焦点与内容。"
          : "Build a standalone React TypeScript component. Support keyboard, touch and reduced motion. Preserve focus and content.",
        lang === "zh"
          ? "用于" + m.use + "。避免用于" + m.avoid.zh + "。"
          : "Use for " +
            m.useEn.toLowerCase() +
            ". Avoid " +
            m.avoid.en.toLowerCase() +
            ".",
        lang === "zh"
          ? "基准时长 " +
            params.duration +
            "ms。只过渡发生变化的属性。中途反向时从当前画面接续，拖动期间直接跟手，保留已提交的操作。"
          : "Use " +
            params.duration +
            "ms as a base. Transition only changed properties. Reverse from the visible frame, track drags directly and preserve committed actions.",
        sceneId === "stress" && dense[m.slug]
          ? lang === "zh"
            ? "使用" + dense[m.slug][0] + "的样本。" + dense[m.slug][2]
            : "Test " + dense[m.slug][1] + ". " + dense[m.slug][3]
          : "",
        sceneId === "mono"
          ? lang === "zh"
            ? "采用黑白配色"
            : "Use monochrome styling"
          : "",
        scope === "motion-only"
          ? lang === "zh"
            ? "沿用宿主样式"
            : "Inherit host styling"
          : lang === "zh"
            ? "采用瑞士网格和无衬线排版"
            : "Use Swiss grids and sans-serif type",
      ]
        .filter(Boolean)
        .join("\n"),
    buildCode: ({ source, params, lang, sceneId, scope }) => {
      const code = (source || "")
        .replace('lang = "zh"', 'lang = "' + lang + '"')
        .replace('sceneId = "print"', 'sceneId = "' + sceneId + '"')
        .replace("params = {}", "params = " + JSON.stringify(params));
      return scope === "motion-only"
        ? code.replace(
            /const bg =[^;]+;/,
            'const bg = "var(--paper, var(--rm-paper))", ink = "var(--text, var(--rm-ink))", accent = alt ? ink : "var(--highlight, var(--rm-accent))";',
          )
        : code;
    },
  };
});
