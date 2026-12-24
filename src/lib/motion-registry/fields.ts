import info from "./fields.json";
import type { MotionCase } from "./types";
import { handoff } from "./handoff";
// Fixtures use the same interaction code as the standard scenes.
const dense: Record<string, [string, string]> = {
  "simple-select": ["120 项", "120 options"],
  "tool-cluster": ["18 个工具", "18 tools"],
  "standard-tabs": ["24 栏", "24 tabs"],
  "confirm-dialog": ["长说明", "Long text"],
  "side-drawer": ["60 章", "60 chapters"],
  "faq-panel": ["长问答", "Long answers"],
  breadcrumb: ["12 层", "12 levels"],
  "tag-fold": ["48 个标签", "48 tags"],
  "loop-gallery": ["60 张图", "60 photos"],
  "option-search": ["120 项", "120 options"],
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
              description: m.task,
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
            ? "使用" +
              dense[m.slug][0] +
              "的样本，检验末项可达、键盘操作和焦点恢复。"
            : "Test " +
              dense[m.slug][1] +
              ", last item access and focus return."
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
