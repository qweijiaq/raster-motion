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
        /(lang|sceneId|duration|spread|thickness|travel|depth|threshold|aperture|fold|recoil|boost|elastic|stagger|stretch|tilt|sweep|sheen)\s*=\s*("[^"]+"|\d+)/g,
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
