import type { MotionCase, LocalizedText } from "./types";
const text = (en: string, zh: string) => ({ en, zh });
function study(info: {
  id: string;
  slug: string;
  title: LocalizedText;
  hint: LocalizedText;
  task: LocalizedText;
  how: LocalizedText;
  scenes: [string, string, string][];
  duration: number;
  second: [string, string, string, string, number, number, number];
  use: LocalizedText;
  avoid: LocalizedText;
  category: MotionCase["category"];
}): MotionCase {
  const [key, en, zh, unit, min, max, value] = info.second;
  return {
    id: info.id,
    slug: info.slug,
    title: info.title,
    summary: info.task,
    version: 1,
    category: info.category,
    driver: "time",
    homeTriggerHint: info.hint,
    taskPrompt: info.task,
    scenes: info.scenes.map(([id, en, zh]) => ({
      id,
      label: text(en, zh),
      description: info.task,
    })) as MotionCase["scenes"],
    params: [
      {
        key: "duration",
        label: text("Duration", "时长"),
        unit: "ms",
        description: info.task,
        min: 200,
        max: 1000,
        step: 20,
        defaultValue: info.duration,
      },
      {
        key,
        label: text(en, zh),
        unit,
        min,
        max,
        step: 1,
        defaultValue: value,
        description: info.how,
      },
    ],
    behavior: {
      whenToUse: { en: [info.use.en], zh: [info.use.zh] },
      whenToAvoid: { en: [info.avoid.en], zh: [info.avoid.zh] },
      reducedMotion: text(
        "Show the end state immediately.",
        "直接切换至终态。",
      ),
    },
    checks: {
      en: ["Reverse halfway through a transition.", "Try keyboard and touch."],
      zh: ["在动画途中反向操作。", "验证键盘与触屏。"],
    },
    buildPrompt: ({ lang, params, scope, sceneId }) => {
      const name = info.scenes.find((s) => s[0] === sceneId)?.[
        lang === "zh" ? 2 : 1
      ];
      return lang === "zh"
        ? `在现有项目中实现「${info.title.zh}」的${name}场景。\n${info.how.zh}\n时长 ${params.duration} ms，${zh} ${params[key]}${unit}。每次操作从当前可见位置衔接，最终以最后一次输入为准。保留键盘焦点和触屏操作。开启减少动态效果时立即切换。\n${scope === "motion-only" ? "保留现有视觉样式和业务逻辑。" : "仅在此组件应用瑞士排版与高对比配色。"}`
        : `Implement ${info.title.en} (${name}) in the current project.\n${info.how.en}\nDuration ${params.duration}ms, ${en} ${params[key]}${unit}. Reverse from the visible state. Respect the latest input, keyboard focus, touch and reduced motion (instant state). ${scope === "motion-only" ? "Keep current styling and logic." : "Apply high-contrast Swiss typography to this component only."}`;
    },
    buildCode: ({ source, lang, params, sceneId }) => {
      if (!source) throw new Error("Missing study source");
      return source.replace(
        /(lang|sceneId|duration|spread|thickness|travel)\s*=\s*("[^"]+"|\d+)/g,
        (part, k) => {
          const x = ({ lang, sceneId, ...params } as Record<string, unknown>)[
            k
          ];
          return x === undefined ? part : k + " = " + JSON.stringify(x);
        },
      );
    },
  };
}
export const swissRedRailCase = study({
  id: "CTRL-01",
  slug: "swiss-red-rail",
  category: "media",
  title: text("Shape Shift", "图形变奏"),
  hint: text("Hover to preview, click to keep", "悬停预览，点击选定"),
  task: text(
    "Move between the four names to rearrange the same 36 loops.",
    "划过四个名称，看同一组线条如何重新排列。",
  ),
  how: text(
    "Morph 36 persistent SVG ellipses by translating, rotating and scaling each in sequence. Stagger over the first 8% of the duration. Keep labels still. Hover previews, click or arrow keys commit, leaving restores the selection.",
    "让 36 个 SVG 椭圆按顺序平移、旋转和缩放，在总时长的前 8% 内依次起动。文字固定。悬停预览，点击或方向键选定，离开回到选中图形。",
  ),
  scenes: [
    ["horizontal", "Standard", "标准"],
    ["buttons", "Inverted", "反色"],
  ],
  duration: 480,
  second: ["thickness", "Stroke weight", "笔画粗细", "px", 1, 5, 2],
  use: text(
    "Preview a small set of visual options.",
    "少量图形选项的即时预览。",
  ),
  avoid: text(
    "Dense text menus where motion competes with reading.",
    "需要快速阅读的密集菜单。",
  ),
});
export const vinylCase = study({
  id: "CTRL-03",
  slug: "vinyl-sleeve",
  category: "media",
  title: text("Sleeve Study", "黑胶唱片"),
  hint: text("Click to slide the record out", "点击抽出或收回唱片"),
  task: text(
    "Hover for a glimpse of the record. Click to pull it out, then click again to return it.",
    "悬停时唱片稍稍露出，点击抽出，再点一次收回。",
  ),
  how: text(
    "Layer a record behind a square sleeve. Separate by 41% at rest and 58% on hover. Split the travel equally in opposite directions. Rotate the record by 1.65 degrees per percentage point of separation. Click toggles full travel.",
    "在方形封套后放一张黑胶。静止露出 41%，悬停露出 58%，点击切换至完整行程。两层各向相反方向走一半，每增加一个百分点，唱片转动 1.65 度。",
  ),
  scenes: [
    ["blue", "Interval", "间奏"],
    ["rose", "Spheres", "星球"],
  ],
  duration: 680,
  second: ["travel", "Separation", "抽出距离", "%", 60, 98, 82],
  use: text(
    "Album art and layered product previews.",
    "专辑封面或分层产品预览。",
  ),
  avoid: text(
    "Controls that actually start audio playback.",
    "需要明确播放反馈的音频控制。",
  ),
});
export const fanCase = study({
  id: "GRID-04",
  slug: "photo-fan",
  category: "media",
  title: text("Contact Prints", "相纸扇展"),
  hint: text("Move across the prints", "划过照片，点击选定"),
  task: text(
    "Lift a print out of the stack. Its neighbors move aside while the pointer stays over a fixed target.",
    "划过照片时，当前照片抬起，两侧照片让出空间。",
  ),
  how: text(
    "Use three fixed button hit areas. Rotate prints from their bottom edges. Raise and straighten the active print at 1.13×, slide neighbors aside at 0.9×. Click to pin or release. Escape clears the selection.",
    "用三个位置固定的按钮承接指针。照片绕底边旋转，当前照片扶正上提并放大至 1.13 倍，邻片退至 0.9 倍并侧移。点击固定或收回，Esc 取消。",
  ),
  scenes: [
    ["alpine", "Alpine", "山野"],
    ["city", "Urban", "城市"],
  ],
  duration: 540,
  second: ["spread", "Fan angle", "展开角度", "°", 6, 24, 17],
  use: text("Small photography collections.", "三张一组的照片集。"),
  avoid: text(
    "Comparisons requiring all details at once.",
    "需要同时看清全幅的对照图。",
  ),
});
