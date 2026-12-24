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
        /(lang|sceneId|duration|spread|thickness|travel|depth|threshold|aperture)\s*=\s*("[^"]+"|\d+)/g,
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
export const yearbookCalendarCase = study({
  id: "CRAFT-01",
  slug: "yearbook-calendar",
  category: "control",
  title: text("Yearbook Calendar", "年册台历"),
  hint: text("Swap year volume or flip month pages", "切年换册，切月翻页"),
  task: text(
    "Years behave like separate hardcover volumes; months flip as ring-bound pages; days stamp cleanly onto paper.",
    "每一年是一本独立年册，每月是一页装订纸张。切年换册，切月真 3D 翻页，选日盖章落定。",
  ),
  how: text(
    "Slide entire year volumes off/on the desk with weighted tilt and spine color change. Queue interruptible 3D rotateX page flips around the top wire-o rings with front/back shading. Stamp selected days with a crisp spring ring.",
    "切换年份时整本年册带着重量感与书脊色标滑出换入。切换月份时绕顶部装订环执行可打断的 3D 翻页队列（含正反纸面与明暗遮挡），支持连续快翻。点击日期压印落点圆环。",
  ),
  scenes: [
    ["editorial", "Paper desk", "纸面桌面"],
    ["night", "Darkroom", "暗房桌面"],
  ],
  duration: 560,
  second: ["depth", "Perspective depth", "翻页景深", "", 8, 32, 18],
  use: text(
    "Date pickers and planners where temporal hierarchy matters.",
    "需要清晰感知年/月/日空间层级的日期选择与日程规划。",
  ),
  avoid: text(
    "High-frequency data-entry forms expecting instant keyboard typing.",
    "追求极速纯键盘录入的密集后台表单。",
  ),
});
export const ticketTearCase = study({
  id: "CRAFT-02",
  slug: "ticket-tear",
  category: "feedback",
  title: text("Perforated Ticket", "齿孔票根"),
  hint: text("Drag or click the stub to tear", "拖动或点击副联撕开确认"),
  task: text(
    "Replace a cold confirm modal with a physical perforated stub you can pull, cancel mid-way, or tear off and reattach.",
    "用可拉动、可反悔的齿孔票根替代冰冷的确认弹窗。未过阈值松手弹性复原，撕断后盖章并可随时拼回。",
  ),
  how: text(
    "Use pointer capture on the stub to map drag distance to rightward pull, clockwise tilt, and subtle counter-tension recoil on the main ticket. Snap back elastically before the threshold. On commit, detach the stub, stamp the ticket, and offer an undo reattach action.",
    "在副联上使用 Pointer Capture，将拖拽进度实时映射为右移、顺时针倾角与主联微反冲。未达阈值松手弹性弹回；过阈值或点击提交时副联脱离退场，主联盖下验票/归档章并给出撤销拼回入口。",
  ),
  scenes: [
    ["exhibit", "Exhibition pass", "展览入场券"],
    ["archive", "Archive slip", "归档凭证"],
  ],
  duration: 480,
  second: ["threshold", "Tear threshold", "撕开阈值", "%", 45, 85, 68],
  use: text(
    "High-stakes confirmations with memorable ritual and safe undo.",
    "需要仪式感、防误触且支持撤销的重要确认动作。",
  ),
  avoid: text(
    "Routine batch actions repeated dozens of times per minute.",
    "每分钟需要重复几十次的高频批量操作。",
  ),
});
export const indexCardsCase = study({
  id: "CRAFT-03",
  slug: "index-cards",
  category: "nav",
  title: text("Index Card Stack", "索引卡片盒"),
  hint: text("Hover tabs to peek, click to pull forward", "悬停探出，点击抽到最前"),
  task: text(
    "Navigate categories through stacked archival cards with staggered folder tabs instead of a flat tab bar.",
    "用带错位标签耳的档案卡片叠层替代扁平 Tab 栏，悬停轻探、点击将整张卡片抽到最前。",
  ),
  how: text(
    "Position cards in a depth-ordered stack with staggered tabs. Hover lifts recessed tabs to invite inspection. Selection pulls the active card to scale 1 at y=0 while receding siblings shrink, darken, and drift upward smoothly.",
    "卡片按层级堆叠并错开顶部标签耳。悬停后排标签时轻抬预览；点击或方向键切换后，目标卡平滑拉至最前放大恢复全亮，其余卡片依次缩退压暗退居后方。",
  ),
  scenes: [
    ["paper", "Card stock", "纸质档案"],
    ["monolith", "Studio dark", "暗色展柜"],
  ],
  duration: 440,
  second: ["spread", "Stack depth", "堆叠间距", "", 4, 12, 7],
  use: text(
    "Small curated sets of 3–5 chapters, modes, or specifications.",
    "3–5 组精选章节、模式或规格卡片的切换。",
  ),
  avoid: text(
    "Large navigation trees with more than 6 top-level groups.",
    "超过 6 组的大规模导航菜单。",
  ),
});
export const focusRingCase = study({
  id: "CRAFT-04",
  slug: "focus-ring",
  category: "control",
  title: text("Optical Focus Ring", "光学对焦环"),
  hint: text("Drag the knurled ring to pull focus", "拖动对焦环拉动前后景深"),
  task: text(
    "Pull manual lens focus across two optical planes using a knurled perspective ring with live rangefinder lock feedback.",
    "像操作手动定焦镜头一样拨动滚花对焦环，在前景与远景之间平滑拉动景深，合焦瞬间准星锁红。",
  ),
  how: text(
    "Map horizontal drag or preset buttons (0.8m / 2.4m / ∞) to opposing blur and subtle optical breathing across foreground and background layers. Compress tick opacity toward the cylindrical edges and snap the reticle crimson when locked on a sharp plane.",
    "将水平拖拽与快捷档位（0.8m / 2.4m / ∞）映射为前景与远景相反方向的实时模糊与微幅呼吸缩放。刻度环按圆柱透视向两端衰减；落入合焦区间时中央准星瞬间变红锁定。",
  ),
  scenes: [
    ["architecture", "Photo + Type", "实景与文字"],
    ["type", "Layered type", "双层字体"],
  ],
  duration: 420,
  second: ["aperture", "Blur strength", "景深虚化", "px", 3, 12, 7],
  use: text(
    "Expressive range controls for depth, focus, blend, or balance.",
    "适合表达景深、聚焦、融合度或前后权重的连续调节控件。",
  ),
  avoid: text(
    "Forms that require exact multi-digit numeric input.",
    "要求精确输入多位数字的工程表单。",
  ),
});
