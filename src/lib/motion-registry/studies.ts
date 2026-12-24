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
        /(lang|sceneId|duration|spread|thickness|travel|depth|threshold|aperture|fold|recoil|boost|elastic|stagger|stretch|tilt|sweep|sheen|width|fine|shake|angle|pull|gap|lift|radius|scale|overshoot|rise|speed|snap|amp|blur|detent|zoom)\s*=\s*("[^"]+"|\d+)/g,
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
export const dogEarBookmarkCase = study({
  id: "CRAFT-05",
  slug: "dog-ear-bookmark",
  category: "control",
  title: text("Folded Leaf", "折角书签"),
  hint: text("Hover, drag, or click the corner", "悬停、拖动或点击折下书角"),
  task: text(
    "Bookmark a reading page by folding down its top-right corner with real diagonal crease shading instead of toggling a flat star.",
    "通过直接折下右上书角来收藏页面，保留纸背反面与折痕阴影，替代冰冷的图标涂色。",
  ),
  how: text(
    "Clip the page polygon diagonally while growing a shaded paper-back flap and radial crease shadow. Hover peeks at 36%, drag maps continuously, releasing below 42% springs flat, clicking commits the fold.",
    "用对角 clip-path 与渐变纸背三角同步折合，悬停轻掀 36%，拖拽实时跟随，未过 42% 弹性抚平，点击锁定折角与底部页码红点。",
  ),
  scenes: [
    ["paper", "Cotton leaf", "棉纸白页"],
    ["obsidian", "Night leaf", "暗色页张"],
  ],
  duration: 440,
  second: ["fold", "Fold depth", "折角尺寸", "cqw", 12, 26, 19],
  use: text(
    "Editorial readers, saved essays, and printable notes.",
    "长文阅读器、文章收藏与电子书签。",
  ),
  avoid: text(
    "Dense table rows where corners clip neighboring controls.",
    "空间极度拥挤、容易遮挡相邻控件的表格行。",
  ),
});
export const holdToSealCase = study({
  id: "CRAFT-06",
  slug: "hold-to-seal",
  category: "feedback",
  title: text("Hold to Seal", "长按确认"),
  hint: text("Press and hold to confirm, release to cancel", "长按蓄力确认，提前松手回弹"),
  task: text(
    "Replace accidental-click popups with a smooth hold-to-confirm pill that fills continuously and recoils if you let go early.",
    "用连续蓄力的长按按钮替代打断心流的二次弹窗，提前松手平滑回弹，满格瞬间扩散光环并落定勾选。",
  ),
  how: text(
    "Drive progress from 0 to 1 in rAF while pressing pointer or Space/Enter. Sync both the pill fill and circular progress ring. Release before 1 to smoothly unwind; reach 1 to trigger a crisp expanding halo and checkmark.",
    "按住期间用 rAF 连续推进填充条与圆环进度。未满松手按阻尼曲线平滑回退；满格时触发一圈克制的扩散光环与状态灯切换。",
  ),
  scenes: [
    ["publish", "Publish", "发布确认"],
    ["delete", "Destructive", "危险删除"],
  ],
  duration: 860,
  second: ["recoil", "Release recoil", "回弹时长", "ms", 120, 500, 260],
  use: text(
    "Irreversible publishes, deletions, and financial commits.",
    "发布、永久删除、转账等高风险防误触确认。",
  ),
  avoid: text(
    "Everyday toggles that users click dozens of times in a row.",
    "需要连续快速点击的日常高频操作。",
  ),
});
export const magneticDockCase = study({
  id: "CRAFT-07",
  slug: "magnetic-dock",
  category: "nav",
  title: text("Magnetic Dock", "磁吸工具坞"),
  hint: text("Glide across icons for proximity lift", "划过图标感受高斯放大"),
  task: text(
    "A floating porcelain tool dock where icons swell smoothly along a Gaussian curve around the cursor and snap back on leave.",
    "悬浮瓷白工具坞，光标划过时周围图标按高斯钟形曲线平滑放大抬升，移开柔和归位。",
  ),
  how: text(
    "Compute normalized pointer distance to each icon slot and map exp(-d² / 1.35) to scale, liftY, and soft depth shadow. Leave restores resting state smoothly; click commits selection and active dot.",
    "根据指针到各图标中心的距离实时计算高斯衰减权重，驱动缩放、上提与投影同步变化。移出后柔和归位，点击切换选中态与指示点。",
  ),
  scenes: [
    ["light", "Porcelain", "瓷白浅色"],
    ["dark", "Anodized", "暗色金属"],
  ],
  duration: 320,
  second: ["boost", "Magnification", "放大倍率", "%", 20, 75, 46],
  use: text(
    "Compact creative toolbars and floating app docks.",
    "创意软件底栏、快捷工具坞与编辑器导航。",
  ),
  avoid: text(
    "Long text navigation links where scale shifts hurt scanning.",
    "以长文字为主的常规顶部导航栏。",
  ),
});
export const prismDimmerCase = study({
  id: "CRAFT-08",
  slug: "prism-dimmer",
  category: "control",
  title: text("Elastic Dimmer", "橡皮筋调光"),
  hint: text("Drag vertically and pull past 0% or 100%", "上下拖动，越界拉出阻尼弹性"),
  task: text(
    "A tactile vertical dimmer column with real rubber-band overscroll stretch past its min and max bounds.",
    "像控制中心一样的垂直调光柱，拖到 0% 或 100% 之外仍能拉出柔和橡皮筋形变并弹性归位。",
  ),
  how: text(
    "Map vertical drag directly to 0–100% fill height, ambient glow, and sun icon scale/rotation. Past bounds, apply opposing scaleY stretch and scaleX compression anchored at the opposite end, rebounding via spring curve on release.",
    "垂直拖拽实时映射填充高度、环境柔光与太阳图标微旋转。越界时以对侧边缘为锚点施加纵向拉伸与横向微收，松手按弹簧曲线回弹。",
  ),
  scenes: [
    ["studio", "Studio white", "影棚白光"],
    ["warm", "Warm amber", "暗房暖光"],
  ],
  duration: 380,
  second: ["elastic", "Overscroll", "越界弹性", "%", 4, 18, 10],
  use: text(
    "Volume, brightness, opacity, and tactile touch sliders.",
    "亮度、音量、透明度等需要手感边界反馈的连续调节器。",
  ),
  avoid: text(
    "Ultra-precise engineering values needing decimal typing.",
    "需要键盘输入多位小数的精确参数框。",
  ),
});
export const flipClockTileCase = study({
  id: "CRAFT-09",
  slug: "flip-clock-tile",
  category: "control",
  title: text("Split-Flap Counter", "机械翻牌数"),
  hint: text("Step or jump to flip both halves", "增减或跳转，感受机械双瓣翻牌"),
  task: text(
    "Two ceramic numeral tiles with hinged center pins that drop and snap like a Zürich station clock.",
    "两枚带中轴销钉的极简翻牌数字，切换时上半瓣下落遮暗、下半瓣弹性扣合。",
  ),
  how: text(
    "Split each digit into top and bottom 50% halves. On change, drop the old top flap 0 to -90deg with subtle shading, then swing the new bottom flap from 90deg to 0. Stagger tens and ones columns cleanly.",
    "将每位数字拆成上下两半，变化时旧上半瓣下翻至 -90° 并压暗，新下半瓣从 90° 弹性落平；十位与个位错峰起动。",
  ),
  scenes: [
    ["ivory", "Porcelain", "瓷白浅色"],
    ["graphite", "Graphite", "石墨暗色"],
  ],
  duration: 420,
  second: ["stagger", "Column stagger", "位间错峰", "ms", 0, 100, 45],
  use: text(
    "Hero counters, timers, seats left, and departure boards.",
    "倒计时、余票数、核心指标牌与时刻表。",
  ),
  avoid: text(
    "High-frequency telemetry updating dozens of times per second.",
    "每秒刷新几十次的实时监控数字。",
  ),
});
export const pullToRefreshCase = study({
  id: "CRAFT-10",
  slug: "pull-to-refresh",
  category: "feedback",
  title: text("Spoke Pull Refresh", "阻尼下拉刷新"),
  hint: text("Drag the list down or click refresh", "下拉列表点亮棘轮或点刷新"),
  task: text(
    "Nonlinear rubber-band pull reveals a 12-spoke Swiss spinner whose ticks illuminate one by one until committing.",
    "非线性阻尼下拉露出 12 齿极简棘轮，随拉动距离逐格点亮，达阈值松手悬停旋转并插入新条目。",
  ),
  how: text(
    "Map downward drag through exponential resistance so pull feels heavier near the threshold. Light each of the 12 spokes progressively, spin while fetching, then smoothly slide a fresh entry into the feed.",
    "使用指数阻尼曲线让下拉越接近阈值越沉稳。按进度逐格点亮 12 根刻度，触发后悬停旋转并柔和插入新条目。",
  ),
  scenes: [
    ["feed", "Journal", "设计日志"],
    ["inbox", "Inbox", "收件箱"],
  ],
  duration: 420,
  second: ["threshold", "Trigger pull", "触发阈值", "%", 36, 80, 56],
  use: text(
    "Mobile feeds, timelines, and message lists.",
    "移动端信息流、时间线与消息列表。",
  ),
  avoid: text(
    "Fixed dashboards where manual refresh buttons are faster.",
    "固定桌面仪表盘中的高频刷新。",
  ),
});
export const spatialPillTabsCase = study({
  id: "CRAFT-11",
  slug: "spatial-pill-tabs",
  category: "nav",
  title: text("Liquid Pill Tabs", "液态胶囊切换"),
  hint: text("Switch tabs to feel subtle stretch", "切换标签感受胶囊拉伸落定"),
  task: text(
    "A floating porcelain pill glides across segments with a brief horizontal stretch mid-flight and a gentle spring settle.",
    "悬浮瓷白胶囊在轨道内横向滑行，途中轻微拉长产生液态张力，落位时阻尼收束。",
  ),
  how: text(
    "Translate the shared pill indicator by index × 100%, pulse subtle scaleX elongation and scaleY thinning during transit, and settle with a damped spring curve while cross-fading the detail card.",
    "指示胶囊按索引横向平移，切换瞬间施加短暂横向拉伸与纵向微收，以弹簧曲线落位并淡入下方内容。",
  ),
  scenes: [
    ["glass", "Porcelain", "瓷白浅色"],
    ["night", "Obsidian", "暗色玻璃"],
  ],
  duration: 360,
  second: ["stretch", "Liquid stretch", "拉伸幅度", "%", 0, 28, 14],
  use: text(
    "Clean 3–5 option view switchers and segmented controls.",
    "3–5 项的分段控件与视图切换。",
  ),
  avoid: text(
    "Multi-row or scrolling tab bars with variable widths.",
    "宽度不一、需要换行或长距离滚动的标签栏。",
  ),
});
export const cardDeckSwipeCase = study({
  id: "CRAFT-12",
  slug: "card-deck-swipe",
  category: "media",
  title: text("Print Deck Swipe", "画片叠层甩卡"),
  hint: text("Drag the top card left or right", "左右拖动或点击箭头切卡"),
  task: text(
    "Swipe the top print away around a low pivot while the card underneath rises and scales forward synchronously.",
    "围绕底部支点左右甩出顶层画片，底层下一张随拖拽进度实时上浮放大补位。",
  ),
  how: text(
    "Bind drag offset to top-card translateX and rotation, while mapping |dx| progress to lift and scale up the rear stack. Past threshold, fling off-stage and cycle the card smoothly to the back.",
    "将水平位移绑定至顶卡平移与倾角，同时实时驱动后排卡片缩放上提。过阈值飞离并循环归入栈底。",
  ),
  scenes: [
    ["prints", "Photo prints", "摄影画片"],
    ["minimal", "Swiss plates", "纯色版式"],
  ],
  duration: 420,
  second: ["tilt", "Drag tilt", "拖拽倾角", "°", 6, 24, 14],
  use: text(
    "Curated decks, photo stacks, and flashcard review.",
    "精选图组浏览、闪卡复习与推荐卡片栈。",
  ),
  avoid: text(
    "Lists where users need to compare many items simultaneously.",
    "需要同时横向对比多条信息的表格视图。",
  ),
});
export const rotaryKnobCase = study({
  id: "CRAFT-13",
  slug: "rotary-knob",
  category: "control",
  title: text("Machined Knob", "精密旋钮"),
  hint: text("Drag vertically, scroll, or pick a stop", "上下拖动、滚轮或点击档位"),
  task: text(
    "A Braun-inspired tactile dial with fixed overhead specular shading and progressive vermilion tick illumination.",
    "致敬博朗工业设计的精密旋钮，顶部光影恒定不动，旋转时外圈 25 道刻度逐格点亮红标。",
  ),
  how: text(
    "Keep the subtle machined highlight stationary on the knob base while rotating only the inner cap and red index dot. Illuminate radial ticks progressively up to the current percentage.",
    "保留旋钮底座的固定受光高光，仅旋转内部指针盖帽与红标；外圈刻度随当前数值逐格亮起。",
  ),
  scenes: [
    ["braun", "Aluminum", "瓷白铝感"],
    ["studio", "Console dark", "暗色控制台"],
  ],
  duration: 360,
  second: ["sweep", "Sweep angle", "旋转行程", "°", 180, 300, 270],
  use: text(
    "Audio gain, intensity dials, temperature, and studio tools.",
    "音频增益、强度、色温与创意参数调节。",
  ),
  avoid: text(
    "Long linear timelines or multi-thumb range selection.",
    "长距离时间轴或双滑块区间选择。",
  ),
});
export const peelStickerCase = study({
  id: "CRAFT-14",
  slug: "peel-sticker",
  category: "media",
  title: text("Collector Badge", "可揭徽章"),
  hint: text("Hover for sheen, drag up to peel off", "悬停扫光，上拖揭开看底标"),
  task: text(
    "Peel back a matte collector badge with shifting foil sheen and underside roll to uncover a hidden vermilion stamp.",
    "悬停触发金属扫光与轻掀，向上拖拽实时揭开徽章并露出底下的隐藏印记，点击可随时贴回。",
  ),
  how: text(
    "Clip the circular badge bottom-up along a soft roll bar proportional to drag progress, shifting an angled sheen band across the surface. Release early to snap flat; cross 42% to peel completely aside.",
    "按拖拽进度从下往上裁切圆标并同步呈现卷边阴影与扫光，未过 42% 松手贴回，揭开后露出底层印记。",
  ),
  scenes: [
    ["foil", "Matte black", "哑黑徽章"],
    ["paper", "Porcelain", "瓷白徽章"],
  ],
  duration: 460,
  second: ["sheen", "Sheen strength", "光泽强度", "%", 20, 100, 70],
  use: text(
    "Easter eggs, reveal badges, passes, and playful confirmations.",
    "彩蛋揭晓、限量徽章、凭证核验与趣味交互。",
  ),
  avoid: text(
    "Critical controls whose action must always be visible at rest.",
    "默认态就必须一眼看清操作结果的關鍵表单控件。",
  ),
});
export const rubberToggleCase = study({
  id: "CRAFT-15",
  slug: "rubber-toggle",
  category: "control",
  title: text("Rubber Toggle", "橡皮筋开关"),
  hint: text("Press, drag, or click to stretch and snap", "按住拉伸、拖动或点击切换"),
  task: text(
    "A tactile toggle whose knob stretches smoothly while held and snaps across with subtle spring overshoot.",
    "按住时滑块横向蓄力拉长，松手或切换时带阻尼弹性滑向对侧。",
  ),
  how: text(
    "Widen the knob on pointerdown and support direct horizontal drag across the track. Settle with a damped spring transform on release.",
    "按下瞬间拉伸圆钮宽度并支持水平拖拽进度映射，松手按弹簧曲线回弹落位。",
  ),
  scenes: [
    ["light", "Porcelain", "瓷白浅色"],
    ["dark", "Obsidian", "曜黑深色"],
  ],
  duration: 340,
  second: ["stretch", "Press stretch", "按压拉伸", "%", 10, 48, 28],
  use: text("Primary binary settings and hardware-style switches.", "关键开关与硬件拟物切换。"),
  avoid: text("Compact dense table rows with tiny checkboxes.", "空间极小的密集表格勾选。"),
});
export const morphFabCase = study({
  id: "CRAFT-16",
  slug: "morph-fab",
  category: "nav",
  title: text("Morphing Pill", "变形悬浮钮"),
  hint: text("Tap plus to expand into a quick toolbar", "点击加号展开快捷胶囊"),
  task: text(
    "A circular action button expands horizontally into a clean porcelain or obsidian toolbar pill.",
    "圆形加号按钮原地横向形变为极简工具胶囊，操作后平滑收拢。",
  ),
  how: text(
    "Animate shell width from square circle to pill width while rotating the plus icon out and fading toolbar actions in with a brief stagger.",
    "同步过渡外壳宽度与内部加号旋转退场，动作项微延迟淡入，收起时逆向还原。",
  ),
  scenes: [
    ["obsidian", "Obsidian", "曜黑胶囊"],
    ["porcelain", "Porcelain", "瓷白胶囊"],
  ],
  duration: 380,
  second: ["width", "Open width", "展开宽度", "cqw", 56, 78, 66],
  use: text("Floating quick-create actions and compact mobile toolbars.", "悬浮新建入口与移动端快捷栏。"),
  avoid: text("Menus with more than 4–5 secondary actions.", "超过 5 项的复杂二级菜单。"),
});
export const scrubberBarCase = study({
  id: "CRAFT-17",
  slug: "scrubber-bar",
  category: "control",
  title: text("Precision Scrubber", "精密时间轴"),
  hint: text("Drag sideways; pull down for 0.25x fine control", "左右拖动，下拉切至 0.25× 微调"),
  task: text(
    "A media scrubber that thickens under your pointer and switches to 0.25x fine speed when pulled vertically.",
    "拖拽时进度轨微微增厚，向下拉偏离轨道自动进入 0.25× 精密微调模式。",
  ),
  how: text(
    "Track vertical pointer offset during scrub to toggle fine multiplier while keeping scrub position continuous and glitch-free.",
    "拖动期间监听垂直偏移切换微调倍率，保持时间位置连续无跳变。",
  ),
  scenes: [
    ["light", "Porcelain", "瓷白浅色"],
    ["dark", "Obsidian", "曜黑深色"],
  ],
  duration: 280,
  second: ["fine", "Fine trigger", "微调距离", "px", 24, 90, 50],
  use: text("Audio/video timelines and precision range seeking.", "音视频播放进度与精确拖动定位。"),
  avoid: text("Discrete step selectors with only 3–4 choices.", "只有少数离散档位的选择器。"),
});
export const pinPadCase = study({
  id: "CRAFT-18",
  slug: "pin-pad",
  category: "feedback",
  title: text("Tactile PIN Pad", "触感数字锁"),
  hint: text("Enter 2026 to unlock, or wrong code to shake", "输入 2026 解锁，输错触发抖动"),
  task: text(
    "Minimal circular keypad with spring-popping indicator dots, crisp shake feedback on mismatch, and green unlock state.",
    "圆形极简数字键盘，圆点随输入弹性点亮，错误时横向阻尼抖动并清空。",
  ),
  how: text(
    "Pop each dot on entry with overshoot scaling, trigger damped horizontal keyframes on wrong passcode, and clear smoothly.",
    "输入时圆点过冲放大，校验失败执行横向阻尼摇晃动画并自动复位。",
  ),
  scenes: [
    ["paper", "Paper", "瓷白浅色"],
    ["dark", "Obsidian", "曜黑深色"],
  ],
  duration: 360,
  second: ["shake", "Error shake", "错误抖幅", "px", 4, 20, 10],
  use: text("Short verification codes and lock-screen style confirmation.", "短口令验证与锁屏式确认。"),
  avoid: text("Long alphanumeric password entry.", "需要完整键盘输入的复杂密码。"),
});
export const colorSwatchFanCase = study({
  id: "CRAFT-19",
  slug: "color-swatch-fan",
  category: "media",
  title: text("Color Swatch Fan", "色卡展开扇"),
  hint: text("Click blades to inspect, or toggle fold", "点击色片抬起，或折叠收起"),
  task: text(
    "A physical Pantone-inspired color deck that fans out from a bottom pin and elevates the chosen swatch.",
    "围绕底部铆钉扇形展开的色卡组，点击任意色片抬升置顶并展示色值。",
  ),
  how: text(
    "Rotate blades around a shared lower transform-origin, lifting and promoting the active swatch z-index cleanly.",
    "所有色片共享底部旋转锚点，展开时按对称角度摊开，选中片轻微上提置顶。",
  ),
  scenes: [
    ["swiss", "Swiss tones", "瑞士配色"],
    ["neutral", "Neutrals", "中性灰阶"],
  ],
  duration: 420,
  second: ["angle", "Spread angle", "展开夹角", "°", 8, 22, 14],
  use: text("Theme pickers, material swatches, and brand palettes.", "主题配色选择、材质色板与品牌色展示。"),
  avoid: text("Color pickers requiring arbitrary hex spectrum selection.", "需要任意拾取百万色的专业调色板。"),
});
export const magneticButtonCase = study({
  id: "CRAFT-20",
  slug: "magnetic-button",
  category: "control",
  title: text("Magnetic CTA", "磁吸按钮"),
  hint: text("Move cursor inside the dashed ring", "在虚线圈内移动感受磁吸偏移"),
  task: text(
    "A primary pill button gently attracted toward the pointer with inner-label parallax and spring return on exit.",
    "光标靠近时按钮与内部文字按不同权重轻柔跟随吸附，离开后弹性归位。",
  ),
  how: text(
    "Map normalized cursor position inside the stage to button translate and a smaller inner label offset, rebounding with overshoot on leave.",
    "将舞台内归一化光标坐标映射为按钮位移与更小幅度的文字视差，移出时过冲回弹。",
  ),
  scenes: [
    ["ink", "Carbon", "碳黑按钮"],
    ["porcelain", "Porcelain", "瓷白按钮"],
  ],
  duration: 360,
  second: ["pull", "Magnetic pull", "吸附幅度", "px", 8, 32, 18],
  use: text("Hero CTAs and signature landing page actions.", "首屏主按钮与品牌展示型行动入口。"),
  avoid: text("Form submit buttons stacked in tight toolbars.", "密集工具栏内连续排列的普通按钮。"),
});
export const toastStackCase = study({
  id: "CRAFT-21",
  slug: "toast-stack",
  category: "feedback",
  title: text("Stacked Toasts", "层叠通知栈"),
  hint: text("Hover or tap to fan out notifications", "悬停或点击将堆叠通知扇形展开"),
  task: text(
    "Multiple status notices stack compactly in depth and fan smoothly apart on hover or tap.",
    "多条通知以景深叠层安静停靠，悬停或点击时平滑摊开为可读列表。",
  ),
  how: text(
    "Compute vertical offset, scale, and opacity from stack depth; switch spacing smoothly between collapsed stack and fanned list.",
    "按层级深度计算纵向偏移、缩放与透明度，在紧凑叠放与展开列表间连续过渡。",
  ),
  scenes: [
    ["light", "Porcelain", "瓷白浅色"],
    ["dark", "Obsidian", "曜黑深色"],
  ],
  duration: 380,
  second: ["gap", "Expanded gap", "展开间距", "px", 4, 24, 12],
  use: text("Transient save confirmations and stacked background events.", "保存提示、导出完成等非阻塞通知。"),
  avoid: text("Critical blocking errors requiring immediate reading.", "需要用户立刻阻断处理的严重报错。"),
});
export const stepperRollerCase = study({
  id: "CRAFT-22",
  slug: "stepper-roller",
  category: "control",
  title: text("Odometer Stepper", "滚轮步进器"),
  hint: text("Step through 0–9 and bump the edges", "增减滚动数字，到边界轻撞回弹"),
  task: text(
    "A porcelain capsule stepper where digits scroll smoothly vertically and gently bump when hitting 0 or 9.",
    "极简胶囊步进器，数字纵向滚轮切换，触及 0 或 9 边界时产生轻柔碰撞回弹。",
  ),
  how: text(
    "Slide a vertical 0–9 digit strip inside an overflow-clipped window and apply a brief horizontal nudge when stepping past bounds.",
    "在裁剪窗口内平移 0–9 数字带，越界操作时对容器施加短暂水平弹撞反馈。",
  ),
  scenes: [
    ["porcelain", "Porcelain", "瓷白浅色"],
    ["dark", "Obsidian", "曜黑深色"],
  ],
  duration: 300,
  second: ["elastic", "Edge bump", "边界回弹", "px", 2, 16, 8],
  use: text("Quantity selectors, seat counts, and short bounded ranges.", "数量增减、人数选择与短区间步进。"),
  avoid: text("Arbitrary large numbers like prices or zip codes.", "需要直接键入的大数字输入。"),
});
export const accordionSheetsCase = study({
  id: "CRAFT-23",
  slug: "accordion-sheets",
  category: "nav",
  title: text("Elevated Accordion", "浮起折叠板"),
  hint: text("Open a sheet to lift it above siblings", "展开任意条目感受轻抬与让位"),
  task: text(
    "Accordion rows behave like stacked paper sheets: the open item lifts slightly while its neighbors glide aside.",
    "折叠项宛如独立纸片，展开时自身微抬放大并加深投影，相邻条目顺畅让位。",
  ),
  how: text(
    "Use grid-template-rows 0fr→1fr for silky height expansion while simultaneously rotating the plus icon and elevating the active card.",
    "用 grid-template-rows 实现顺滑高度过渡，同时驱动加号收拢与当前卡片浮起阴影。",
  ),
  scenes: [
    ["paper", "Paper", "瓷白浅色"],
    ["dark", "Obsidian", "曜黑深色"],
  ],
  duration: 360,
  second: ["lift", "Active lift", "浮起高度", "px", 0, 16, 6],
  use: text("FAQs, progressive settings disclosure, and spec sheets.", "FAQ、渐进式设置披露与参数说明。"),
  avoid: text("Deeply nested multi-level accordion trees.", "超过两层的复杂嵌套折叠。"),
});
export const spotlightCardCase = study({
  id: "CRAFT-24",
  slug: "spotlight-card",
  category: "media",
  title: text("Specular Card", "随光浮面"),
  hint: text("Move cursor across the surface", "移动光标感受光斑与微倾"),
  task: text(
    "A matte collector card with cursor-tracked radial light and gentle 3D surface tilt.",
    "哑光展示卡片随光标实时移动柔光高光，并呈现克制的 3D 微倾反馈。",
  ),
  how: text(
    "Update radial-gradient coordinates and subtle rotateX/rotateY angles on pointermove, smoothly leveling on pointerleave.",
    "指针移动时同步更新径向渐变中心与小角度 rotateX/rotateY，移出后平滑回平。",
  ),
  scenes: [
    ["dark", "Obsidian", "曜黑表面"],
    ["light", "Porcelain", "瓷白表面"],
  ],
  duration: 260,
  second: ["radius", "Light radius", "光斑半径", "cqw", 24, 64, 42],
  use: text("Feature showcases, membership passes, and hero cards.", "核心特性卡片、电子凭证与展示封面。"),
  avoid: text("Dense reading paragraphs where glare hurts legibility.", "大段长文阅读卡片。"),
});
export const slideToUnlockCase = study({
  id: "CRAFT-25",
  slug: "slide-to-unlock",
  category: "feedback",
  title: text("Slide to Confirm", "滑动确认条"),
  hint: text("Drag the thumb all the way across", "向右滑动圆钮到底完成确认"),
  task: text(
    "Prevent accidental commits with a smooth pill track where progress fades the prompt and snaps back before the threshold.",
    "向右拖拽圆钮逐步填充并淡出提示字样，未达阈值松手回弹，滑满锁定完成态。",
  ),
  how: text(
    "Capture pointer drags along the track width, cross-fade the centered prompt, and snap to completion past the threshold percentage.",
    "基于轨道宽度实时映射拖拽进度与文案透明度，超过阈值锁定终态并提供重置。",
  ),
  scenes: [
    ["confirm", "Neutral", "默认确认"],
    ["alert", "Vermilion", "高危确认"],
  ],
  duration: 420,
  second: ["threshold", "Commit point", "触发阈值", "%", 65, 96, 86],
  use: text("High-stakes publish, payout, or destructive reset actions.", "高风险发布、打款或重置操作。"),
  avoid: text("Frequent routine actions needing one-tap speed.", "需要单次快速点击的日常高频动作。"),
});
export const elasticDrawerCase = study({
  id: "CRAFT-26",
  slug: "elastic-drawer",
  category: "nav",
  title: text("Layered Sheet", "景深抽屉"),
  hint: text("Open the bottom sheet to recede the view", "拉出抽屉观察底层画布缩退"),
  task: text(
    "Opening a bottom sheet gently scales down and dims the underlying screen for unmistakable spatial depth.",
    "底部抽屉滑出时底层视图同步缩小、圆角化并压暗，建立清晰的空间层次。",
  ),
  how: text(
    "Synchronize sheet translateY(104% → 0) with backdrop scale(1 → scale) and subtle brightness dimming along one shared easing curve.",
    "用同一条阻尼曲线同步驱动抽屉上移与底层画布缩退变暗。",
  ),
  scenes: [
    ["light", "Porcelain", "瓷白浅色"],
    ["dark", "Obsidian", "曜黑深色"],
  ],
  duration: 420,
  second: ["scale", "Backdrop scale", "底层缩放", "%", 86, 98, 93],
  use: text("Mobile modals, secondary editors, and contextual sheets.", "移动端半屏弹窗与上下文操作面板。"),
  avoid: text("Tiny inline popovers or single-line tooltips.", "简单的轻量气泡提示。"),
});
export const gaugeMeterCase = study({
  id: "CRAFT-27",
  slug: "gauge-meter",
  category: "feedback",
  title: text("Needle Gauge", "阻尼仪表"),
  hint: text("Switch presets to watch needle overshoot", "切换档位看指针过冲落定"),
  task: text(
    "A minimal semicircle dial with a vermilion needle and arc that swing cleanly with controlled overshoot.",
    "极简半圆仪表盘，红色指针与弧形刻度带微幅过冲同步摆动落定。",
  ),
  how: text(
    "Bind both SVG stroke-dasharray and needle rotation angle to the same spring cubic-bezier for unified physical inertia.",
    "让 SVG 圆弧与指针共用同一弹簧曲线，呈现统一的机械惯性。",
  ),
  scenes: [
    ["paper", "Paper", "瓷白浅色"],
    ["dark", "Obsidian", "曜黑深色"],
  ],
  duration: 480,
  second: ["overshoot", "Overshoot", "过冲弹性", "%", 0, 32, 18],
  use: text("Capacity indicators, score meters, and system load dials.", "负载指示、评分仪表与进度总览。"),
  avoid: text("Comparing many metrics side by side in a table.", "需要密集横向对比多组数值的表格。"),
});
export const envelopeSealCase = study({
  id: "CRAFT-28",
  slug: "envelope-seal",
  category: "media",
  title: text("Sealed Envelope", "封蜡信函"),
  hint: text("Click the vermilion seal to open", "点击红蜡封拆开并抽出信笺"),
  task: text(
    "Break a vermilion wax seal to fold back the triangular flap and smoothly lift an invitation card out.",
    "点击红蜡封后三角信盖向后翻折，内页邀请函随后轻柔抽出。",
  ),
  how: text(
    "Chain a rotateX(176deg) flap flip with a slightly delayed translateY card rise while fading the wax seal away.",
    "先翻折三角盖板并淡出封蜡，再略微延迟向上抽起内部信笺。",
  ),
  scenes: [
    ["ivory", "Paper", "瓷白信封"],
    ["slate", "Slate", "暗色信封"],
  ],
  duration: 520,
  second: ["rise", "Card rise", "抽出高度", "cqw", 14, 34, 24],
  use: text("Invitations, gift reveals, and memorable message moments.", "邀请函、礼卡揭晓与仪式感通知。"),
  avoid: text("Standard enterprise inbox row actions.", "高频办公邮件列表中的日常操作。"),
});
export const keycapPressCase = study({
  id: "CRAFT-29",
  slug: "keycap-press",
  category: "control",
  title: text("Mechanical Keycaps", "机械键帽"),
  hint: text("Press keys to feel bottom-out travel", "按下键帽感受触底行程与回弹"),
  task: text(
    "Sculpted shortcut keycaps with solid skirt depth that travel straight down into their recess when pressed.",
    "带立体键裙厚度的极简快捷键帽，按下时真实下沉触底并压缩投影。",
  ),
  how: text(
    "Animate translateY alongside matching vertical box-shadow compression for crisp physical bottom-out tactility.",
    "同步过渡 translateY 与等量底部立体阴影厚度，还原清脆机械手感。",
  ),
  scenes: [
    ["ivory", "Porcelain", "瓷白键帽"],
    ["graphite", "Graphite", "石墨键帽"],
  ],
  duration: 180,
  second: ["travel", "Key travel", "按键行程", "mm", 6, 22, 14],
  use: text("Command-palette hints, keyboard tutorials, and shortcut demos.", "快捷键教学、命令面板提示与交互演示。"),
  avoid: text("Replacing regular accessible text links or forms.", "替代常规表单按钮或文本链接。"),
});
export const orbitLoaderCase = study({
  id: "CRAFT-30",
  slug: "orbit-loader",
  category: "feedback",
  title: text("Orbit Sync", "轨道同步环"),
  hint: text("Toggle Idle, Sync, and Done states", "切换待机、同步与完成态"),
  task: text(
    "A hairline orbital ring with a single vermilion satellite that smoothly morphs into a checkmark core on completion.",
    "单根细轨与红点卫星平稳公转，完成瞬间卫星收束、核心变红落定勾选。",
  ),
  how: text(
    "Pause/run the orbital spin cleanly across states while morphing the center core background, ring tint, and satellite scale.",
    "根据状态切换控制公转启停，完成时卫星缩隐并平滑切换核心勾选态。",
  ),
  scenes: [
    ["light", "Porcelain", "瓷白浅色"],
    ["dark", "Obsidian", "曜黑深色"],
  ],
  duration: 460,
  second: ["speed", "Orbit speed", "公转速度", "%", 50, 180, 100],
  use: text("Lightweight sync indicators and stateful progress badges.", "轻量同步状态与任务完成过渡。"),
  avoid: text("Long downloads where users need exact percentage ETAs.", "需要精确百分比与剩余时间的大文件下载。"),
});
export const tactileSelectCase = study({
  id: "CRAFT-31",
  slug: "tactile-select",
  category: "control",
  title: text("Gliding Select", "丝滑下拉框"),
  hint: text("Open menu and glide across options", "展开菜单并划过选项感受高亮跟随"),
  task: text(
    "A tactile reimagining of the select menu with a gliding pill highlight, spring unfold, and staggered option arrival.",
    "重塑经典下拉菜单：选项胶囊连续跟随光标，菜单弹性展开并逐项错峰落位。",
  ),
  how: text(
    "Unfold the menu from its top edge while translating one shared highlight pill continuously between hovered rows.",
    "菜单从顶边弹性展开，共享高亮底块在选项之间连续平移追踪，选中项保留红勾标记。",
  ),
  scenes: [
    ["light", "Porcelain", "瓷白浅色"],
    ["dark", "Obsidian", "曜黑深色"],
  ],
  duration: 320,
  second: ["stagger", "Option stagger", "逐项错峰", "ms", 0, 60, 28],
  use: text("Compact single-choice dropdowns and timezone/locale pickers.", "轻量单选菜单与城市/时区选择器。"),
  avoid: text("Very long lists exceeding 20 items without search.", "超过 20 项且无搜索能力的长列表。"),
});
export const curtainCompareCase = study({
  id: "CRAFT-32",
  slug: "curtain-compare",
  category: "media",
  title: text("Poster Curtain", "同位擦看"),
  hint: text("Drag the center handle or tap a preset", "拖动中线或点击预设百分比对比"),
  task: text(
    "Drag a frosted circular handle to wipe smoothly between aligned wireframe grid and finished Swiss composition.",
    "拖动磨砂圆钮在完全对齐的网格线稿与成品海报间无缝擦看。",
  ),
  how: text(
    "Clip the top aligned SVG layer via inset() matched to the hairline divider and floating circular handle.",
    "通过 clip-path inset 与中线圆钮同步裁切前景图层，支持拖拽与预设平滑过渡。",
  ),
  scenes: [
    ["blueprint", "Wireframe", "线稿对照"],
    ["darkroom", "Darkroom", "暗房反相"],
  ],
  duration: 360,
  second: ["snap", "Initial split", "初始位置", "%", 15, 85, 50],
  use: text("Before/after design comparisons, photo retouching, and dark/light previews.", "前后对比、修图对照与线稿/成品展示。"),
  avoid: text("Images with different aspect ratios or misaligned subjects.", "构图未对齐或尺寸比例不同的两张图。"),
});
export const waveformScrubCase = study({
  id: "CRAFT-33",
  slug: "waveform-scrub",
  category: "media",
  title: text("Gaussian Waveform", "高斯波形条"),
  hint: text("Glide, drag, or press play", "划过波形放大、拖拽定位或点击播放"),
  task: text(
    "Audio bars gently swell along a Gaussian curve around the cursor while dragging smoothly seeks playback.",
    "光标划过时周围音柱按高斯曲线柔和抬高，拖拽实时定位并同步播放进度。",
  ),
  how: text(
    "Compute exp(-d²) proximity scale per bar on hover while mapping drag position directly to played highlight and vermilion playhead.",
    "基于光标距离实时计算高斯缩放倍率，播放进度点亮已播音柱并以红线标出当前位置。",
  ),
  scenes: [
    ["light", "Porcelain", "瓷白浅色"],
    ["dark", "Obsidian", "曜黑深色"],
  ],
  duration: 280,
  second: ["amp", "Wave lift", "悬停抬高", "%", 8, 48, 26],
  use: text("Voice notes, podcasts, and compact media scrubbers.", "语音备忘录、播客与轻量音频播放器。"),
  avoid: text("Silent static lists without time-based playback.", "不包含时间轴播放的静态条目。"),
});
export const avatarFanCase = study({
  id: "CRAFT-34",
  slug: "avatar-fan",
  category: "control",
  title: text("Parting Avatars", "叠层头像扇"),
  hint: text("Hover or click any avatar to part the stack", "悬停或点击头像感受两侧让位"),
  task: text(
    "Overlapping white-ring monogram discs gracefully push neighbors aside and reveal the active member caption.",
    "带白边叠加的多人头像组在悬停时自然向两侧让位，突出当前成员并浮现名片。",
  ),
  how: text(
    "Translate siblings away from the active index while lifting the focused disc with a vermilion border and elevated shadow.",
    "按相对当前选中项的方向将邻片侧移，焦点头像微抬放大并亮起红环与姓名标签。",
  ),
  scenes: [
    ["light", "Porcelain", "瓷白浅色"],
    ["dark", "Obsidian", "曜黑深色"],
  ],
  duration: 340,
  second: ["spread", "Parting shift", "让位幅度", "%", 10, 44, 26],
  use: text("Collaborator stacks, reviewers, and team credits.", "协作者头像组、评审成员与团队署名。"),
  avoid: text("Large directories needing full names visible simultaneously.", "需要同时看清所有人全名的通讯录。"),
});
export const bookCoverOpenCase = study({
  id: "CRAFT-35",
  slug: "book-cover-open",
  category: "media",
  title: text("Cloth Monograph", "精装书封"),
  hint: text("Hover to peek, click to open the spread", "悬停轻掀，点击翻开精装书封"),
  task: text(
    "A tactile 3D hardcover book that peeks on hover and swings open around its left spine hinge to stay centered.",
    "带书脊转轴与正反面材质的 3D 精装书，悬停轻掀、点击翻开并自动居中呈现内页。",
  ),
  how: text(
    "Hinge the cover at 0% 50% with rotateY(-156deg) and backface styling while shifting the book container right to center the open spread.",
    "绕左侧书脊旋转封面并配合正反双面渲染，打开时整体微右移使跨页居中展示。",
  ),
  scenes: [
    ["vermilion", "Vermilion Cloth", "朱红布面"],
    ["obsidian", "Obsidian Linen", "黑布精装"],
  ],
  duration: 580,
  second: ["depth", "Perspective", "景深强弱", "", 10, 30, 18],
  use: text("Book previews, case studies, and digital publications.", "电子刊物、画册封面与作品集入口。"),
  avoid: text("Utilitarian document lists where instant text scanning wins.", "追求极速扫码浏览的后台文档列表。"),
});
export const tagOverflowCase = study({
  id: "CRAFT-36",
  slug: "tag-overflow",
  category: "nav",
  title: text("Folding Tags", "折叠标签栏"),
  hint: text("Tap +4 to expand hidden tags smoothly", "点击 +4 展开折叠标签"),
  task: text(
    "Keep tags on one neat row with a vermilion +4 pill that smoothly unfolds the remaining tags with gentle stagger.",
    "默认仅留一行整洁标签与红色 +4 徽章，点击平滑撑开高度并错峰浮现隐藏标签。",
  ),
  how: text(
    "Use grid-template-rows 0fr→1fr to grow card height seamlessly while staggering opacity and rise on hidden chips.",
    "利用 grid-template-rows 实现顺滑高度展开，隐藏标签依次错峰淡入上浮。",
  ),
  scenes: [
    ["light", "Porcelain", "瓷白浅色"],
    ["dark", "Obsidian", "曜黑深色"],
  ],
  duration: 360,
  second: ["stagger", "Chip stagger", "标签错峰", "ms", 0, 70, 32],
  use: text("Card metadata rows and filter bars with variable tag counts.", "卡片元数据行与多标签筛选栏。"),
  avoid: text("Critical status badges that must never be hidden.", "绝不能隐藏的关键状态告警标签。"),
});
export const passwordShutterCase = study({
  id: "CRAFT-37",
  slug: "password-shutter",
  category: "control",
  title: text("Shutter Token", "百叶密码显隐"),
  hint: text("Toggle the eye button to sweep reveal", "点击眼睛按钮逐字百叶揭示"),
  task: text(
    "A 4-character grouped token field where toggling visibility sweeps across characters one by one with a crisp eyelid slash.",
    "按每 4 位分组的令牌框，切换显隐时逐字波浪式翻转圆点与数字，眼睛斜线同步收合。",
  ),
  how: text(
    "Stagger dot scale-out and character rise per slot while animating the SVG eyelid slash stroke-dashoffset.",
    "逐位错峰切换圆点与等宽数字，同时用 stroke-dashoffset 绘制或收回眼睛斜杠。",
  ),
  scenes: [
    ["light", "Porcelain", "瓷白浅色"],
    ["dark", "Obsidian", "曜黑深色"],
  ],
  duration: 340,
  second: ["stagger", "Sweep stagger", "逐字错峰", "ms", 0, 50, 22],
  use: text("API keys, verification tokens, and password inputs.", "API 密钥、卡号令牌与密码输入框。"),
  avoid: text("Non-sensitive text fields that are always visible.", "本身无需遮蔽的普通文本字段。"),
});
export const floatingConfirmCase = study({
  id: "CRAFT-38",
  slug: "floating-confirm",
  category: "feedback",
  title: text("Frosted Confirm", "毛玻璃确认框"),
  hint: text("Trigger the dialog and try cancel or undo", "打开弹窗体验景深退让与撤销"),
  task: text(
    "Clicking an action softens the backdrop with blur while receding the card behind a crisp floating confirmation dialog.",
    "触发时底层卡片微缩并柔化虚化，毛玻璃弹窗轻抬落定，确认后保留行内撤销入口。",
  ),
  how: text(
    "Pair backdrop blur fade with subtle base-card scale(.955) and spring-settled dialog entrance.",
    "同步触发背景高斯模糊、底卡微缩退让与前景弹窗轻抬落定。",
  ),
  scenes: [
    ["archive", "Archive", "归档确认"],
    ["danger", "Delete", "高危删除"],
  ],
  duration: 360,
  second: ["blur", "Backdrop blur", "背景虚化", "px", 0, 14, 6],
  use: text("Destructive or state-changing confirmations needing brief pause.", "归档、删除等需要短暂停顿确认的操作。"),
  avoid: text("Routine saves or reversible lightweight toggles.", "日常高频保存或可瞬间撤回的轻量开关。"),
});
export const metricBarsCase = study({
  id: "CRAFT-39",
  slug: "metric-bars",
  category: "media",
  title: text("Staggered Bars", "韵律柱状图"),
  hint: text("Switch weeks or hover individual bars", "切换周次或划过单柱高亮读数"),
  task: text(
    "Seven minimal capsule bars morph smoothly between weeks with column stagger and vermilion focus readout.",
    "七根胶囊柱在切换周次时错峰弹性变形，划过或点击单柱亮起红标并在顶部同步读数。",
  ),
  how: text(
    "Transition bar heights with index × stagger delay and update the header stat cleanly without overlapping labels.",
    "按列索引叠加错峰延迟过渡柱高，选中态变红并更新顶部独立数字读数。",
  ),
  scenes: [
    ["light", "Porcelain", "瓷白浅色"],
    ["dark", "Obsidian", "曜黑深色"],
  ],
  duration: 420,
  second: ["stagger", "Bar stagger", "柱间错峰", "ms", 0, 60, 28],
  use: text("Weekly activity snapshots, reading stats, and compact dashboards.", "周活跃概览、阅读统计与轻量看板。"),
  avoid: text("Dense multi-series financial charts requiring dual axes.", "需要双坐标轴与密集对比的专业金融图表。"),
});
export const splitPaneDragCase = study({
  id: "CRAFT-40",
  slug: "split-pane-drag",
  category: "nav",
  title: text("Magnetic Split", "磁吸分栏"),
  hint: text("Drag the divider or collapse the rail", "拖动中缝感受磁吸档位或一键收起"),
  task: text(
    "A resizable editorial split-pane whose divider magnetically snaps to collapsed, 28%, and customizable detent widths.",
    "可自由拖动的双栏布局，靠近收起、28% 或预设档位时自动柔和磁吸落定。",
  ),
  how: text(
    "Track horizontal pointer capture along the window width and apply gentle magnetic detent snapping on release.",
    "基于窗口宽度实时映射拖拽比例，松手时在收起与预设宽度附近触发磁吸吸附。",
  ),
  scenes: [
    ["light", "Porcelain", "瓷白浅色"],
    ["dark", "Obsidian", "曜黑深色"],
  ],
  duration: 340,
  second: ["detent", "Snap detent", "磁吸档位", "%", 38, 56, 50],
  use: text("Documentation sidebars, split editors, and inspector panels.", "文档侧栏、双栏编辑器与属性面板。"),
  avoid: text("Narrow mobile viewports where stacked navigation fits better.", "更适合上下堆叠或抽屉导航的窄屏设备。"),
});
const ldScenes: [string, string, string][] = [["light", "Porcelain", "瓷白浅色"], ["dark", "Obsidian", "曜黑深色"]];
export const undoListGlideCase = study({ id: "CRAFT-41", slug: "undo-list-glide", category: "feedback", title: text("Glide Undo List", "滑移撤销列表"), hint: text("Remove a row and restore it", "移走条目感受收拢与撤销浮出"), task: text("Rows collapse smoothly on delete while a floating undo pill restores them in place.", "删除时行高平滑收起，底部浮出撤销胶囊可原位恢复。"), how: text("Collapse deleted rows with grid-template-rows and lift the undo pill.", "用 grid-template-rows 收拢高度并上浮撤销胶囊。"), scenes: ldScenes, duration: 360, second: ["lift", "Toast lift", "浮出位移", "px", 2, 18, 8], use: text("Deletable lists and queues.", "支持撤销的可删列表。"), avoid: text("Irreversible batch purges.", "不可恢复的批量清空。") });
export const breadcrumbTrailCase = study({ id: "CRAFT-42", slug: "breadcrumb-trail", category: "nav", title: text("Directional Trail", "方向感面包屑"), hint: text("Step deeper or jump back up", "深入或返回感受方向滑入"), task: text("Titles enter from the direction of navigation across directory levels.", "切换目录层级时标题沿前进或后退方向平滑进入。"), how: text("Slide new level content by navigation sign.", "按导航方向符号偏移新层级标题。"), scenes: ldScenes, duration: 320, second: ["travel", "Slide offset", "滑动位移", "px", 8, 28, 16], use: text("Nested folders and docs.", "多层目录与文档导航。"), avoid: text("Flat single-level tabs.", "扁平单层切换。") });
export const radioDetentCase = study({ id: "CRAFT-43", slug: "radio-detent", category: "control", title: text("Detent Radio", "弹性单选组"), hint: text("Switch options to pop the red dot", "切换选项感受圆点过冲与底块跟随"), task: text("A shared sliding highlight tracks selection while the vermilion dot pops with spring overshoot.", "共享底块平滑滑向选中项，红点带过冲弹性弹出。"), how: text("Translate backdrop pill and scale dot with spring curve.", "平移高亮底块并按弹簧曲线缩放圆点。"), scenes: ldScenes, duration: 300, second: ["overshoot", "Dot overshoot", "过冲弹性", "%", 0, 30, 16], use: text("Small mutually exclusive options.", "少量互斥参数选择。"), avoid: text("Long scrollable lists.", "超长滚动选项。") });
export const checkboxStrokeCase = study({ id: "CRAFT-44", slug: "checkbox-stroke", category: "control", title: text("Ink Checklist", "笔画勾选单"), hint: text("Toggle tasks to draw checkmarks", "勾选条目看路径绘制与进度条推进"), task: text("Checkmarks draw smoothly along SVG stroke paths while updating the top hairline bar.", "勾选框沿 SVG 路径顺滑落笔，同步推进顶部进度细线。"), how: text("Animate stroke-dashoffset from 1 to 0.", "过渡 stroke-dashoffset 完成勾画。"), scenes: ldScenes, duration: 320, second: ["thickness", "Stroke width", "笔画粗细", "px", 1, 4, 2], use: text("Checklists and onboarding steps.", "任务清单与核对步骤。"), avoid: text("Binary immediate settings.", "即时生效的硬件开关。") });
export const pageTurnNavCase = study({ id: "CRAFT-45", slug: "page-turn-nav", category: "nav", title: text("Paged Counter", "韵律分页器"), hint: text("Switch pages to slide numerals", "切换页码感受方向滑入与红环跟随"), task: text("A minimal pagination capsule with a gliding red indicator and directional hero numeral.", "极简分页胶囊配红色滑行指示环，上方大数字按翻页方向滑入。"), how: text("Translate active ring horizontally and enter numerals directionally.", "横向平移红环并按方向切换页码。"), scenes: ldScenes, duration: 320, second: ["travel", "Numeral slide", "数字位移", "px", 8, 30, 18], use: text("Paginated galleries and articles.", "图集与文章分页。"), avoid: text("Infinite social streams.", "无限滚动信息流。") });
export const optionFilterBoxCase = study({ id: "CRAFT-46", slug: "option-filter-box", category: "control", title: text("Calm Filter", "静谧筛选卡"), hint: text("Switch category pills to filter", "切换分类标签平滑收拢列表"), task: text("Rows collapse smoothly with zero jump when filtering between categories.", "切换筛选条件时非匹配行平滑收起，无生硬跳动。"), how: text("Use grid-template-rows 1fr→0fr with light stagger.", "通过 grid-template-rows 轻错峰收放。"), scenes: ldScenes, duration: 300, second: ["stagger", "Row stagger", "行间错峰", "ms", 0, 50, 24], use: text("Compact option pickers.", "轻量筛选列表。"), avoid: text("Massive server tables.", "万级服务端表格。") });
export const tooltipSpringCase = study({ id: "CRAFT-47", slug: "tooltip-spring", category: "feedback", title: text("Spring Tooltip", "弹簧气泡"), hint: text("Hover or tap icons in the dock", "划过或点击图标感受气泡跟随"), task: text("One floating dark tooltip glides between dock icons with a gentle pop.", "单枚提示气泡在图标坞间平滑滑行并弹性浮现。"), how: text("Translate the shared bubble container and pop inner pill.", "平移共用气泡容器并轻弹内容。"), scenes: ldScenes, duration: 280, second: ["rise", "Pop rise", "弹出位移", "px", 2, 16, 8], use: text("Icon-only compact toolbars.", "纯图标紧凑工具栏。"), avoid: text("Essential multi-line instructions.", "关键长篇说明。") });
export const connectionPillCase = study({ id: "CRAFT-48", slug: "connection-pill", category: "feedback", title: text("Live Status Pill", "在线脉冲胶囊"), hint: text("Toggle offline, linking, and live", "切换离线、连接中与在线态"), task: text("A calm status capsule with animated concentric pulse ring indicating live state.", "状态胶囊通过同心脉冲环优雅表达连接状态变化。"), how: text("Transition dot tint and pulse ring keyframes.", "过渡状态点色彩与脉冲扩散环。"), scenes: ldScenes, duration: 360, second: ["speed", "Pulse speed", "脉冲频率", "%", 50, 180, 100], use: text("Realtime sync and network badges.", "实时同步与网络状态徽章。"), avoid: text("Static unchanging labels.", "静态无变化标签。") });
export const toolPaletteCase = study({ id: "CRAFT-49", slug: "tool-palette", category: "nav", title: text("Drafting Bar", "绘图工具条"), hint: text("Switch tools for crisp stretch", "切换工具感受液态滑块跟随"), task: text("A four-slot Swiss drafting toolbar with a gliding highlight block.", "四格极简绘图工具栏，高亮底块带微拉伸平滑追踪。"), how: text("Translate shared square indicator with brief scaleX pulse.", "平移高亮块并叠加短暂横向拉伸。"), scenes: ldScenes, duration: 300, second: ["stretch", "Slide stretch", "滑行拉伸", "%", 0, 24, 12], use: text("Editor mode switchers.", "编辑器模式切换。"), avoid: text("Navigation with long text labels.", "长文本主导航。") });
export const sideRailSheetCase = study({ id: "CRAFT-50", slug: "side-rail-sheet", category: "nav", title: text("Side Index Sheet", "侧滑目录抽屉"), hint: text("Open the index drawer", "点击目录滑出右侧抽屉"), task: text("A right-side porcelain drawer slides in with staggered chapter entries.", "右侧瓷白抽屉平滑滑入，章节条目错峰显现。"), how: text("Pair backdrop opacity with translateX drawer and row stagger.", "遮罩淡入配合抽屉平入与条目错峰。"), scenes: ldScenes, duration: 380, second: ["stagger", "Item stagger", "条目错峰", "ms", 0, 60, 32], use: text("Table of contents and filters.", "章节目录与筛选侧栏。"), avoid: text("Tiny inline confirmations.", "轻量行内确认。") });
export const trendSparklineCase = study({ id: "CRAFT-51", slug: "trend-sparkline", category: "media", title: text("Trend Lens", "趋势读数线"), hint: text("Move across the line to inspect", "划过曲线实时吸附红点读数"), task: text("A minimal sparkline with a snapping vermilion dot and live tabular readout.", "极简折线卡，光标划过时红点平滑吸附节点并更新读数。"), how: text("Snap SVG circle and hairline guide smoothly to nearest point.", "SVG 圆点与参考线平滑吸附最近数据点。"), scenes: ldScenes, duration: 260, second: ["radius", "Dot radius", "圆点半径", "px", 4, 10, 6], use: text("Compact KPI trend cards.", "轻量趋势指标卡。"), avoid: text("Multi-axis financial charts.", "复杂双轴图表。") });
export const dailyRingArcCase = study({ id: "CRAFT-52", slug: "daily-ring-arc", category: "feedback", title: text("Daily Arc", "今日进度环"), hint: text("Switch percentages to fill ring", "切换进度感受圆弧顺滑蓄力"), task: text("A minimal progress ring that turns vermilion upon reaching 100%.", "极简圆环平滑推进，达成 100% 时转为瑞士信号红。"), how: text("Transition SVG stroke-dasharray with smooth ease.", "过渡 SVG 弧线虚线长度。"), scenes: ldScenes, duration: 520, second: ["thickness", "Ring width", "圆环粗细", "px", 6, 16, 10], use: text("Daily goals and completion meters.", "每日目标与完成度。"), avoid: text("Dense horizontal comparisons.", "多项横向数值对比。") });
export const loupeMagnifierCase = study({ id: "CRAFT-53", slug: "loupe-magnifier", category: "media", title: text("Optical Loupe", "光学放大镜"), hint: text("Move pointer across the poster", "移动光标用圆镜放大检视细节"), task: text("A floating circular glass lens refracts and magnifies the Swiss poster beneath it.", "圆形光学放大镜跟随光标实时放大下方海报纹理与字体细节。"), how: text("Mirror artwork inside an overflow-clipped circle scaled by zoom.", "在圆形裁剪容器内镜像放大底层内容。"), scenes: ldScenes, duration: 240, second: ["zoom", "Magnify", "放大倍率", "×", 12, 26, 18], use: text("Print inspection and fine photo viewing.", "画作细节与摄影检查。"), avoid: text("Long reading articles.", "大段文字阅读。") });
export const frameStepperCase = study({ id: "CRAFT-54", slug: "frame-stepper", category: "media", title: text("Contact Strip", "逐帧胶片条"), hint: text("Step or click frames to center", "逐帧步进或点击将胶片移至红框"), task: text("Six frames glide smoothly beneath a fixed vermilion registration reticle.", "六格胶片条在固定红框准星下顺滑滑动居中。"), how: text("Translate filmstrip track relative to active index.", "按当前帧索引平滑平移胶片带。"), scenes: ldScenes, duration: 320, second: ["gap", "Frame gap", "帧间距", "px", 4, 20, 10], use: text("Timeline review and shot picking.", "逐帧审片与分镜挑选。"), avoid: text("Unordered tag lists.", "无序标签展示。") });
export const loopLightboxCase = study({ id: "CRAFT-55", slug: "loop-lightbox", category: "media", title: text("Loop Gallery", "循环灯箱"), hint: text("Cycle plates with morphing pips", "前后循环切换感受指示点形变"), task: text("A seamless looping poster gallery with morphing capsule pagination pips.", "无缝循环海报灯箱，底部指示点同步拉伸形变。"), how: text("Wrap index modulo length with directional entrance.", "取模循环索引并按方向切换画面。"), scenes: ldScenes, duration: 400, second: ["travel", "Slide offset", "滑动位移", "px", 10, 36, 24], use: text("Featured showcases and carousels.", "精选图集轮播。"), avoid: text("Critical forms hidden in slides.", "藏在轮播里的关键表单。") });
export const posterReelStripCase = study({ id: "CRAFT-56", slug: "poster-reel-strip", category: "media", title: text("Spread Reel", "多页画册带"), hint: text("Click any page to center it", "点击任意页码居中抬起"), task: text("Miniature poster spreads tilt subtly on the sides while elevating the center pick.", "两侧画册微倾退让，选中页平滑居中放大浮起。"), how: text("Apply symmetric rotateY and scale based on index offset.", "按距中心偏移量施加对称倾角与缩放。"), scenes: ldScenes, duration: 420, second: ["tilt", "Side tilt", "侧页倾角", "°", 0, 22, 12], use: text("Magazine previews and decks.", "刊物预览与演示页览。"), avoid: text("Dense spreadsheets.", "密集数据表格。") });
export const regionFocusZoomCase = study({ id: "CRAFT-57", slug: "region-focus-zoom", category: "media", title: text("Blueprint Zoom", "区域聚焦缩放"), hint: text("Switch zones to zoom smoothly", "切换区域平滑推拉缩放视图"), task: text("Smoothly zoom and pan between architectural grid overview and focal regions.", "在总览网格与局部重点区域间平滑推拉缩放。"), how: text("Transform SVG viewport with matched scale and translate.", "同步变换容器缩放与平移坐标。"), scenes: ldScenes, duration: 460, second: ["zoom", "Focus zoom", "放大倍率", "×", 14, 25, 19], use: text("Maps, diagrams, and floorplans.", "地图、流程图与户型图。"), avoid: text("Single-column text articles.", "单栏纯文本页面。") });
export const printGridSelectCase = study({ id: "CRAFT-58", slug: "print-grid-select", category: "control", title: text("Export Picker", "导出选图网格"), hint: text("Toggle tiles to stamp checks", "点选画片盖下红勾并实时计数"), task: text("Selecting tiles subtly depresses them with a popping vermilion badge and live export count.", "选中画片轻微缩紧并弹出红勾徽章，底部导出栏实时计数。"), how: text("Scale pressed tile and pop corner check badge.", "微缩选中瓦片并弹性弹出角标。"), scenes: ldScenes, duration: 300, second: ["scale", "Pressed scale", "选中缩放", "%", 88, 98, 94], use: text("Multi-select galleries and asset export.", "多选相册与素材导出。"), avoid: text("Single radio selection.", "仅限单选的设置项。") });
export const canvasTidySortCase = study({ id: "CRAFT-59", slug: "canvas-tidy-sort", category: "nav", title: text("Canvas Tidy", "画布一键整理"), hint: text("Tidy scattered cards into a grid", "在散落与整齐网格间一键切换"), task: text("Playfully scattered desk cards snap into a razor-sharp 2x2 Swiss grid.", "散落倾斜的卡片一键错峰归位为严谨的 2×2 瑞士网格。"), how: text("Interpolate free translate/rotate to aligned coordinates.", "在自由倾角与标准网格坐标间插值。"), scenes: ldScenes, duration: 480, second: ["stagger", "Card stagger", "归位错峰", "ms", 0, 70, 35], use: text("Moodboards and visual organizers.", "灵感板与白板整理。"), avoid: text("Rigid accounting tables.", "严谨财务报表。") });
export const miniPlayerMorphCase = study({ id: "CRAFT-60", slug: "mini-player-morph", category: "media", title: text("Mini Player", "听读胶囊收放"), hint: text("Expand or collapse the pill", "点击在紧凑胶囊与播放卡片间形变"), task: text("A compact floating listening pill morphs gracefully into a full playback card.", "紧凑听读胶囊原地展开为完整的播放控制卡片。"), how: text("Morph width, height, and border-radius together.", "同步形变宽高与圆角半径。"), scenes: ldScenes, duration: 400, second: ["width", "Open width", "展开宽度", "cqw", 56, 76, 66], use: text("Persistent audio players.", "悬浮音频与播客播放器。"), avoid: text("Blocking modal dialogs.", "阻断式确认弹窗。") });
export const inlineExpandCardCase = study({ id: "CRAFT-61", slug: "inline-expand-card", category: "nav", title: text("Inline Inspector", "原地展开详情"), hint: text("Expand the card in place", "原地展开查看对齐的键值规格"), task: text("A quiet row lifts slightly and unfolds aligned key-value specs in place.", "简洁条目轻抬并在原地平滑展开对齐的规格参数。"), how: text("Use grid-template-rows 0fr→1fr with subtle lift.", "用 grid-template-rows 展开并微抬卡片。"), scenes: ldScenes, duration: 360, second: ["lift", "Active lift", "轻抬高度", "px", 0, 16, 8], use: text("Spec rows and compact inspection.", "规格说明与轻量详情查看。"), avoid: text("Multi-page nested editors.", "复杂多页编辑器。") });
export const listDetailMorphCase = study({ id: "CRAFT-62", slug: "list-detail-morph", category: "nav", title: text("List to Detail", "列表进详情"), hint: text("Tap a row to slide into detail", "点击条目平滑推进详情视图"), task: text("Smoothly transition between a three-row index and its detail card.", "在三行目录列表与对应详情卡片之间双向滑移切换。"), how: text("Translate opposing panes cleanly along X axis.", "列表与详情双面板反向横向过渡。"), scenes: ldScenes, duration: 380, second: ["travel", "Slide travel", "切换位移", "px", 10, 34, 22], use: text("Mobile master-detail flows.", "移动端列表进详情。"), avoid: text("Wide desktop split panes.", "宽屏双栏并排视图。") });
export const codeSnippetFoldCase = study({ id: "CRAFT-63", slug: "code-snippet-fold", category: "nav", title: text("Code Fold", "代码块收起"), hint: text("Toggle hidden lines smoothly", "点击平滑展开或折叠中间代码行"), task: text("Middle lines fold gracefully into a compact ellipsis pill without abrupt jumps.", "中间代码平滑折叠收束，避免突兀的高度跳跃。"), how: text("Expand middle container with grid-template-rows.", "用 grid-template-rows 控制折叠区块。"), scenes: [["dark", "Obsidian", "曜黑深色"], ["light", "Porcelain", "瓷白浅色"]], duration: 340, second: ["stagger", "Line stagger", "逐行错峰", "ms", 0, 45, 20], use: text("Docs and code examples.", "技术文档与示例折叠。"), avoid: text("Short 2-line snippets.", "仅两三行的短代码。") });
export const lineWidthMeasureCase = study({ id: "CRAFT-64", slug: "line-width-measure", category: "control", title: text("Reading Measure", "阅读栏宽调节"), hint: text("Switch narrow, optimal, or wide", "切换栏宽同时保持高亮行清晰"), task: text("The column breathes smoothly between widths while anchoring eye focus on the highlighted line.", "栏宽平滑呼吸切换，高亮锚点句始终易于追踪。"), how: text("Transition container width along a damped curve.", "按阻尼曲线平滑过渡容器宽度。"), scenes: ldScenes, duration: 380, second: ["width", "Optimal width", "舒适栏宽", "cqw", 48, 68, 58], use: text("Long-form readers and settings.", "长文阅读器宽度设置。"), avoid: text("Fixed-width data grids.", "固定列宽数据表。") });
export const skeletonToArticleCase = study({ id: "CRAFT-65", slug: "skeleton-to-article", category: "feedback", title: text("Skeleton Handoff", "骨架接替正文"), hint: text("Replay shimmer to text reveal", "点击重播无抖动骨架接替"), task: text("Shimmering placeholders share exact geometry with real text for zero-shift arrival.", "骨架占位与正文共享尺寸，切换瞬间零抖动。"), how: text("Stack skeleton and copy in one CSS grid cell.", "用单格 Grid 重叠骨架与正文淡入淡出。"), scenes: ldScenes, duration: 420, second: ["stagger", "Block stagger", "区块错峰", "ms", 0, 90, 45], use: text("Async article and card loads.", "异步文章与卡片载入。"), avoid: text("Instant local static text.", "本地即时静态文字。") });
export const coverBlurRevealCase = study({ id: "CRAFT-66", slug: "cover-blur-reveal", category: "media", title: text("Cover Focus", "封面渐清载入"), hint: text("Replay blur-to-sharp reveal", "重播封面由模糊渐清显现"), task: text("A reserved-ratio monograph cover settles gently from ambient blur into razor focus.", "预留比例的画册封面从柔和虚化稳步聚焦至清晰锐利。"), how: text("Interpolate blur filter and gentle scale down to 1.", "同步过渡 blur 滤镜与微幅缩放。"), scenes: ldScenes, duration: 520, second: ["blur", "Initial blur", "初始虚化", "px", 6, 24, 14], use: text("Hero media and cover art.", "首屏主图与画册封面。"), avoid: text("Tiny 16px avatars.", "极小尺寸图标头像。") });
export const bookmarkFlyInCase = study({ id: "CRAFT-67", slug: "bookmark-fly-in", category: "feedback", title: text("Ribbon Bookmark", "丝带收藏入库"), hint: text("Toggle save to drop the ribbon", "点击收藏感受红带弹性垂落"), task: text("A sculptural vermilion ribbon drops from the card edge while pulsing the library count.", "点击收藏时朱红丝带从顶边弹性垂落并联动计数。"), how: text("Spring translateY on ribbon clip-path polygon.", "用弹簧曲线垂落剪裁丝带。"), scenes: ldScenes, duration: 400, second: ["rise", "Count nudge", "计数弹跳", "px", 8, 28, 20], use: text("Save-for-later articles and books.", "文章与书单收藏入库。"), avoid: text("Frequent multi-row checkboxes.", "高频表格批量勾选。") });
export const uploadCloudSealCase = study({ id: "CRAFT-68", slug: "upload-cloud-seal", category: "feedback", title: text("Cloud Sync Pill", "云端同步确认"), hint: text("Start sync to watch ring fill", "点击开始同步观察圆环推进"), task: text("One clean pill transitions smoothly from idle through progress ring to synced vermilion lock.", "单枚胶囊优雅串联待机、圆环进度与同步完成态。"), how: text("Sweep SVG circle stroke-dasharray to 100%.", "推进 SVG 圆环进度至完成变色。"), scenes: ldScenes, duration: 560, second: ["speed", "Upload speed", "上传速率", "%", 50, 180, 100], use: text("Save & cloud sync buttons.", "保存并同步云端按钮。"), avoid: text("Multi-file batch queues.", "多文件大型上传队列。") });
export const retryProgressBarCase = study({ id: "CRAFT-69", slug: "retry-progress-bar", category: "feedback", title: text("Resume Bar", "断章续传条"), hint: text("Resume seamlessly from paused %", "点击从断点位置平滑续传完成"), task: text("Interrupted transfers resume right from where they stopped instead of resetting to zero.", "传输中断后点击继续，从当前断点无缝推进至完成。"), how: text("Advance bar width from paused threshold to 100%.", "从断点百分比继续推进宽度至满格。"), scenes: ldScenes, duration: 460, second: ["threshold", "Pause point", "断点位置", "%", 30, 80, 64], use: text("Offline-resilient downloads.", "弱网断点续传场景。"), avoid: text("Atomic non-resumable calls.", "不支持续传的原子请求。") });
export const inkHighlightNoteCase = study({ id: "CRAFT-70", slug: "ink-highlight-note", category: "feedback", title: text("Ink Highlight", "划词墨迹批注"), hint: text("Tap phrase to sweep ink highlight", "点击短语体验墨迹扫过与批注浮现"), task: text("Clicking a phrase sweeps translucent vermilion ink across it and unfolds a clean attached note.", "点击短语横向扫过透明红墨，随后下方平滑展开关联批注。"), how: text("Animate linear-gradient background-size from 0% to 100%.", "过渡渐变背景宽度实现划词墨迹效果。"), scenes: ldScenes, duration: 380, second: ["spread", "Ink opacity", "墨迹浓度", "%", 8, 30, 18], use: text("Reading annotations and citations.", "阅读批注与引用高亮。"), avoid: text("Over-highlighted dense paragraphs.", "大面积泛滥的高亮段落。") });
export const monthRollerSheetCase = study({ id: "CRAFT-71", slug: "month-roller-sheet", category: "control", title: text("Month Roller", "月份滑页历"), hint: text("Step months and pick a day", "切换月份感受方向滑入与选日红环"), task: text("Minimal porcelain calendar gliding smoothly between months.", "极简瓷白月历在月份间按方向顺滑切换并高亮选日。"), how: text("Slide month header and grid along navigation direction.", "按前后翻月方向滑动标题与日期网。"), scenes: ldScenes, duration: 340, second: ["travel", "Slide offset", "滑动位移", "px", 10, 32, 20], use: text("Compact date pickers.", "轻量日期选择器。"), avoid: text("Multi-year dense scheduling.", "跨年密集排期表。") });
export const underlineTabGlideCase = study({ id: "CRAFT-72", slug: "underline-tab-glide", category: "nav", title: text("Hairline Tabs", "细线标签栏"), hint: text("Switch tabs to glide the red line", "切换标签观察红线连续滑行"), task: text("A calm hairline underline glides seamlessly between tabs as copy enters directionally.", "极细信号红底线连续滑行追踪当前标签，正文按方向切换。"), how: text("Translate underline by index × 100%.", "按索引平移底线指示条。"), scenes: ldScenes, duration: 300, second: ["thickness", "Line weight", "线宽", "px", 1, 4, 2], use: text("Clean text navigation tabs.", "简洁文字标签切换。"), avoid: text("Dense icon toolbars.", "密集纯图标工具栏。") });
export const yearShelfExpandCase = study({ id: "CRAFT-73", slug: "year-shelf-expand", category: "nav", title: text("Archive Spines", "年份书脊展开"), hint: text("Click a year spine to expand", "点击年份书脊平滑展开档案"), task: text("Three hardcover year spines expand cleanly into focus while neighbors tuck aside.", "三枚年份书脊点击后平滑展宽并显现摘要，邻册让位。"), how: text("Interpolate flex ratio smoothly across sibling spines.", "平滑过渡相邻书脊的弹性占比。"), scenes: ldScenes, duration: 400, second: ["spread", "Expand ratio", "展开比例", "", 12, 32, 24], use: text("Yearly archives and timelines.", "年度档案与时间线。"), avoid: text("More than 6 top-level groups.", "超过 6 组的大型导航。") });
export const vernierScaleSliderCase = study({ id: "CRAFT-74", slug: "vernier-scale-slider", category: "control", title: text("Vernier Ruler", "游标刻度尺"), hint: text("Drag the ruler under the red line", "左右拖动刻度尺精调读数"), task: text("A machined tick ruler glides beneath a fixed vermilion hairline needle.", "精细刻度尺在固定红线准星下顺滑滑动读数。"), how: text("Map drag offset directly to ruler translateX.", "将水平拖拽实时映射为刻度尺位移。"), scenes: ldScenes, duration: 280, second: ["elastic", "Drag feel", "阻尼手感", "", 4, 20, 10], use: text("Fine numeric measurements.", "高精度连续数值调节。"), avoid: text("Binary toggles.", "简单二元开关。") });
export const priorityFilterExitCase = study({ id: "CRAFT-75", slug: "priority-filter-exit", category: "feedback", title: text("Priority Exit", "筛选后归位"), hint: text("Filter urgent rows cleanly", "切换筛选观察条目收拢补位"), task: text("Non-urgent tasks fold away smoothly while urgent items glide up.", "非紧急项平滑收起，紧急项顺势上移补位。"), how: text("Collapse rows with grid-template-rows and gentle stagger.", "通过 grid-template-rows 轻错峰收拢。"), scenes: ldScenes, duration: 360, second: ["stagger", "Row stagger", "行间错峰", "ms", 0, 60, 30], use: text("Task triage queues.", "任务分级筛选列表。"), avoid: text("Fixed static tables.", "固定不变的数据表。") });
export const microToggleWaveCase = study({ id: "CRAFT-76", slug: "micro-toggle-wave", category: "control", title: text("Wave Toggle", "波纹联动开关"), hint: text("Flip the switch to ripple tiles", "拨动开关观察四格波纹传递"), task: text("A crisp hardware toggle sends a directional wave across preview tiles.", "拨动开关向下方四枚色块传递正反向错峰波纹。"), how: text("Reverse transitionDelay order depending on toggle state.", "按开关方向反转四格错峰延迟。"), scenes: ldScenes, duration: 340, second: ["stagger", "Wave delay", "波纹错峰", "ms", 0, 70, 36], use: text("Switches with live preview.", "带即时预览反馈的开关。"), avoid: text("Crowded form rows.", "极度紧凑的表单行。") });
export const assetDropLandingCase = study({ id: "CRAFT-77", slug: "asset-drop-landing", category: "feedback", title: text("Asset Landing", "落点预排"), hint: text("Insert a new tile into the strip", "点击插入体验预留空位与落定"), task: text("Existing tiles slide aside to open space before the new vermilion card lands.", "现有卡片先平滑让出空位，新素材再轻落入位。"), how: text("Grow reserved slot width while settling the tile.", "同步撑开预留宽度与弹性落位。"), scenes: ldScenes, duration: 420, second: ["lift", "Drop lift", "落入高度", "px", 4, 20, 10], use: text("Media queues and galleries.", "素材队列与图库新增。"), avoid: text("Unordered text logs.", "无序文本日志。") });
export const actionUndoBannerCase = study({ id: "CRAFT-78", slug: "action-undo-banner", category: "feedback", title: text("Undo Banner", "归档撤销条"), hint: text("Archive the note to summon undo", "归档文档后底部浮出撤销条"), task: text("Status updates immediately, followed by a calm floating undo pill.", "文档状态先变更，底部随后浮出高对比撤销胶囊。"), how: text("Slide undo banner upward with spring curve.", "底部撤销条弹性上浮显现。"), scenes: ldScenes, duration: 360, second: ["rise", "Banner rise", "浮出位移", "px", 4, 24, 12], use: text("Safe archive & delete flows.", "安全归档与可撤销操作。"), avoid: text("Silent irreversible commits.", "不可撤回的危险提交。") });
export const streamChatFollowCase = study({ id: "CRAFT-79", slug: "stream-chat-follow", category: "feedback", title: text("Dialogue Follow", "对话跟读"), hint: text("Append messages smoothly", "点击追加体验新消息轻抬入场"), task: text("New messages float calmly into the thread with clear visual hierarchy.", "新回复轻柔上浮归位，保持清晰阅读焦点。"), how: text("Enter appended bubbles via short upward fade.", "追加气泡执行短距上浮淡入。"), scenes: ldScenes, duration: 320, second: ["rise", "Entry rise", "入场位移", "px", 4, 20, 10], use: text("AI chats and activity feeds.", "对话流与活动记录。"), avoid: text("Dense static archives.", "静态历史存档。") });
export const faqPlusMorphCase = study({ id: "CRAFT-80", slug: "faq-plus-morph", category: "nav", title: text("FAQ Morph", "问答加减变形"), hint: text("Toggle questions cleanly", "展开问答观察加号收成减号"), task: text("Plus rotates cleanly into minus while answers unfold smoothly.", "加号旋转收成减号，答案区块无跳动展开。"), how: text("Sync vertical bar collapse with grid-template-rows.", "同步竖线收隐与行高展开。"), scenes: ldScenes, duration: 340, second: ["stagger", "Delay", "微错峰", "ms", 0, 50, 24], use: text("Help centers and FAQs.", "帮助中心与常见问题。"), avoid: text("Always-visible legal copy.", "必须默认展开的条款。") });
export const boundedMeterStepCase = study({ id: "CRAFT-81", slug: "bounded-meter-step", category: "control", title: text("Bounded Meter", "步进边界反馈"), hint: text("Tap past 0 or 5 for elastic bump", "点至两端边界感受轻撞回弹"), task: text("A five-step capsule meter that gently bumps when stepping beyond bounds.", "五档胶囊步进器触及边界时产生柔和弹性碰撞。"), how: text("Apply brief horizontal nudge on out-of-range taps.", "越界点击时施加短暂水平弹撞。"), scenes: ldScenes, duration: 280, second: ["elastic", "Edge bump", "边界回弹", "px", 2, 16, 8], use: text("Small bounded levels.", "有限档位强弱调节。"), avoid: text("Exact decimal input.", "小数精确录入。") });
export const sortOrderReorderCase = study({ id: "CRAFT-82", slug: "sort-order-reorder", category: "nav", title: text("Smooth Reorder", "平滑排序归位"), hint: text("Switch sort mode to glide rows", "切换排序方式看条目穿梭换位"), task: text("Rows physically glide past each other into their new ranked slots.", "条目沿纵向轨道平滑穿梭换位至新排序位置。"), how: text("Position each row absolutely via translateY(slot × height).", "按新序号映射纵向位移实现平滑重排。"), scenes: ldScenes, duration: 400, second: ["stagger", "Row stagger", "行间错峰", "ms", 0, 45, 20], use: text("Sortable lists and boards.", "可排序列表与榜单。"), avoid: text("Huge 1000-row tables.", "千行级大型数据表。") });
export const readingDepthBarCase = study({ id: "CRAFT-83", slug: "reading-depth-bar", category: "feedback", title: text("Reading Rail", "阅读进度导轨"), hint: text("Jump chapters or trigger overscroll", "切换章节或触发越界弹性"), task: text("A hairline vermilion reading rail expands subtly when pulled past 100%.", "顶部红色阅读细线在越界时轻微弹性增厚并回落。"), how: text("Transition rail width and pulse scaleY on overscroll.", "过渡宽度并在越界瞬间弹性放大高度。"), scenes: ldScenes, duration: 320, second: ["elastic", "Overscroll", "越界弹性", "", 4, 24, 12], use: text("Long-form reading views.", "长文阅读进度指示。"), avoid: text("Short single-screen cards.", "单屏短卡片。") });
export const conflictRenamePillCase = study({ id: "CRAFT-84", slug: "conflict-rename-pill", category: "feedback", title: text("Name Conflict", "重名冲突处理"), hint: text("Retry conflict or rename to -v2", "重试触发抖动或一键重命名"), task: text("A duplicate filename shakes softly in vermilion until resolved with a one-tap suffix.", "重名提示轻柔抖动，一键追加 -v2 即可化解冲突。"), how: text("Trigger short damped shake keyframes on conflict retry.", "重试冲突时执行短促阻尼摇晃。"), scenes: ldScenes, duration: 360, second: ["shake", "Shake width", "抖动幅度", "px", 4, 16, 8], use: text("File restores and uploads.", "文件恢复与重名校验。"), avoid: text("Unvalidated silent overwrites.", "静默覆盖的危险操作。") });
export const asyncResultSwapCase = study({ id: "CRAFT-85", slug: "async-result-swap", category: "feedback", title: text("Calm Swap", "异步结果替换"), hint: text("Swap query under the top sweep", "顶边细线扫过并柔和替换结果"), task: text("Current items stay readable under a hairline sweep before fading cleanly into new results.", "旧结果先保留可读并配顶边细线扫动，再柔和切换新数据。"), how: text("Dim old rows slightly during top bar sweep, then enter new set.", "加载期轻暗旧数据并扫过红线，随后平滑入场。"), scenes: ldScenes, duration: 340, second: ["travel", "Entry offset", "入场位移", "px", 4, 22, 12], use: text("Search refreshes and filters.", "搜索与异步列表刷新。"), avoid: text("Blank white loading flashes.", "整块闪白清空加载。") });
export const replyInsertGlideCase = study({ id: "CRAFT-86", slug: "reply-insert-glide", category: "feedback", title: text("Inline Reply", "新回复归位"), hint: text("Post a reply to open space", "发送回复感受空间平滑撑开"), task: text("Posting opens space seamlessly before settling the new reply with a vermilion dot.", "发送后原地顺滑撑开高度并落定带红点的新回复。"), how: text("Combine grid-template-rows with upward fade entry.", "结合行高展开与轻柔上浮淡入。"), scenes: ldScenes, duration: 380, second: ["rise", "Reply rise", "上浮位移", "px", 4, 20, 10], use: text("Comment threads and notes.", "评论区与讨论串。"), avoid: text("Modal-only reply forms.", "全屏弹窗回复。") });
export const commandCursorGlideCase = study({ id: "CRAFT-87", slug: "command-cursor-glide", category: "nav", title: text("Command Glide", "搜索游标滑行"), hint: text("Hover commands to glide the bar", "划过命令感受高亮条连续追踪"), task: text("A single soft highlight bar glides smoothly across command rows without flicker.", "单条柔和红底游标在命令项间无缝追踪无闪烁。"), how: text("Translate one shared background bar by row index.", "按悬停索引连续平移共享高亮条。"), scenes: ldScenes, duration: 260, second: ["travel", "Text nudge", "文字轻移", "px", 0, 16, 8], use: text("Command palettes and search.", "命令面板与快捷搜索。"), avoid: text("Static paragraph links.", "普通正文超链接。") });
export const batchHistoryUndoCase = study({ id: "CRAFT-88", slug: "batch-history-undo", category: "feedback", title: text("Batch History", "整组撤销重做"), hint: text("Undo or redo all four steps", "一键整组错峰撤销或重做"), task: text("Four editorial steps roll back and forward as a crisp staggered cascade.", "四步编辑记录按逆序或正序错峰整组撤回与重做。"), how: text("Flip transitionDelay direction between undo and redo.", "切换撤销/重做时反转错峰顺序。"), scenes: ldScenes, duration: 380, second: ["stagger", "Step delay", "步间错峰", "ms", 0, 70, 35], use: text("Multi-step undo stacks.", "多步骤批处理撤销。"), avoid: text("Single atomic toggles.", "单步即时开关。") });
export const kineticGridMorphCase = study({ id: "CRAFT-89", slug: "kinetic-grid-morph", category: "media", title: text("Kinetic Matrix", "图形矩阵变奏"), hint: text("Switch formations to rotate bars", "切换阵型看 16 根线条韵律编排"), task: text("Sixteen geometric bars rotate smoothly between Grid, Orbit, Wave, and Cross.", "16 根瑞士几何短线在网格、轨道、波浪与十字阵型间流畅变奏。"), how: text("Stagger CSS transforms across a 4×4 matrix.", "在 4×4 矩阵上错峰插值旋转与位移。"), scenes: ldScenes, duration: 480, second: ["stagger", "Bar stagger", "线条错峰", "ms", 0, 40, 16], use: text("Brand moments and showcases.", "品牌视觉与创意展示。"), avoid: text("Dense utility forms.", "高密度业务表单。") });
export const vinylSleevePullCase = study({ id: "CRAFT-90", slug: "vinyl-sleeve-pull", category: "media", title: text("Vinyl Sleeve", "极简黑胶封套"), hint: text("Hover to peek, click to pull out", "悬停轻露，点击对称抽出唱片"), task: text("Minimalist porcelain sleeve and grooved black record glide symmetrically apart.", "瓷白封套与带红芯的黑胶唱片向两侧对称平滑抽出。"), how: text("Split opposing translateX travel and rotate record proportionally.", "两层反向对半分摊行程并同步转动唱片。"), scenes: ldScenes, duration: 560, second: ["travel", "Pull travel", "抽出距离", "%", 20, 56, 36], use: text("Album art and media cards.", "专辑封面与视听展示。"), avoid: text("Utilitarian playback controls.", "需要明确按钮的播放器。") });
export const contactFanDeckCase = study({ id: "CRAFT-91", slug: "contact-fan-deck", category: "media", title: text("Print Fan", "三联画片扇"), hint: text("Hover or click any print", "划过或点击扶正抬起画片"), task: text("Three geometric Swiss prints lift cleanly from their bottom hinge while neighbors part.", "三张极简画片绕底边展开，选中片扶正上提、邻片让位。"), how: text("Rotate around bottom transform-origin and elevate focused plate.", "绕底部锚点对称展开并抬升焦点片。"), scenes: ldScenes, duration: 460, second: ["angle", "Fan angle", "展开角度", "°", 6, 24, 14], use: text("Curated 3-card collections.", "三张一组的精选画片集。"), avoid: text("Large comparison matrices.", "大规模横向对比图。") });
export const baselineRiseCase = study({ id: "CRAFT-92", slug: "baseline-rise", category: "media", title: text("Baseline Rise", "基线升起"), hint: text("Replay headline mask reveal", "重播标题从基线遮罩升起"), task: text("Headline lines emerge cleanly out of horizontal baseline masks.", "标题逐行从水平基线遮罩中利落升起。"), how: text("Translate lines from 108% inside overflow-hidden masks.", "在裁切容器内从底部错峰平移显现。"), scenes: ldScenes, duration: 420, second: ["stagger", "Line delay", "行间错峰", "ms", 0, 100, 65], use: text("Hero editorial entrances.", "首屏主标题入场。"), avoid: text("Dense body paragraphs.", "大段正文阅读区。") });
export const swissRailClockCase = study({ id: "CRAFT-93", slug: "swiss-rail-clock", category: "media", title: text("Railway Clock", "瑞士铁路钟"), hint: text("Watch the red hand pause at 12", "观察红针在 12 点处的停顿"), task: text("Classic Swiss railway dial with a smooth lollipop second hand pausing briefly at the top.", "致敬瑞士铁路钟经典节律，红圆秒针每圈在顶部停顿。"), how: text("Pause rotation at 86%–100% of each cycle.", "在周期末尾短暂停顿形成节律。"), scenes: ldScenes, duration: 480, second: ["speed", "Clock speed", "走时速度", "%", 50, 180, 100], use: text("Ambient rhythm showcases.", "品牌节奏与时间展示。"), avoid: text("High-precision stopwatches.", "精确计时工具。") });
export const splitCurtainWipeCase = study({ id: "CRAFT-94", slug: "split-curtain-wipe", category: "media", title: text("Asymmetric Wipe", "非对称擦除"), hint: text("Switch editions to wipe panes", "切换版本感受错峰擦除"), task: text("Two asymmetric poster columns wipe in with gentle stagger.", "非对称双栏海报错峰擦除切换。"), how: text("Animate clip-path inset across left and right columns.", "对双栏错峰过渡 clip-path inset。"), scenes: ldScenes, duration: 440, second: ["stagger", "Pane delay", "栏间错峰", "ms", 0, 120, 70], use: text("Editorial hero banners.", "编辑型海报切换。"), avoid: text("Small utility cards.", "轻量工具卡片。") });
export const odometerCounterCase = study({ id: "CRAFT-95", slug: "odometer-counter", category: "control", title: text("Tabular Odometer", "四位滚轮数"), hint: text("Jump between numeric presets", "切换数值观察四列错峰滚动"), task: text("Four-digit tabular counter rolling each digit column smoothly.", "四位等宽数字分列滚轮顺滑切换。"), how: text("Slide vertical 0–9 strips with column stagger.", "按列错峰平移 0–9 数字带。"), scenes: ldScenes, duration: 420, second: ["stagger", "Digit delay", "位间错峰", "ms", 0, 80, 40], use: text("Hero stats and milestones.", "核心指标与里程碑。"), avoid: text("Sub-second live telemetry.", "高频实时刷新。") });
export const modularGridExpandCase = study({ id: "CRAFT-96", slug: "modular-grid-expand", category: "nav", title: text("Modular Expand", "模数栏位展开"), hint: text("Click any column to widen", "点击任意栏位平滑展宽"), task: text("Three modular columns trade flex width gracefully on click.", "三栏模数网格点击后平滑交换聚焦宽度。"), how: text("Transition flex ratio across columns.", "过渡相邻栏位的 flex 占比。"), scenes: ldScenes, duration: 380, second: ["spread", "Focus ratio", "聚焦比例", "", 16, 36, 24], use: text("Feature trios and galleries.", "三列特性展示。"), avoid: text("Equal-width data tables.", "等宽数据表格。") });
export const mastheadCompressCase = study({ id: "CRAFT-97", slug: "masthead-compress", category: "nav", title: text("Sticky Masthead", "吸顶刊头压缩"), hint: text("Toggle scroll compression", "切换滚动压缩顶栏高度"), task: text("Oversized masthead shrinks cleanly into a compact sticky bar.", "大字刊头平滑收束为紧凑吸顶导航栏。"), how: text("Transition header height and title font-size together.", "同步过渡顶栏高度与字号。"), scenes: ldScenes, duration: 360, second: ["lift", "Body shift", "内容上移", "px", 0, 20, 12], use: text("Editorial publication headers.", "刊物型顶部导航。"), avoid: text("Fixed compact app bars.", "固定紧凑工具栏。") });
export const crosshairSnapGridCase = study({ id: "CRAFT-98", slug: "crosshair-snap-grid", category: "control", title: text("Crosshair Snap", "准星吸附网格"), hint: text("Move across the dot matrix", "划过点阵感受十字准星吸附"), task: text("Thin vermilion crosshair snaps magnetically onto nearest grid node.", "细红十字准星磁吸锁定最近网格节点并显示坐标。"), how: text("Translate X and Y hairlines smoothly to node center.", "平滑平移横纵参考线至节点中心。"), scenes: ldScenes, duration: 240, second: ["radius", "Node size", "节点直径", "px", 4, 10, 6], use: text("Coordinate pickers and grids.", "坐标拾取与对齐网。"), avoid: text("Simple text menus.", "常规文字菜单。") });
export const typeInvertHoverCase = study({ id: "CRAFT-99", slug: "type-invert-hover", category: "media", title: text("Type Inversion", "文字反色扫掠"), hint: text("Hover rows to invert contrast", "划过条目感受反色扫掠"), task: text("Solid ink sweeps smoothly across rows inverting label contrast.", "墨色底块横向扫过条目，文字反白并轻移。"), how: text("Slide solid fill behind text from -101% to 0.", "在文字下方扫入反色背景层。"), scenes: ldScenes, duration: 280, second: ["travel", "Text shift", "文字位移", "px", 0, 20, 10], use: text("Bold editorial indexes.", "强风格目录索引。"), avoid: text("Dense muted tables.", "低对比密集表格。") });
export const accessGatePillCase = study({ id: "CRAFT-100", slug: "access-gate-pill", category: "feedback", title: text("Access Gate", "权限申请胶囊"), hint: text("Step through request and grant", "依次体验申请与授权状态"), task: text("Clean state pill steps calmly from restricted to pending to approved.", "权限状态从受限、待审批平和过渡至已授权。"), how: text("Transition pill tint and status label cleanly.", "平滑过渡胶囊色彩与状态文案。"), scenes: ldScenes, duration: 380, second: ["speed", "Transition", "变化速度", "%", 60, 160, 100], use: text("Private resource gates.", "私有资源申请。"), avoid: text("Public open links.", "公开免权限链接。") });
export const accordionLiftRowsCase = study({ id: "CRAFT-101", slug: "accordion-lift-rows", category: "nav", title: text("Layered Accordion", "分层折叠行"), hint: text("Height opens before copy rises", "先撑开空间再浮现正文"), task: text("Separate height growth from delayed copy rise for airy motion.", "高度展开与正文微抬淡入分离，节奏更舒展。"), how: text("Delay text opacity/translate inside grid-template-rows.", "在行高展开容器内延迟正文入场。"), scenes: ldScenes, duration: 360, second: ["stagger", "Copy delay", "正文延迟", "ms", 0, 90, 45], use: text("Clean expandable sections.", "清爽可折叠说明。"), avoid: text("Deeply nested trees.", "多层嵌套树。") });
export const sourceChipIntakeCase = study({ id: "CRAFT-102", slug: "source-chip-intake", category: "feedback", title: text("Source Intake", "来源标签注入"), hint: text("Tap + to pop a new chip", "点击加号弹性注入新来源"), task: text("New source pills pop smoothly into the reference bar.", "新参考来源以弹簧胶囊形态顺滑加入。"), how: text("Scale and lift newly mounted pills cleanly.", "新挂载标签执行短距上浮缩放。"), scenes: ldScenes, duration: 360, second: ["rise", "Pop rise", "弹入位移", "px", 2, 16, 8], use: text("Citations and context chips.", "引用与上下文标签。"), avoid: text("Static read-only tags.", "纯静态标签。") });
export const alignGlyphBarCase = study({ id: "CRAFT-103", slug: "align-glyph-bar", category: "control", title: text("Text Alignment", "对齐滑移演示"), hint: text("Toggle left, center, or right", "切换左中右观察线条滑行"), task: text("Typographic lines physically glide to their chosen alignment.", "文字示意线条随对齐方式平滑横移。"), how: text("Translate each bar horizontally by remaining slack.", "按剩余留白平移各行示意条。"), scenes: ldScenes, duration: 320, second: ["travel", "Shift ratio", "偏移幅度", "", 10, 22, 16], use: text("Editor formatting toolbars.", "编辑器排版栏。"), avoid: text("Non-layout settings.", "非排版类设置。") });
export const anchorCopyBadgeCase = study({ id: "CRAFT-104", slug: "anchor-copy-badge", category: "feedback", title: text("Anchor Copy", "锚点复制反馈"), hint: text("Tap # to copy heading link", "点击 # 切换为已复制徽章"), task: text("Subtle anchor button morphs into a vermilion confirmation pill.", "锚点按钮原地变红显示已复制后柔和复位。"), how: text("Transition pill color and gentle lift.", "过渡底色与轻抬位移。"), scenes: ldScenes, duration: 300, second: ["rise", "Lift nudge", "轻抬高度", "px", 2, 16, 8], use: text("Doc heading permalinks.", "文档标题锚点。"), avoid: text("Large primary CTAs.", "大型主行动按钮。") });
export const approvalQueueFlowCase = study({ id: "CRAFT-105", slug: "approval-queue-flow", category: "feedback", title: text("Approval Queue", "审批出队流"), hint: text("Approve or reject to advance", "点击通过或驳回推进队列"), task: text("Cards exit left or right cleanly while the next request replaces them.", "当前审批卡按结果左右退出，下一条自动补位。"), how: text("Exit card via translateX + rotate before advancing index.", "带倾角退出当前卡片后切换下一项。"), scenes: ldScenes, duration: 380, second: ["travel", "Exit swing", "退出位移", "px", 12, 36, 24], use: text("Triage and review queues.", "连续审批与分拣。"), avoid: text("Multi-column comparison.", "多列同时对比。") });
export const archivePocketDropCase = study({ id: "CRAFT-106", slug: "archive-pocket-drop", category: "feedback", title: text("Archive Pocket", "归档口袋收纳"), hint: text("Stow the card into the pocket", "点击口袋将卡片缩小收入"), task: text("A document card scales downward into the archive counter pill.", "文档卡片缩小下沉收入底部归档口袋。"), how: text("Combine translateY, scale, and opacity into pocket.", "协同下沉缩放与透明度淡出。"), scenes: ldScenes, duration: 420, second: ["scale", "Stow scale", "收入缩放", "%", 60, 92, 78], use: text("Stow & restore workflows.", "收起与恢复交互。"), avoid: text("Instant hard deletes.", "不可恢复的删除。") });
export const attachmentRouteChipCase = study({ id: "CRAFT-107", slug: "attachment-route-chip", category: "nav", title: text("File Routing", "附件归类路由"), hint: text("Pick a folder to move the pill", "选择文件夹让附件滑移归类"), task: text("An attachment pill glides across folder targets cleanly.", "附件胶囊在目标文件夹间平滑滑移。"), how: text("Translate pill horizontally over target slot.", "按目标索引平移附件胶囊。"), scenes: ldScenes, duration: 340, second: ["travel", "Route span", "移动跨度", "", 12, 24, 18], use: text("Folder routing controls.", "文件分类与路由。"), avoid: text("Deep multi-level trees.", "深层多级树。") });
export const backlinkPeekCardCase = study({ id: "CRAFT-108", slug: "backlink-peek-card", category: "nav", title: text("Backlink Peek", "反向链接预读"), hint: text("Toggle the floating preview", "点击红链切换浮层预读"), task: text("A compact preview card rises smoothly above an inline backlink.", "点击文内双链后在上方柔和浮出摘要卡片。"), how: text("Pair opacity and short upward scale transform.", "配合透明度与轻抬缩放显现。"), scenes: ldScenes, duration: 300, second: ["rise", "Pop rise", "浮出位移", "px", 4, 18, 10], use: text("Knowledge bases and notes.", "知识库与笔记双链。"), avoid: text("Long full-page editors.", "长篇全屏编辑器。") });
export const backupStageStepsCase = study({ id: "CRAFT-109", slug: "backup-stage-steps", category: "feedback", title: text("Backup Stages", "三段备份进度"), hint: text("Advance through Scan, Pack, Cloud", "点击推进三段备份节点"), task: text("Connecting hairline fills smoothly as each backup node pops active.", "细线进度平滑推进并依次点亮三个阶段节点。"), how: text("Animate connector width and node scale.", "过渡连线宽度与节点弹出。"), scenes: ldScenes, duration: 400, second: ["stagger", "Node delay", "节点错峰", "ms", 0, 80, 40], use: text("Multi-stage sync flows.", "多阶段同步步骤。"), avoid: text("Unknown duration spinners.", "未知时长转圈。") });
export const batchPickBarCase = study({ id: "CRAFT-110", slug: "batch-pick-bar", category: "control", title: text("Batch Action Bar", "批量操作浮栏"), hint: text("Toggle items to show action bar", "勾选条目唤起底部批量胶囊"), task: text("A floating selection capsule rises cleanly when one or more rows are picked.", "选中条目后底部浮出简洁批量计数胶囊。"), how: text("Reveal bottom bar smoothly from translateY offset.", "按选中数平滑上浮显示底栏。"), scenes: ldScenes, duration: 340, second: ["rise", "Bar rise", "浮出高度", "px", 4, 22, 12], use: text("Multi-select toolbars.", "列表多选工具栏。"), avoid: text("Single-pick radio sets.", "单选设置组。") });
export const bindVolumesStackCase = study({ id: "CRAFT-111", slug: "bind-volumes-stack", category: "media", title: text("Bind Volumes", "多册合订"), hint: text("Toggle loose folios and bound book", "切换单册散放与合订一体"), task: text("Three chapter folios draw seamlessly together into one bound spine.", "三册分卷平滑靠拢合并为统一书脊。"), how: text("Collapse flex gap and tighten border radius together.", "同步收拢间距与圆角半径。"), scenes: ldScenes, duration: 460, second: ["gap", "Split gap", "拆分间距", "", 6, 22, 14], use: text("Collections and grouping.", "合集打包与合并。"), avoid: text("Flat text checklists.", "纯文本清单。") });
export const bookmarkFoldTabCase = study({ id: "CRAFT-112", slug: "bookmark-fold-tab", category: "control", title: text("Margin Fold Tab", "页边折签"), hint: text("Fold the red tab inward", "点击折入或收回右侧红签"), task: text("A vermilion index tab slides smoothly inward from the card edge.", "红色索引页签从卡片右边平滑折入。"), how: text("Animate tab width from 0 to target fold depth.", "过渡页签宽度实现折入效果。"), scenes: ldScenes, duration: 380, second: ["fold", "Tab depth", "页签深度", "", 10, 26, 18], use: text("Saved reading pages.", "阅读页面标记。"), avoid: text("Crowded table cells.", "密集表格单元。") });
export const branchTreeExpandCase = study({ id: "CRAFT-113", slug: "branch-tree-expand", category: "nav", title: text("Tree Branch", "树枝目录展开"), hint: text("Toggle folder to unfold children", "点击目录平滑展开子文件"), task: text("Nested children glide open behind a crisp vertical guide line.", "子文件在左侧细竖线内平滑错峰展开。"), how: text("Pair caret rotation with grid-template-rows.", "配合箭头旋转与行高展开。"), scenes: ldScenes, duration: 340, second: ["stagger", "Item delay", "子项错峰", "ms", 0, 60, 32], use: text("File explorers and nav trees.", "文件树与导航目录。"), avoid: text("Flat single-level tabs.", "扁平单层切换。") });
export const bridgeLineConnectCase = study({ id: "CRAFT-114", slug: "bridge-line-connect", category: "media", title: text("Bridge Link", "节点连线桥"), hint: text("Toggle curved Bezier link", "点击绘制或断开节点连线"), task: text("An SVG Bezier curve draws cleanly between two glowing concept pills.", "SVG 贝塞尔曲线在两枚节点间顺滑勾勒连接。"), how: text("Transition stroke-dashoffset along curve path.", "沿曲线路径过渡虚线偏移。"), scenes: ldScenes, duration: 440, second: ["thickness", "Line width", "线宽", "px", 1, 5, 2], use: text("Graph & flow diagrams.", "关系图与连线流程。"), avoid: text("Plain bullet lists.", "普通项目列表。") });
export const briefSortSwitchCase = study({ id: "CRAFT-115", slug: "brief-sort-switch", category: "nav", title: text("Brief Reorder", "简报重排"), hint: text("Toggle default and priority order", "切换默认与优先级顺序"), task: text("Three brief cards glide smoothly past each other into ranked order.", "三张简报卡平滑穿梭重排至新顺序。"), how: text("Translate each card vertically by sorted slot index.", "按排序序号映射纵向位移。"), scenes: ldScenes, duration: 360, second: ["stagger", "Row delay", "行间错峰", "ms", 0, 50, 24], use: text("Priority lists and queues.", "优先级列表切换。"), avoid: text("Large unsorted logs.", "超长未排序日志。") });
export const budgetThresholdBarCase = study({ id: "CRAFT-116", slug: "budget-threshold-bar", category: "feedback", title: text("Budget Threshold", "预算阈值条"), hint: text("Cross 80% to trigger vermilion alert", "跨过 80% 触发红标提示"), task: text("A calm bar flips vermilion with a crisp badge when crossing its marker.", "越过阈值刻度瞬间切换信号红并更新状态徽章。"), how: text("Animate width and threshold color state.", "过渡填充宽度与超限警示色。"), scenes: ldScenes, duration: 380, second: ["threshold", "Limit point", "阈值位置", "%", 50, 90, 80], use: text("Quotas and capacity bars.", "配额与容量监控。"), avoid: text("Unbounded counters.", "无上限计数值。") });
export const categorySlotCreateCase = study({ id: "CRAFT-117", slug: "category-slot-create", category: "feedback", title: text("New Category", "新分类落位"), hint: text("Add a new category pill", "点击新建分类并弹性落位"), task: text("Fresh category rows pop calmly into the list with a vermilion dot.", "新建分类带红点标记弹性落入列表。"), how: text("Animate newly inserted row with spring entrance.", "为新增条目施加轻弹入场。"), scenes: ldScenes, duration: 360, second: ["rise", "Entry rise", "入场位移", "px", 2, 16, 8], use: text("Custom tag/folder creation.", "自定义分类新增。"), avoid: text("Fixed enum menus.", "固定枚举菜单。") });
export const chapterDaysStripCase = study({ id: "CRAFT-118", slug: "chapter-days-strip", category: "control", title: text("Streak Strip", "七日打卡条"), hint: text("Tap days to toggle completion", "点击星期圆钮切换打卡"), task: text("Seven day discs pop crisply in vermilion while updating the live streak.", "七枚日期圆钮点击弹性变红并同步统计。"), how: text("Scale pressed day disc with spring curve.", "按弹簧曲线缩放高亮日期圆钮。"), scenes: ldScenes, duration: 280, second: ["overshoot", "Pop spring", "过冲弹性", "%", 0, 30, 16], use: text("Habit & reading streaks.", "阅读打卡与习惯追踪。"), avoid: text("Full monthly calendars.", "完整月历选择器。") });
export const characterChainLinkCase = study({ id: "CRAFT-119", slug: "character-chain-link", category: "media", title: text("Chain Sequence", "节点依次串联"), hint: text("Toggle sequential link animation", "观察四节点顺序串联动画"), task: text("Four monogram nodes light up sequentially as bridges draw between them.", "四个字母节点与中间连线从左到右依次点亮串联。"), how: text("Cascade scaleX and border tint with staggered delay.", "错峰级联缩放连线并点亮节点。"), scenes: ldScenes, duration: 420, second: ["stagger", "Link delay", "级联错峰", "ms", 15, 90, 55], use: text("Pipeline & flow intros.", "流程串联演示。"), avoid: text("Instant toggle switches.", "即时单点开关。") });
export const chatDockCornerCase = study({ id: "CRAFT-120", slug: "chat-dock-corner", category: "nav", title: text("Corner Chat Dock", "角落对话停靠"), hint: text("Expand the floating corner pill", "点击右下角胶囊展开对话"), task: text("A quiet floating pill morphs cleanly upward into a reply panel.", "右下角悬浮胶囊平滑展开为对话卡片。"), how: text("Morph width, height, and border-radius together.", "同步过渡宽高与圆角形态。"), scenes: ldScenes, duration: 380, second: ["rise", "Lift offset", "微抬位移", "px", 4, 22, 12], use: text("Non-blocking help widgets.", "非阻塞角落助手。"), avoid: text("Full-screen messaging apps.", "全屏聊天界面。") });
export const clearFieldSweepCase = study({ id: "CRAFT-121", slug: "clear-field-sweep", category: "control", title: text("Field Clear", "搜索框一键清空"), hint: text("Tap × to sweep query away", "点击 × 扫走文字并收起按钮"), task: text("Clearing sweeps query text gently left while shrinking the clear button.", "清空时文字柔和左移淡出，清除按钮同步缩隐。"), how: text("Transition text offset and button scale together.", "同步过渡文字偏移与按钮缩放。"), scenes: ldScenes, duration: 300, second: ["travel", "Sweep offset", "扫除位移", "px", 6, 24, 14], use: text("Search & filter inputs.", "搜索与筛选输入框。"), avoid: text("Read-only labels.", "只读展示文本。") });
