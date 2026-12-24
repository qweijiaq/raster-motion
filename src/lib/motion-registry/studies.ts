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
export const cloneNodeWireCase = study({ id: "CRAFT-122", slug: "clone-node-wire", category: "media", title: text("Clone Wire", "带线复制"), hint: text("Interact to preview Clone Wire", "点击体验「带线复制」平滑过渡"), task: text("Minimal Swiss tactile study for Clone Wire.", "面向「带线复制」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive clone wire workflows.", "适合需要清晰空间反馈的「带线复制」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const conceptMergeOrbCase = study({ id: "CRAFT-123", slug: "concept-merge-orb", category: "media", title: text("Concept Merge", "概念合并"), hint: text("Interact to preview Concept Merge", "点击体验「概念合并」平滑过渡"), task: text("Minimal Swiss tactile study for Concept Merge.", "面向「概念合并」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 400, second: ["gap", "Gap", "间距", "px", 6, 24, 14], use: text("Interactive concept merge workflows.", "适合需要清晰空间反馈的「概念合并」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const threadContinueBarCase = study({ id: "CRAFT-124", slug: "thread-continue-bar", category: "feedback", title: text("Thread Continuation", "对话续接"), hint: text("Interact to preview Continue Thread", "点击体验「续写展开」平滑过渡"), task: text("Minimal Swiss tactile study for Continue Thread.", "面向「续写展开」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["rise", "Rise", "浮起", "px", 4, 18, 10], use: text("Interactive continue thread workflows.", "适合需要清晰空间反馈的「续写展开」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const resendCountdownRingCase = study({ id: "CRAFT-125", slug: "resend-countdown-ring", category: "feedback", title: text("Resend Lock", "重发倒计时"), hint: text("Interact to preview Resend Lock", "点击体验「重发倒计时」平滑过渡"), task: text("Minimal Swiss tactile study for Resend Lock.", "面向「重发倒计时」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["speed", "Speed", "速度", "%", 60, 160, 100], use: text("Interactive resend lock workflows.", "适合需要清晰空间反馈的「重发倒计时」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const crossLibraryBridgeCase = study({ id: "CRAFT-126", slug: "cross-library-bridge", category: "nav", title: text("Cross Library", "跨库迁移"), hint: text("Interact to preview Cross Library", "点击体验「跨库迁移」平滑过渡"), task: text("Minimal Swiss tactile study for Cross Library.", "面向「跨库迁移」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive cross library workflows.", "适合需要清晰空间反馈的「跨库迁移」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const dateHoverPreviewCase = study({ id: "CRAFT-127", slug: "date-hover-preview", category: "control", title: text("Date Preview", "日期暂选"), hint: text("Interact to preview Date Preview", "点击体验「日期暂选」平滑过渡"), task: text("Minimal Swiss tactile study for Date Preview.", "面向「日期暂选」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 300, second: ["rise", "Rise", "浮起", "px", 4, 18, 10], use: text("Interactive date preview workflows.", "适合需要清晰空间反馈的「日期暂选」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const densityToggleGridCase = study({ id: "CRAFT-128", slug: "density-toggle-grid", category: "control", title: text("List Density", "列表密度"), hint: text("Interact to preview Density Toggle", "点击体验「密度切换」平滑过渡"), task: text("Minimal Swiss tactile study for Density Toggle.", "面向「密度切换」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["gap", "Gap", "间距", "px", 6, 24, 14], use: text("Interactive density toggle workflows.", "适合需要清晰空间反馈的「密度切换」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const relationOrbitCardCase = study({ id: "CRAFT-129", slug: "relation-orbit-card", category: "nav", title: text("Relation Orbit", "关系详情"), hint: text("Interact to preview Relation Orbit", "点击体验「关系详情」平滑过渡"), task: text("Minimal Swiss tactile study for Relation Orbit.", "面向「关系详情」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 400, second: ["spread", "Spread", "展开", "", 10, 28, 18], use: text("Interactive relation orbit workflows.", "适合需要清晰空间反馈的「关系详情」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const diffContextFoldCase = study({ id: "CRAFT-130", slug: "diff-context-fold", category: "nav", title: text("Diff Context", "差异上下文"), hint: text("Interact to preview Diff Context", "点击体验「折叠未变行」平滑过渡"), task: text("Minimal Swiss tactile study for Diff Context.", "面向「折叠未变行」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive diff context workflows.", "适合需要清晰空间反馈的「折叠未变行」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const draftAutosavePillCase = study({ id: "CRAFT-131", slug: "draft-autosave-pill", category: "feedback", title: text("Untitled Draft", "未命名文稿"), hint: text("Interact to preview Draft Autosave", "点击体验「存稿状态」平滑过渡"), task: text("Minimal Swiss tactile study for Draft Autosave.", "面向「存稿状态」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["speed", "Speed", "速度", "%", 60, 160, 100], use: text("Interactive draft autosave workflows.", "适合需要清晰空间反馈的「存稿状态」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const draftLinkChipsCase = study({ id: "CRAFT-132", slug: "draft-link-chips", category: "nav", title: text("Linked Drafts", "关联草稿"), hint: text("Interact to preview Draft Links", "点击体验「草稿内链」平滑过渡"), task: text("Minimal Swiss tactile study for Draft Links.", "面向「草稿内链」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive draft links workflows.", "适合需要清晰空间反馈的「草稿内链」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const draftSavedToastCase = study({ id: "CRAFT-133", slug: "draft-saved-toast", category: "feedback", title: text("Composer", "编辑区"), hint: text("Interact to preview Draft Toast", "点击体验「存稿轻提示」平滑过渡"), task: text("Minimal Swiss tactile study for Draft Toast.", "面向「存稿轻提示」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 320, second: ["rise", "Rise", "浮起", "px", 4, 18, 10], use: text("Interactive draft toast workflows.", "适合需要清晰空间反馈的「存稿轻提示」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const dualRunCompareCase = study({ id: "CRAFT-134", slug: "dual-run-compare", category: "feedback", title: text("Dual Run", "双轨对比"), hint: text("Interact to preview Dual Run", "点击体验「双轨对比」平滑过渡"), task: text("Minimal Swiss tactile study for Dual Run.", "面向「双轨对比」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["speed", "Speed", "速度", "%", 60, 160, 100], use: text("Interactive dual run workflows.", "适合需要清晰空间反馈的「双轨对比」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const duplicateCardForkCase = study({ id: "CRAFT-135", slug: "duplicate-card-fork", category: "media", title: text("Duplicate Fork", "卡片分叉"), hint: text("Interact to preview Duplicate Fork", "点击体验「卡片分叉」平滑过渡"), task: text("Minimal Swiss tactile study for Duplicate Fork.", "面向「卡片分叉」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive duplicate fork workflows.", "适合需要清晰空间反馈的「卡片分叉」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const waitEtaMeterCase = study({ id: "CRAFT-136", slug: "wait-eta-meter", category: "feedback", title: text("ETA Estimate", "等待预估"), hint: text("Interact to preview ETA Estimate", "点击体验「等待预估」平滑过渡"), task: text("Minimal Swiss tactile study for ETA Estimate.", "面向「等待预估」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["speed", "Speed", "速度", "%", 60, 160, 100], use: text("Interactive eta estimate workflows.", "适合需要清晰空间反馈的「等待预估」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const evidenceFoldCardCase = study({ id: "CRAFT-137", slug: "evidence-fold-card", category: "nav", title: text("Supporting Quotes", "引用论据"), hint: text("Interact to preview Evidence Fold", "点击体验「论据折叠」平滑过渡"), task: text("Minimal Swiss tactile study for Evidence Fold.", "面向「论据折叠」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive evidence fold workflows.", "适合需要清晰空间反馈的「论据折叠」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const evidenceSplitViewCase = study({ id: "CRAFT-138", slug: "evidence-split-view", category: "nav", title: text("Evidence Sides", "正反对照"), hint: text("Interact to preview Evidence Sides", "点击体验「正反对照」平滑过渡"), task: text("Minimal Swiss tactile study for Evidence Sides.", "面向「正反对照」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["spread", "Spread", "展开", "", 10, 28, 18], use: text("Interactive evidence sides workflows.", "适合需要清晰空间反馈的「正反对照」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const feedCheckPulseCase = study({ id: "CRAFT-139", slug: "feed-check-pulse", category: "feedback", title: text("Feed Status", "订阅动态"), hint: text("Interact to preview Feed Check", "点击体验「更新检测」平滑过渡"), task: text("Minimal Swiss tactile study for Feed Check.", "面向「更新检测」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["speed", "Speed", "速度", "%", 60, 160, 100], use: text("Interactive feed check workflows.", "适合需要清晰空间反馈的「更新检测」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const filterChipSlideCase = study({ id: "CRAFT-140", slug: "filter-chip-slide", category: "control", title: text("Filter Slide", "筛选滑块"), hint: text("Interact to preview Filter Slide", "点击体验「筛选滑块」平滑过渡"), task: text("Minimal Swiss tactile study for Filter Slide.", "面向「筛选滑块」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 300, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive filter slide workflows.", "适合需要清晰空间反馈的「筛选滑块」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const firstLineLeadCase = study({ id: "CRAFT-141", slug: "first-line-lead", category: "media", title: text("Opening Line", "首行聚焦"), hint: text("Interact to preview First Line Lead", "点击体验「首行引导」平滑过渡"), task: text("Minimal Swiss tactile study for First Line Lead.", "面向「首行引导」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 400, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive first line lead workflows.", "适合需要清晰空间反馈的「首行引导」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const graphIslandClusterCase = study({ id: "CRAFT-142", slug: "graph-island-cluster", category: "media", title: text("Graph Islands", "图谱聚类"), hint: text("Interact to preview Graph Islands", "点击体验「图谱聚类」平滑过渡"), task: text("Minimal Swiss tactile study for Graph Islands.", "面向「图谱聚类」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 420, second: ["spread", "Spread", "展开", "", 10, 28, 18], use: text("Interactive graph islands workflows.", "适合需要清晰空间反馈的「图谱聚类」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const guidePausePillCase = study({ id: "CRAFT-143", slug: "guide-pause-pill", category: "feedback", title: text("Guided Tour", "自动导览"), hint: text("Interact to preview Guide Pause", "点击体验「演示暂停」平滑过渡"), task: text("Minimal Swiss tactile study for Guide Pause.", "面向「演示暂停」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 320, second: ["speed", "Speed", "速度", "%", 60, 160, 100], use: text("Interactive guide pause workflows.", "适合需要清晰空间反馈的「演示暂停」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const historyScopeBarCase = study({ id: "CRAFT-144", slug: "history-scope-bar", category: "control", title: text("History Scope", "时间范围"), hint: text("Interact to preview History Scope", "点击体验「时间范围」平滑过渡"), task: text("Minimal Swiss tactile study for History Scope.", "面向「时间范围」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 300, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive history scope workflows.", "适合需要清晰空间反馈的「时间范围」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const imageBatchStackCase = study({ id: "CRAFT-145", slug: "image-batch-stack", category: "media", title: text("Image Batch", "批量图叠"), hint: text("Interact to preview Image Batch", "点击体验「批量图叠」平滑过渡"), task: text("Minimal Swiss tactile study for Image Batch.", "面向「批量图叠」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 400, second: ["spread", "Spread", "展开", "", 10, 28, 18], use: text("Interactive image batch workflows.", "适合需要清晰空间反馈的「批量图叠」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const imageInlineInsertCase = study({ id: "CRAFT-146", slug: "image-inline-insert", category: "media", title: text("Inline Insert", "文内插图"), hint: text("Interact to preview Inline Insert", "点击体验「文内插图」平滑过渡"), task: text("Minimal Swiss tactile study for Inline Insert.", "面向「文内插图」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["lift", "Lift", "轻抬", "px", 4, 18, 10], use: text("Interactive inline insert workflows.", "适合需要清晰空间反馈的「文内插图」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const imageUsageMeterCase = study({ id: "CRAFT-147", slug: "image-usage-meter", category: "feedback", title: text("Image Usage", "配额用量"), hint: text("Interact to preview Image Usage", "点击体验「配额用量」平滑过渡"), task: text("Minimal Swiss tactile study for Image Usage.", "面向「配额用量」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["threshold", "Limit", "阈值", "%", 50, 90, 75], use: text("Interactive image usage workflows.", "适合需要清晰空间反馈的「配额用量」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const impactConfirmCardCase = study({ id: "CRAFT-148", slug: "impact-confirm-card", category: "feedback", title: text("Bulk Change", "批量变更"), hint: text("Interact to preview Impact Check", "点击体验「影响范围」平滑过渡"), task: text("Minimal Swiss tactile study for Impact Check.", "面向「影响范围」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["shake", "Shake", "抖幅", "px", 4, 16, 8], use: text("Interactive impact check workflows.", "适合需要清晰空间反馈的「影响范围」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const eyedropperSampleLensCase = study({ id: "CRAFT-149", slug: "eyedropper-sample-lens", category: "control", title: text("Ink Sample", "色值取样"), hint: text("Interact to preview Ink Sample", "点击体验「色值取样」平滑过渡"), task: text("Minimal Swiss tactile study for Ink Sample.", "面向「色值取样」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 300, second: ["radius", "Radius", "半径", "px", 6, 16, 10], use: text("Interactive ink sample workflows.", "适合需要清晰空间反馈的「色值取样」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const inlineEvidencePopCase = study({ id: "CRAFT-150", slug: "inline-evidence-pop", category: "nav", title: text("Inline Evidence", "行内佐证"), hint: text("Interact to preview Inline Evidence", "点击体验「行内佐证」平滑过渡"), task: text("Minimal Swiss tactile study for Inline Evidence.", "面向「行内佐证」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 320, second: ["rise", "Rise", "浮起", "px", 4, 18, 10], use: text("Interactive inline evidence workflows.", "适合需要清晰空间反馈的「行内佐证」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const intakeQueueLineCase = study({ id: "CRAFT-151", slug: "intake-queue-line", category: "feedback", title: text("Intake Queue", "待处理队列"), hint: text("Interact to preview Intake Line", "点击体验「入队预览」平滑过渡"), task: text("Minimal Swiss tactile study for Intake Line.", "面向「入队预览」的瑞士极简触感物理重做版本。"), how: text("Drive state transitions with damped cubic-bezier(.22,1,.36,1) and clean reduced-motion fallback.", "采用阻尼曲线驱动状态无缝衔接，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive intake line workflows.", "适合需要清晰空间反馈的「入队预览」场景。"), avoid: text("High-density static print tables.", "不适合静态密集打印报表。") });
export const jacketTitleLinkCase = study({ id: "CRAFT-152", slug: "jacket-title-link", category: "media", title: text("Jacket Link", "封面联动"), hint: text("Interact to preview Jacket Link", "点击体验「封面联动」平滑过渡"), task: text("Minimal Swiss tactile study for Jacket Link.", "面向「封面联动」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["lift", "Lift", "轻抬", "px", 4, 18, 10], use: text("Interactive jacket link workflows.", "适合需要清晰反馈的「封面联动」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const leadStoryFocusCase = study({ id: "CRAFT-153", slug: "lead-story-focus", category: "media", title: text("Lead Story", "头条聚焦"), hint: text("Interact to preview Lead Story", "点击体验「头条聚焦」平滑过渡"), task: text("Minimal Swiss tactile study for Lead Story.", "面向「头条聚焦」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["scale", "Scale", "缩放", "%", 88, 99, 96], use: text("Interactive lead story workflows.", "适合需要清晰反馈的「头条聚焦」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const linePlayerBarCase = study({ id: "CRAFT-154", slug: "line-player-bar", category: "media", title: text("Line Player", "单行播控"), hint: text("Interact to preview Line Player", "点击体验「单行播控」平滑过渡"), task: text("Minimal Swiss tactile study for Line Player.", "面向「单行播控」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["speed", "Speed", "速度", "%", 60, 160, 100], use: text("Interactive line player workflows.", "适合需要清晰反馈的「单行播控」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const listFillHydrateCase = study({ id: "CRAFT-155", slug: "list-fill-hydrate", category: "feedback", title: text("Hydrated Rows", "目录补齐"), hint: text("Interact to preview List Hydrate", "点击体验「列表补齐」平滑过渡"), task: text("Minimal Swiss tactile study for List Hydrate.", "面向「列表补齐」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive list hydrate workflows.", "适合需要清晰反馈的「列表补齐」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const marginNoteDodgeCase = study({ id: "CRAFT-156", slug: "margin-note-dodge", category: "nav", title: text("Margin Notes", "页边批注流"), hint: text("Interact to preview Margin Dodge", "点击体验「批注避让」平滑过渡"), task: text("Minimal Swiss tactile study for Margin Dodge.", "面向「批注避让」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive margin dodge workflows.", "适合需要清晰反馈的「批注避让」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const marginLinkBeamCase = study({ id: "CRAFT-157", slug: "margin-link-beam", category: "nav", title: text("Margin Beam", "页边引线"), hint: text("Interact to preview Margin Beam", "点击体验「页边引线」平滑过渡"), task: text("Minimal Swiss tactile study for Margin Beam.", "面向「页边引线」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["thickness", "Width", "线宽", "px", 1, 5, 2], use: text("Interactive margin beam workflows.", "适合需要清晰反馈的「页边引线」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const marginMinimapPeekCase = study({ id: "CRAFT-158", slug: "margin-minimap-peek", category: "nav", title: text("Margin Map", "页边缩略"), hint: text("Interact to preview Margin Map", "点击体验「页边缩略」平滑过渡"), task: text("Minimal Swiss tactile study for Margin Map.", "面向「页边缩略」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 320, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive margin map workflows.", "适合需要清晰反馈的「页边缩略」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const marginShelfSlideCase = study({ id: "CRAFT-159", slug: "margin-shelf-slide", category: "nav", title: text("Margin Shelf", "页边书架"), hint: text("Interact to preview Margin Shelf", "点击体验「页边书架」平滑过渡"), task: text("Minimal Swiss tactile study for Margin Shelf.", "面向「页边书架」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive margin shelf workflows.", "适合需要清晰反馈的「页边书架」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const searchHitMarksCase = study({ id: "CRAFT-160", slug: "search-hit-marks", category: "feedback", title: text("Search Hits", "搜索词命中"), hint: text("Interact to preview Search Hits", "点击体验「搜索词命中」平滑过渡"), task: text("Minimal Swiss tactile study for Search Hits.", "面向「搜索词命中」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 300, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive search hits workflows.", "适合需要清晰反馈的「搜索词命中」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const storageSplitBarCase = study({ id: "CRAFT-161", slug: "storage-split-bar", category: "feedback", title: text("Storage Split", "存储占比"), hint: text("Interact to preview Storage Split", "点击体验「存储占比」平滑过渡"), task: text("Minimal Swiss tactile study for Storage Split.", "面向「存储占比」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive storage split workflows.", "适合需要清晰反馈的「存储占比」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const mergeNodesSnapCase = study({ id: "CRAFT-162", slug: "merge-nodes-snap", category: "media", title: text("Merge Nodes", "节点合并"), hint: text("Interact to preview Merge Nodes", "点击体验「节点合并」平滑过渡"), task: text("Minimal Swiss tactile study for Merge Nodes.", "面向「节点合并」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["gap", "Gap", "间距", "px", 6, 24, 14], use: text("Interactive merge nodes workflows.", "适合需要清晰反馈的「节点合并」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const modelScopeSwitchCase = study({ id: "CRAFT-163", slug: "model-scope-switch", category: "control", title: text("Model Scope", "模型档位"), hint: text("Interact to preview Model Scope", "点击体验「模型档位」平滑过渡"), task: text("Minimal Swiss tactile study for Model Scope.", "面向「模型档位」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 300, second: ["stretch", "Stretch", "拉伸", "%", 0, 24, 12], use: text("Interactive model scope workflows.", "适合需要清晰反馈的「模型档位」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const nextPickCarouselCase = study({ id: "CRAFT-164", slug: "next-pick-carousel", category: "media", title: text("Next Pick", "下一推荐"), hint: text("Interact to preview Next Pick", "点击体验「下一推荐」平滑过渡"), task: text("Minimal Swiss tactile study for Next Pick.", "面向「下一推荐」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive next pick workflows.", "适合需要清晰反馈的「下一推荐」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const graphNodeZoomCase = study({ id: "CRAFT-165", slug: "graph-node-zoom", category: "media", title: text("Node Zoom", "图谱缩放"), hint: text("Interact to preview Node Zoom", "点击体验「图谱缩放」平滑过渡"), task: text("Minimal Swiss tactile study for Node Zoom.", "面向「图谱缩放」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 400, second: ["zoom", "Zoom", "倍率", "×", 12, 24, 18], use: text("Interactive node zoom workflows.", "适合需要清晰反馈的「图谱缩放」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const noteComposePadCase = study({ id: "CRAFT-166", slug: "note-compose-pad", category: "feedback", title: text("Quick Capture", "随手记录"), hint: text("Interact to preview Quick Note", "点击体验「快速记事」平滑过渡"), task: text("Minimal Swiss tactile study for Quick Note.", "面向「快速记事」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["rise", "Rise", "浮起", "px", 4, 18, 10], use: text("Interactive quick note workflows.", "适合需要清晰反馈的「快速记事」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const noteImportTrayCase = study({ id: "CRAFT-167", slug: "note-import-tray", category: "feedback", title: text("Note Import", "Markdown 导入"), hint: text("Interact to preview Note Import", "点击体验「笔记导入」平滑过渡"), task: text("Minimal Swiss tactile study for Note Import.", "面向「笔记导入」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive note import workflows.", "适合需要清晰反馈的「笔记导入」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const footnoteJumpReturnCase = study({ id: "CRAFT-168", slug: "footnote-jump-return", category: "nav", title: text("Footnote Return", "脚注往返"), hint: text("Interact to preview Footnote Return", "点击体验「脚注往返」平滑过渡"), task: text("Minimal Swiss tactile study for Footnote Return.", "面向「脚注往返」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive footnote return workflows.", "适合需要清晰反馈的「脚注往返」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const orbitNeighborRingCase = study({ id: "CRAFT-169", slug: "orbit-neighbor-ring", category: "nav", title: text("Orbit Neighbors", "图谱邻域"), hint: text("Interact to preview Orbit Neighbors", "点击体验「图谱邻域」平滑过渡"), task: text("Minimal Swiss tactile study for Orbit Neighbors.", "面向「图谱邻域」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 400, second: ["spread", "Spread", "展开", "", 10, 28, 18], use: text("Interactive orbit neighbors workflows.", "适合需要清晰反馈的「图谱邻域」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const orphanNoteAdoptCase = study({ id: "CRAFT-170", slug: "orphan-note-adopt", category: "nav", title: text("Adopt Note", "孤岛归档"), hint: text("Interact to preview Adopt Note", "点击体验「孤岛归档」平滑过渡"), task: text("Minimal Swiss tactile study for Adopt Note.", "面向「孤岛归档」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive adopt note workflows.", "适合需要清晰反馈的「孤岛归档」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const outlineFillSyncCase = study({ id: "CRAFT-171", slug: "outline-fill-sync", category: "feedback", title: text("Outline Fill", "大纲填充"), hint: text("Interact to preview Outline Fill", "点击体验「大纲填充」平滑过渡"), task: text("Minimal Swiss tactile study for Outline Fill.", "面向「大纲填充」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive outline fill workflows.", "适合需要清晰反馈的「大纲填充」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const pageOverlaySheetCase = study({ id: "CRAFT-172", slug: "page-overlay-sheet", category: "nav", title: text("Page Overlay", "覆盖预览"), hint: text("Interact to preview Page Overlay", "点击体验「覆盖预览」平滑过渡"), task: text("Minimal Swiss tactile study for Page Overlay.", "面向「覆盖预览」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["blur", "Blur", "虚化", "px", 2, 14, 6], use: text("Interactive page overlay workflows.", "适合需要清晰反馈的「覆盖预览」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const pageSeekScrubberCase = study({ id: "CRAFT-173", slug: "page-seek-scrubber", category: "control", title: text("Page Seek", "跳页定位"), hint: text("Interact to preview Page Seek", "点击体验「跳页定位」平滑过渡"), task: text("Minimal Swiss tactile study for Page Seek.", "面向「跳页定位」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 320, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive page seek workflows.", "适合需要清晰反馈的「跳页定位」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const pageWindowShiftCase = study({ id: "CRAFT-174", slug: "page-window-shift", category: "nav", title: text("Page Window", "页码换窗"), hint: text("Interact to preview Page Window", "点击体验「页码换窗」平滑过渡"), task: text("Minimal Swiss tactile study for Page Window.", "面向「页码换窗」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 320, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive page window workflows.", "适合需要清晰反馈的「页码换窗」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const pairGlyphKernCase = study({ id: "CRAFT-175", slug: "pair-glyph-kern", category: "control", title: text("Pair Kerning", "字偶微调"), hint: text("Interact to preview Pair Kerning", "点击体验「字偶微调」平滑过渡"), task: text("Minimal Swiss tactile study for Pair Kerning.", "面向「字偶微调」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["spread", "Spread", "展开", "", 10, 28, 18], use: text("Interactive pair kerning workflows.", "适合需要清晰反馈的「字偶微调」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const pairedPaperCompareCase = study({ id: "CRAFT-176", slug: "paired-paper-compare", category: "media", title: text("Paired Papers", "双稿对比"), hint: text("Interact to preview Paired Papers", "点击体验「双稿对比」平滑过渡"), task: text("Minimal Swiss tactile study for Paired Papers.", "面向「双稿对比」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["spread", "Spread", "展开", "", 10, 28, 18], use: text("Interactive paired papers workflows.", "适合需要清晰反馈的「双稿对比」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const paperToneSwatchCase = study({ id: "CRAFT-177", slug: "paper-tone-swatch", category: "control", title: text("Paper Tones", "纸面色调"), hint: text("Interact to preview Paper Tones", "点击体验「纸面色调」平滑过渡"), task: text("Minimal Swiss tactile study for Paper Tones.", "面向「纸面色调」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["speed", "Speed", "速度", "%", 60, 160, 100], use: text("Interactive paper tones workflows.", "适合需要清晰反馈的「纸面色调」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const paragraphRewriteDiffCase = study({ id: "CRAFT-178", slug: "paragraph-rewrite-diff", category: "feedback", title: text("Rewrite Diff", "改写对比"), hint: text("Interact to preview Rewrite Diff", "点击体验「改写对比」平滑过渡"), task: text("Minimal Swiss tactile study for Rewrite Diff.", "面向「改写对比」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive rewrite diff workflows.", "适合需要清晰反馈的「改写对比」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const parallelClaimCardsCase = study({ id: "CRAFT-179", slug: "parallel-claim-cards", category: "nav", title: text("Parallel Claims", "并行观点"), hint: text("Interact to preview Parallel Claims", "点击体验「并行观点」平滑过渡"), task: text("Minimal Swiss tactile study for Parallel Claims.", "面向「并行观点」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["lift", "Lift", "轻抬", "px", 4, 18, 10], use: text("Interactive parallel claims workflows.", "适合需要清晰反馈的「并行观点」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const parallelDraftSwapCase = study({ id: "CRAFT-180", slug: "parallel-draft-swap", category: "nav", title: text("Draft Swap", "对调比较"), hint: text("Interact to preview Draft Swap", "点击体验「对调比较」平滑过渡"), task: text("Minimal Swiss tactile study for Draft Swap.", "面向「对调比较」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive draft swap workflows.", "适合需要清晰反馈的「对调比较」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const parsePagesStreamCase = study({ id: "CRAFT-181", slug: "parse-pages-stream", category: "feedback", title: text("Page Parser", "逐页解析"), hint: text("Interact to preview Parse Pages", "点击体验「分页解析」平滑过渡"), task: text("Minimal Swiss tactile study for Parse Pages.", "面向「分页解析」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive parse pages workflows.", "适合需要清晰反馈的「分页解析」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const pathDrillStepsCase = study({ id: "CRAFT-182", slug: "path-drill-steps", category: "nav", title: text("Path Drill", "层级下钻"), hint: text("Interact to preview Path Drill", "点击体验「层级下钻」平滑过渡"), task: text("Minimal Swiss tactile study for Path Drill.", "面向「层级下钻」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive path drill workflows.", "适合需要清晰反馈的「层级下钻」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const pathReverseFlowCase = study({ id: "CRAFT-183", slug: "path-reverse-flow", category: "nav", title: text("Path Reverse", "路径反向"), hint: text("Interact to preview Path Reverse", "点击体验「路径反向」平滑过渡"), task: text("Minimal Swiss tactile study for Path Reverse.", "面向「路径反向」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["thickness", "Width", "线宽", "px", 1, 5, 2], use: text("Interactive path reverse workflows.", "适合需要清晰反馈的「路径反向」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const pauseBatchQueueCase = study({ id: "CRAFT-184", slug: "pause-batch-queue", category: "feedback", title: text("Pause Batch", "批量暂停"), hint: text("Interact to preview Pause Batch", "点击体验「批量暂停」平滑过渡"), task: text("Minimal Swiss tactile study for Pause Batch.", "面向「批量暂停」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["speed", "Speed", "速度", "%", 60, 160, 100], use: text("Interactive pause batch workflows.", "适合需要清晰反馈的「批量暂停」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const popupOriginSpringCase = study({ id: "CRAFT-185", slug: "popup-origin-spring", category: "nav", title: text("Popup Origin", "弹层来源"), hint: text("Interact to preview Popup Origin", "点击体验「弹层来源」平滑过渡"), task: text("Minimal Swiss tactile study for Popup Origin.", "面向「弹层来源」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 320, second: ["scale", "Scale", "缩放", "%", 82, 98, 90], use: text("Interactive popup origin workflows.", "适合需要清晰反馈的「弹层来源」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const portCableMatchCase = study({ id: "CRAFT-186", slug: "port-cable-match", category: "control", title: text("Port Match", "多端口配线"), hint: text("Interact to preview Port Match", "点击体验「多端口配线」平滑过渡"), task: text("Minimal Swiss tactile study for Port Match.", "面向「多端口配线」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["thickness", "Width", "线宽", "px", 1, 5, 2], use: text("Interactive port match workflows.", "适合需要清晰反馈的「多端口配线」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const posterFormatRatioCase = study({ id: "CRAFT-187", slug: "poster-format-ratio", category: "media", title: text("Poster Format", "模板换版"), hint: text("Interact to preview Poster Format", "点击体验「模板换版」平滑过渡"), task: text("Minimal Swiss tactile study for Poster Format.", "面向「模板换版」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["speed", "Speed", "速度", "%", 60, 160, 100], use: text("Interactive poster format workflows.", "适合需要清晰反馈的「模板换版」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const posterStatusStampCase = study({ id: "CRAFT-188", slug: "poster-status-stamp", category: "feedback", title: text("Poster · 04", "展览海报 · 04"), hint: text("Interact to preview Status Stamp", "点击体验「海报盖章」平滑过渡"), task: text("Minimal Swiss tactile study for Status Stamp.", "面向「海报盖章」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["overshoot", "Spring", "弹性", "%", 0, 30, 16], use: text("Interactive status stamp workflows.", "适合需要清晰反馈的「海报盖章」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const previewExpandTileCase = study({ id: "CRAFT-189", slug: "preview-expand-tile", category: "media", title: text("Preview Expand", "缩略图展开"), hint: text("Interact to preview Preview Expand", "点击体验「缩略图展开」平滑过渡"), task: text("Minimal Swiss tactile study for Preview Expand.", "面向「缩略图展开」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["scale", "Scale", "缩放", "%", 82, 98, 90], use: text("Interactive preview expand workflows.", "适合需要清晰反馈的「缩略图展开」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const projectActionStripCase = study({ id: "CRAFT-190", slug: "project-action-strip", category: "nav", title: text("Swiss Motion", "项目 · 瑞士动效"), hint: text("Interact to preview Project Actions", "点击体验「项目快捷操作」平滑过渡"), task: text("Minimal Swiss tactile study for Project Actions.", "面向「项目快捷操作」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive project actions workflows.", "适合需要清晰反馈的「项目快捷操作」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const promptJoinMergeCase = study({ id: "CRAFT-191", slug: "prompt-join-merge", category: "control", title: text("Prompt Join", "提示词拼装"), hint: text("Interact to preview Prompt Join", "点击体验「提示词拼装」平滑过渡"), task: text("Minimal Swiss tactile study for Prompt Join.", "面向「提示词拼装」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["gap", "Gap", "间距", "px", 6, 24, 14], use: text("Interactive prompt join workflows.", "适合需要清晰反馈的「提示词拼装」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const proofFocusDimCase = study({ id: "CRAFT-192", slug: "proof-focus-dim", category: "feedback", title: text("Proof Focus", "校对聚光"), hint: text("Interact to preview Proof Focus", "点击体验「校对聚光」平滑过渡"), task: text("Minimal Swiss tactile study for Proof Focus.", "面向「校对聚光」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 320, second: ["blur", "Blur", "虚化", "px", 2, 12, 4], use: text("Interactive proof focus workflows.", "适合需要清晰反馈的「校对聚光」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const queryRangeBrushCase = study({ id: "CRAFT-193", slug: "query-range-brush", category: "control", title: text("Query Range", "区间刷选"), hint: text("Interact to preview Query Range", "点击体验「区间刷选」平滑过渡"), task: text("Minimal Swiss tactile study for Query Range.", "面向「区间刷选」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 320, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive query range workflows.", "适合需要清晰反馈的「区间刷选」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const quietPageVeilCase = study({ id: "CRAFT-194", slug: "quiet-page-veil", category: "nav", title: text("Quiet Mode", "纯净阅读模式"), hint: text("Interact to preview Quiet Page", "点击体验「静谧阅读」平滑过渡"), task: text("Minimal Swiss tactile study for Quiet Page.", "面向「静谧阅读」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["blur", "Blur", "虚化", "px", 2, 12, 4], use: text("Interactive quiet page workflows.", "适合需要清晰反馈的「静谧阅读」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const quizAnswerRevealCase = study({ id: "CRAFT-195", slug: "quiz-answer-reveal", category: "feedback", title: text("Quiz Reveal", "测验揭晓"), hint: text("Interact to preview Quiz Reveal", "点击体验「测验揭晓」平滑过渡"), task: text("Minimal Swiss tactile study for Quiz Reveal.", "面向「测验揭晓」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["rise", "Rise", "浮起", "px", 4, 18, 10], use: text("Interactive quiz reveal workflows.", "适合需要清晰反馈的「测验揭晓」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const quoteBookPullCase = study({ id: "CRAFT-196", slug: "quote-book-pull", category: "media", title: text("Quote Pull", "引文摘录"), hint: text("Interact to preview Quote Pull", "点击体验「引文摘录」平滑过渡"), task: text("Minimal Swiss tactile study for Quote Pull.", "面向「引文摘录」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive quote pull workflows.", "适合需要清晰反馈的「引文摘录」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const quoteQuestionFlipCase = study({ id: "CRAFT-197", slug: "quote-question-flip", category: "media", title: text("Quote Flip", "引文反问"), hint: text("Interact to preview Quote Flip", "点击体验「引文反问」平滑过渡"), task: text("Minimal Swiss tactile study for Quote Flip.", "面向「引文反问」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 420, second: ["depth", "Depth", "景深", "", 10, 28, 18], use: text("Interactive quote flip workflows.", "适合需要清晰反馈的「引文反问」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const readingDepthTrackCase = study({ id: "CRAFT-198", slug: "reading-depth-track", category: "feedback", title: text("Depth Track", "阅读深度"), hint: text("Interact to preview Depth Track", "点击体验「阅读深度」平滑过渡"), task: text("Minimal Swiss tactile study for Depth Track.", "面向「阅读深度」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["thickness", "Width", "线宽", "px", 1, 5, 2], use: text("Interactive depth track workflows.", "适合需要清晰反馈的「阅读深度」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const readingDeskSpreadCase = study({ id: "CRAFT-199", slug: "reading-desk-spread", category: "media", title: text("Desk Spread", "案头双页"), hint: text("Interact to preview Desk Spread", "点击体验「案头双页」平滑过渡"), task: text("Minimal Swiss tactile study for Desk Spread.", "面向「案头双页」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 400, second: ["spread", "Spread", "展开", "", 10, 28, 18], use: text("Interactive desk spread workflows.", "适合需要清晰反馈的「案头双页」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const readingVeilBarCase = study({ id: "CRAFT-200", slug: "reading-veil-bar", category: "nav", title: text("Reading View", "沉浸阅读"), hint: text("Interact to preview Reading Veil", "点击体验「沉浸工具栏」平滑过渡"), task: text("Minimal Swiss tactile study for Reading Veil.", "面向「沉浸工具栏」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["rise", "Rise", "浮起", "px", 4, 18, 10], use: text("Interactive reading veil workflows.", "适合需要清晰反馈的「沉浸工具栏」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const flashcardRecallFlipCase = study({ id: "CRAFT-201", slug: "flashcard-recall-flip", category: "media", title: text("Recall Card", "复习揭晓"), hint: text("Interact to preview Recall Card", "点击体验「复习揭晓」平滑过渡"), task: text("Minimal Swiss tactile study for Recall Card.", "面向「复习揭晓」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 420, second: ["depth", "Depth", "景深", "", 10, 28, 18], use: text("Interactive recall card workflows.", "适合需要清晰反馈的「复习揭晓」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const clozeRecallGapsCase = study({ id: "CRAFT-202", slug: "cloze-recall-gaps", category: "feedback", title: text("Recall Gaps", "完形填空"), hint: text("Interact to preview Recall Gaps", "点击体验「完形填空」平滑过渡"), task: text("Minimal Swiss tactile study for Recall Gaps.", "面向「完形填空」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 320, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive recall gaps workflows.", "适合需要清晰反馈的「完形填空」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const referenceCopyChipCase = study({ id: "CRAFT-203", slug: "reference-copy-chip", category: "feedback", title: text("Citation", "BibTeX 引用"), hint: text("Interact to preview Ref Copy", "点击体验「引用复制」平滑过渡"), task: text("Minimal Swiss tactile study for Ref Copy.", "面向「引用复制」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 320, second: ["rise", "Rise", "浮起", "px", 4, 18, 10], use: text("Interactive ref copy workflows.", "适合需要清晰反馈的「引用复制」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const refreshProofStampCase = study({ id: "CRAFT-204", slug: "refresh-proof-stamp", category: "feedback", title: text("Proof Check", "签名校验"), hint: text("Interact to preview Refresh Proof", "点击体验「刷新验签」平滑过渡"), task: text("Minimal Swiss tactile study for Refresh Proof.", "面向「刷新验签」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["speed", "Speed", "速度", "%", 60, 160, 100], use: text("Interactive refresh proof workflows.", "适合需要清晰反馈的「刷新验签」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const replyInlineAttachCase = study({ id: "CRAFT-205", slug: "reply-inline-attach", category: "feedback", title: text("Comment · Anna", "评论 · @林知夏"), hint: text("Interact to preview Inline Reply", "点击体验「贴着评论回复」平滑过渡"), task: text("Minimal Swiss tactile study for Inline Reply.", "面向「贴着评论回复」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["rise", "Rise", "浮起", "px", 4, 18, 10], use: text("Interactive inline reply workflows.", "适合需要清晰反馈的「贴着评论回复」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const reportRefreshPulseCase = study({ id: "CRAFT-206", slug: "report-refresh-pulse", category: "feedback", title: text("Report Refresh", "报告刷新"), hint: text("Interact to preview Report Refresh", "点击体验「报告刷新」平滑过渡"), task: text("Minimal Swiss tactile study for Report Refresh.", "面向「报告刷新」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive report refresh workflows.", "适合需要清晰反馈的「报告刷新」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const reportRowRevealCase = study({ id: "CRAFT-207", slug: "report-row-reveal", category: "nav", title: text("Report Summary", "季度汇总"), hint: text("Interact to preview Report Rows", "点击体验「明细展开」平滑过渡"), task: text("Minimal Swiss tactile study for Report Rows.", "面向「明细展开」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive report rows workflows.", "适合需要清晰反馈的「明细展开」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const diffResolveMergeCase = study({ id: "CRAFT-208", slug: "diff-resolve-merge", category: "feedback", title: text("Resolve Diff", "冲突合并"), hint: text("Interact to preview Resolve Diff", "点击体验「冲突合并」平滑过渡"), task: text("Minimal Swiss tactile study for Resolve Diff.", "面向「冲突合并」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["rise", "Rise", "浮起", "px", 4, 18, 10], use: text("Interactive resolve diff workflows.", "适合需要清晰反馈的「冲突合并」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const caretDraftRestoreCase = study({ id: "CRAFT-209", slug: "caret-draft-restore", category: "feedback", title: text("Draft Recovery", "未发布草稿"), hint: text("Interact to preview Restore Caret", "点击体验「草稿恢复」平滑过渡"), task: text("Minimal Swiss tactile study for Restore Caret.", "面向「草稿恢复」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["rise", "Rise", "浮起", "px", 4, 18, 10], use: text("Interactive restore caret workflows.", "适合需要清晰反馈的「草稿恢复」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const restoreLockSealCase = study({ id: "CRAFT-210", slug: "restore-lock-seal", category: "feedback", title: text("Locked Snapshot", "锁定快照"), hint: text("Interact to preview Restore Lock", "点击体验「解锁还原」平滑过渡"), task: text("Minimal Swiss tactile study for Restore Lock.", "面向「解锁还原」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["speed", "Speed", "速度", "%", 60, 160, 100], use: text("Interactive restore lock workflows.", "适合需要清晰反馈的「解锁还原」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const resultReturnBackCase = study({ id: "CRAFT-211", slug: "result-return-back", category: "nav", title: text("Result Return", "返回定位"), hint: text("Interact to preview Result Return", "点击体验「返回定位」平滑过渡"), task: text("Minimal Swiss tactile study for Result Return.", "面向「返回定位」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive result return workflows.", "适合需要清晰反馈的「返回定位」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const returnMarkAnchorCase = study({ id: "CRAFT-212", slug: "return-mark-anchor", category: "nav", title: text("Essay View", "长文阅读"), hint: text("Interact to preview Return Mark", "点击体验「返回标记」平滑过渡"), task: text("Minimal Swiss tactile study for Return Mark.", "面向「返回标记」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 320, second: ["rise", "Rise", "浮起", "px", 4, 18, 10], use: text("Interactive return mark workflows.", "适合需要清晰反馈的「返回标记」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const reviewReturnCardCase = study({ id: "CRAFT-213", slug: "review-return-card", category: "feedback", title: text("Review Mode", "校对视图"), hint: text("Interact to preview Review Return", "点击体验「审阅归位」平滑过渡"), task: text("Minimal Swiss tactile study for Review Return.", "面向「审阅归位」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive review return workflows.", "适合需要清晰反馈的「审阅归位」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const revisionTrackBarCase = study({ id: "CRAFT-214", slug: "revision-track-bar", category: "nav", title: text("Revision Track", "版本轨迹"), hint: text("Interact to preview Revision Track", "点击体验「版本轨迹」平滑过渡"), task: text("Minimal Swiss tactile study for Revision Track.", "面向「版本轨迹」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 320, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive revision track workflows.", "适合需要清晰反馈的「版本轨迹」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const sentencePairAlignCase = study({ id: "CRAFT-215", slug: "sentence-pair-align", category: "nav", title: text("Sentence Pair", "双语对齐"), hint: text("Interact to preview Sentence Pair", "点击体验「双语对齐」平滑过渡"), task: text("Minimal Swiss tactile study for Sentence Pair.", "面向「双语对齐」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 320, second: ["lift", "Lift", "轻抬", "px", 4, 18, 10], use: text("Interactive sentence pair workflows.", "适合需要清晰反馈的「双语对齐」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const serialReadChapterCase = study({ id: "CRAFT-216", slug: "serial-read-chapter", category: "nav", title: text("Serial Read", "连载章节"), hint: text("Interact to preview Serial Read", "点击体验「连载章节」平滑过渡"), task: text("Minimal Swiss tactile study for Serial Read.", "面向「连载章节」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive serial read workflows.", "适合需要清晰反馈的「连载章节」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const shelfFlowRowCase = study({ id: "CRAFT-217", slug: "shelf-flow-row", category: "media", title: text("Shelf Flow", "书脊流动"), hint: text("Interact to preview Shelf Flow", "点击体验「书脊流动」平滑过渡"), task: text("Minimal Swiss tactile study for Shelf Flow.", "面向「书脊流动」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["spread", "Spread", "展开", "", 10, 28, 18], use: text("Interactive shelf flow workflows.", "适合需要清晰反馈的「书脊流动」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const snapshotRollFilmCase = study({ id: "CRAFT-218", slug: "snapshot-roll-film", category: "media", title: text("Snapshot Roll", "快照胶片"), hint: text("Interact to preview Snapshot Roll", "点击体验「快照胶片」平滑过渡"), task: text("Minimal Swiss tactile study for Snapshot Roll.", "面向「快照胶片」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["gap", "Gap", "间距", "px", 6, 24, 14], use: text("Interactive snapshot roll workflows.", "适合需要清晰反馈的「快照胶片」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const sortExitGlideCase = study({ id: "CRAFT-219", slug: "sort-exit-glide", category: "feedback", title: text("Completed Exit", "待办归位"), hint: text("Interact to preview Sort on Exit", "点击体验「完结重排」平滑过渡"), task: text("Minimal Swiss tactile study for Sort on Exit.", "面向「完结重排」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive sort on exit workflows.", "适合需要清晰反馈的「完结重排」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const sourceStitchJoinCase = study({ id: "CRAFT-220", slug: "source-stitch-join", category: "media", title: text("Source Stitch", "摘录拼合"), hint: text("Interact to preview Source Stitch", "点击体验「摘录拼合」平滑过渡"), task: text("Minimal Swiss tactile study for Source Stitch.", "面向「摘录拼合」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["gap", "Gap", "间距", "px", 6, 24, 14], use: text("Interactive source stitch workflows.", "适合需要清晰反馈的「摘录拼合」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const splitSpineHingeCase = study({ id: "CRAFT-221", slug: "split-spine-hinge", category: "media", title: text("Split Spine", "中缝开合"), hint: text("Interact to preview Split Spine", "点击体验「中缝开合」平滑过渡"), task: text("Minimal Swiss tactile study for Split Spine.", "面向「中缝开合」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 420, second: ["angle", "Angle", "角度", "°", 6, 24, 14], use: text("Interactive split spine workflows.", "适合需要清晰反馈的「中缝开合」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const suggestJoinPillCase = study({ id: "CRAFT-222", slug: "suggest-join-pill", category: "control", title: text("Suggested · #calm", "推荐标签 · #极简"), hint: text("Interact to preview Suggest Join", "点击体验「建议并入」平滑过渡"), task: text("Minimal Swiss tactile study for Suggest Join.", "面向「建议并入」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 320, second: ["rise", "Rise", "浮起", "px", 4, 18, 10], use: text("Interactive suggest join workflows.", "适合需要清晰反馈的「建议并入」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const summaryCancelStopCase = study({ id: "CRAFT-223", slug: "summary-cancel-stop", category: "feedback", title: text("Summary Stop", "摘要中止"), hint: text("Interact to preview Summary Stop", "点击体验「摘要中止」平滑过渡"), task: text("Minimal Swiss tactile study for Summary Stop.", "面向「摘要中止」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["speed", "Speed", "速度", "%", 60, 160, 100], use: text("Interactive summary stop workflows.", "适合需要清晰反馈的「摘要中止」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const tabContourGlideCase = study({ id: "CRAFT-224", slug: "tab-contour-glide", category: "nav", title: text("Tab Contour", "轮廓标签栏"), hint: text("Interact to preview Tab Contour", "点击体验「轮廓标签栏」平滑过渡"), task: text("Minimal Swiss tactile study for Tab Contour.", "面向「轮廓标签栏」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 300, second: ["stretch", "Stretch", "拉伸", "%", 0, 24, 12], use: text("Interactive tab contour workflows.", "适合需要清晰反馈的「轮廓标签栏」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const tagRemainderPillCase = study({ id: "CRAFT-225", slug: "tag-remainder-pill", category: "nav", title: text("Fluid Tags", "自适应标签"), hint: text("Interact to preview Tag Remainder", "点击体验「动态折标」平滑过渡"), task: text("Minimal Swiss tactile study for Tag Remainder.", "面向「动态折标」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive tag remainder workflows.", "适合需要清晰反馈的「动态折标」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const taskDockMinimizeCase = study({ id: "CRAFT-226", slug: "task-dock-minimize", category: "feedback", title: text("Export Bundle", "导出 239 个组件"), hint: text("Interact to preview Task Dock", "点击体验「后台任务收起」平滑过渡"), task: text("Minimal Swiss tactile study for Task Dock.", "面向「后台任务收起」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["scale", "Scale", "缩放", "%", 76, 96, 84], use: text("Interactive task dock workflows.", "适合需要清晰反馈的「后台任务收起」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const thenNowToggleCase = study({ id: "CRAFT-227", slug: "then-now-toggle", category: "media", title: text("Then & Now", "今昔对比"), hint: text("Interact to preview Then & Now", "点击体验「今昔对比」平滑过渡"), task: text("Minimal Swiss tactile study for Then & Now.", "面向「今昔对比」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive then & now workflows.", "适合需要清晰反馈的「今昔对比」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const thoughtCardRiseCase = study({ id: "CRAFT-228", slug: "thought-card-rise", category: "feedback", title: text("Thought Card", "灵感浮卡"), hint: text("Interact to preview Thought Card", "点击体验「灵感浮卡」平滑过渡"), task: text("Minimal Swiss tactile study for Thought Card.", "面向「灵感浮卡」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["rise", "Rise", "浮起", "px", 4, 18, 10], use: text("Interactive thought card workflows.", "适合需要清晰反馈的「灵感浮卡」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const threadSwitchSlideCase = study({ id: "CRAFT-229", slug: "thread-switch-slide", category: "nav", title: text("Thread Switch", "会话切换"), hint: text("Interact to preview Thread Switch", "点击体验「会话切换」平滑过渡"), task: text("Minimal Swiss tactile study for Thread Switch.", "面向「会话切换」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive thread switch workflows.", "适合需要清晰反馈的「会话切换」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const tocAnchorRailCase = study({ id: "CRAFT-230", slug: "toc-anchor-rail", category: "nav", title: text("TOC Anchor", "目录落点"), hint: text("Interact to preview TOC Anchor", "点击体验「目录落点」平滑过渡"), task: text("Minimal Swiss tactile study for TOC Anchor.", "面向「目录落点」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 300, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive toc anchor workflows.", "适合需要清晰反馈的「目录落点」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const tocDedupeCollapseCase = study({ id: "CRAFT-231", slug: "toc-dedupe-collapse", category: "feedback", title: text("Unique Headings", "章节去重"), hint: text("Interact to preview TOC Dedupe", "点击体验「目录去重」平滑过渡"), task: text("Minimal Swiss tactile study for TOC Dedupe.", "面向「目录去重」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive toc dedupe workflows.", "适合需要清晰反馈的「目录去重」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const topicLandingCardCase = study({ id: "CRAFT-232", slug: "topic-landing-card", category: "media", title: text("Topic Landing", "专题落位"), hint: text("Interact to preview Topic Landing", "点击体验「专题落位」平滑过渡"), task: text("Minimal Swiss tactile study for Topic Landing.", "面向「专题落位」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive topic landing workflows.", "适合需要清晰反馈的「专题落位」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const tracePathDrawCase = study({ id: "CRAFT-233", slug: "trace-path-draw", category: "media", title: text("Trace Path", "路径勾勒"), hint: text("Interact to preview Trace Path", "点击体验「路径勾勒」平滑过渡"), task: text("Minimal Swiss tactile study for Trace Path.", "面向「路径勾勒」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 400, second: ["thickness", "Width", "线宽", "px", 1, 5, 2], use: text("Interactive trace path workflows.", "适合需要清晰反馈的「路径勾勒」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const typeHistoryUndoCase = study({ id: "CRAFT-234", slug: "type-history-undo", category: "control", title: text("Type History", "排版历史"), hint: text("Interact to preview Type History", "点击体验「排版历史」平滑过渡"), task: text("Minimal Swiss tactile study for Type History.", "面向「排版历史」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 320, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive type history workflows.", "适合需要清晰反馈的「排版历史」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const typeResetSpringCase = study({ id: "CRAFT-235", slug: "type-reset-spring", category: "control", title: text("Type Reset", "一键复位"), hint: text("Interact to preview Type Reset", "点击体验「一键复位」平滑过渡"), task: text("Minimal Swiss tactile study for Type Reset.", "面向「一键复位」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["overshoot", "Spring", "弹性", "%", 0, 30, 16], use: text("Interactive type reset workflows.", "适合需要清晰反馈的「一键复位」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const versionRestoreScrubCase = study({ id: "CRAFT-236", slug: "version-restore-scrub", category: "feedback", title: text("Snapshot · #08", "历史快照 · #08"), hint: text("Interact to preview Version Restore", "点击体验「版本回滚」平滑过渡"), task: text("Minimal Swiss tactile study for Version Restore.", "面向「版本回滚」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 340, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive version restore workflows.", "适合需要清晰反馈的「版本回滚」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const weekRecapCardCase = study({ id: "CRAFT-237", slug: "week-recap-card", category: "media", title: text("Weekly Recap", "本周回顾"), hint: text("Interact to preview Week Recap", "点击体验「周度回顾」平滑过渡"), task: text("Minimal Swiss tactile study for Week Recap.", "面向「周度回顾」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["stagger", "Stagger", "错峰", "ms", 0, 60, 28], use: text("Interactive week recap workflows.", "适合需要清晰反馈的「周度回顾」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const wordWrapBreatheCase = study({ id: "CRAFT-238", slug: "word-wrap-breathe", category: "control", title: text("Word Wrap", "换行呼吸"), hint: text("Interact to preview Word Wrap", "点击体验「换行呼吸」平滑过渡"), task: text("Minimal Swiss tactile study for Word Wrap.", "面向「换行呼吸」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 360, second: ["width", "Width", "宽度", "cqw", 46, 72, 58], use: text("Interactive word wrap workflows.", "适合需要清晰反馈的「换行呼吸」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const yearBridgeSpanCase = study({ id: "CRAFT-239", slug: "year-bridge-span", category: "nav", title: text("Year Bridge", "跨年桥接"), hint: text("Interact to preview Year Bridge", "点击体验「跨年桥接」平滑过渡"), task: text("Minimal Swiss tactile study for Year Bridge.", "面向「跨年桥接」的瑞士极简触感物理重做版本。"), how: text("Use calm damped cubic-bezier(.22,1,.36,1) motion with reduced-motion fallback.", "采用阻尼曲线驱动平滑过渡，并完整支持减少动态效果偏好。"), scenes: ldScenes, duration: 380, second: ["travel", "Travel", "位移", "px", 8, 28, 16], use: text("Interactive year bridge workflows.", "适合需要清晰反馈的「跨年桥接」场景。"), avoid: text("Static print layouts.", "不适合静态打印表格。") });
export const spiralNotebookFlipCase = study({
  id: "CRAFT-240",
  slug: "spiral-notebook-flip",
  category: "media",
  title: text("Spiral Notebook Flip", "活页线圈本"),
  hint: text("Turn ring-bound pages in 3D", "沿装订环执行 3D 翻页"),
  task: text("Cycle through pages anchored on wire-o spiral rings.", "点击翻阅装订在线圈上的纸页，观察背面纸厚与阴影变化。"),
  how: text("Anchor rotateY page turn along the spiral binding spine with subtle shading and stacked paper thickness.", "以左侧线圈为旋转支点执行 3D 翻页，配合叠层纸厚与投影过渡。"),
  scenes: [["studio","Studio","浅色"],["night","Night","暗色"]],
  duration: 560,
  second: ["depth","Perspective depth","翻页景深","",10,32,18],
  use: text("Multi-page stories and guides.", "分步阅读与手册翻页。"),
  avoid: text("Long continuous documents.", "长篇连续滚动文档。"),
});
export const waxSealPressCase = study({
  id: "CRAFT-241",
  slug: "wax-seal-press",
  category: "feedback",
  title: text("Wax Seal Press", "火漆印章"),
  hint: text("Press brass handle to seal", "压下黄铜印章封缄"),
  task: text("Replace flat approval badges with a ceremonial wax seal press.", "点击压下黄铜印章，火漆向外绽开并显露压印徽记。"),
  how: text("Drop the brass stamp onto the seal guide, bloom the wax radially with spring overshoot, then lift the handle away.", "黄铜印章落下触发火漆径向扩散与弹性定格，随后抬起印柄。"),
  scenes: [["crimson","Crimson","朱红"],["obsidian","Obsidian","墨黑"]],
  duration: 520,
  second: ["scale","Seal scale","印章放大","%",96,128,112],
  use: text("Signing and milestone confirmations.", "签约确认与里程碑封缄。"),
  avoid: text("Frequent bulk toggles.", "高频批量开关。"),
});
export const polaroidDevelopCase = study({
  id: "CRAFT-242",
  slug: "polaroid-develop",
  category: "media",
  title: text("Polaroid Develop", "拍立得显影"),
  hint: text("Eject and watch photo develop", "出片后缓慢化学显影"),
  task: text("Eject an instant print from a slot and gradually reveal the image.", "按下快门从出片口滑出相纸，并从模糊暗片逐渐显影清晰。"),
  how: text("Slide the print out with mechanical ease, then animate opacity, blur, contrast, and saturation to simulate film developing.", "相纸先按机械阻尼滑出，再过渡透明度与模糊模拟显影。"),
  scenes: [["alpine","Alpine","晨雾"],["dusk","Dusk","暮色"]],
  duration: 620,
  second: ["speed","Develop speed","显影速度","%",50,180,100],
  use: text("Revealing generated images or captured memories.", "图像生成出片与纪念快照。"),
  avoid: text("Critical real-time thumbnails.", "需要瞬时可见的缩略图。"),
});
export const stickyNoteCurlCase = study({
  id: "CRAFT-243",
  slug: "sticky-note-curl",
  category: "control",
  title: text("Sticky Note Curl", "折角便签"),
  hint: text("Peel the corner to next note", "掀起右下卷角切换便签"),
  task: text("Peel off the top sticky note to reveal the memo waiting underneath.", "点击右下折角掀飞当前便签，露出下方待办便签。"),
  how: text("Expand the curled corner on hover, then swing the note off along the top-left pin origin.", "悬停放大右下折角提示，点击以左上为轴掀飞退场。"),
  scenes: [["butter","Butter","淡黄"],["mint","Mint","薄荷"]],
  duration: 460,
  second: ["angle","Peel angle","掀角幅度","°",12,42,26],
  use: text("Lightweight memo and reminder stacks.", "轻便备忘与提醒卡片栈。"),
  avoid: text("Dense data tables.", "高密度数据表格。"),
});
export const folderTabDrawerCase = study({
  id: "CRAFT-244",
  slug: "folder-tab-drawer",
  category: "nav",
  title: text("Folder Tab Drawer", "档案抽屉"),
  hint: text("Pull drawer and lift dossier", "拉开抽屉抽起档案夹"),
  task: text("Open a filing cabinet drawer and raise the chosen folder tab.", "点击拉手展开抽屉，点选任意牛皮纸档案夹上提。"),
  how: text("Slide the cabinet front and stacked folders smoothly in perspective; elevate the selected folder tab.", "抽屉前板与文件夹叠层同步前移，选中的档案夹上提。"),
  scenes: [["manila","Manila","牛皮纸"],["graphite","Graphite","石墨"]],
  duration: 460,
  second: ["pull","Pull distance","拉开行程","",8,26,16],
  use: text("Compact document category pickers.", "少量文档分类的抽屉导航。"),
  avoid: text("Deep nested trees.", "多层嵌套树形目录。"),
});
export const clipBinderClampCase = study({
  id: "CRAFT-245",
  slug: "clip-binder-clamp",
  category: "control",
  title: text("Binder Clip Clamp", "长尾夹"),
  hint: text("Pinch wire arms to release", "捏开金属臂松开夹口"),
  task: text("Pinch open the wire arms of a binder clip to add or secure sheets.", "点击捏开金属臂使夹口张开，松开后回弹夹紧。"),
  how: text("Rotate the two wire handles symmetrically with spring recoil as the jaw opens and clamps the stack.", "双侧金属臂对称旋转并带动夹口弹性开合。"),
  scenes: [["steel","Steel","哑黑"],["vermilion","Vermilion","朱红"]],
  duration: 380,
  second: ["angle","Arm angle","张开角度","°",18,46,32],
  use: text("Attachment pinning and lock controls.", "附件固定与锁定状态反馈。"),
  avoid: text("Standard form checkboxes.", "常规表单多选。"),
});
export const rubberStampInkCase = study({
  id: "CRAFT-246",
  slug: "rubber-stamp-ink",
  category: "control",
  title: text("Rubber Date Stamp", "日期滚轮章"),
  hint: text("Dial month/day then stamp", "拨动日期滚轮后盖章"),
  task: text("Spin date wheels and press a crisp vermilion stamp mark onto paper.", "点击切换月份与日期滚轮，按下按钮压印朱红日期章。"),
  how: text("Cycle tabular wheel buttons with spring detent, then compress the paper briefly and spring-reveal the ink mark.", "滚轮按键按弹性回馈切换，盖章时纸面微沉并弹出印记。"),
  scenes: [["date","Date","日期"],["status","Status","状态"]],
  duration: 420,
  second: ["lift","Press travel","下压行程","",8,22,14],
  use: text("Approval dates and audit logging.", "审批日期与归档日志盖章。"),
  avoid: text("Rapid keyboard date entry.", "高速纯键盘日期录入。"),
});
export const origamiCardUnfoldCase = study({
  id: "CRAFT-247",
  slug: "origami-card-unfold",
  category: "nav",
  title: text("Origami Card Unfold", "折纸卡片"),
  hint: text("Step through two crease folds", "按两道折痕逐步展开"),
  task: text("Unfold a card right first, then drop the lower panel open.", "先向右展开第一折，再向下展开第二折显示完整信息。"),
  how: text("Apply staged rotateY and rotateX transforms along opposing hinge origins with brightness shading.", "分别绕左边缘与上边缘分两段执行 3D 折痕展开。"),
  scenes: [["invite","Invite","浅色"],["dark","Dark","暗色"]],
  duration: 520,
  second: ["fold","Fold angle","折角深度","°",45,88,76],
  use: text("Progressive disclosure cards.", "渐进式披露的折叠详情卡。"),
  avoid: text("Inline text accordions.", "纯文字长列表折叠。"),
});
export const paperShredderConfirmCase = study({
  id: "CRAFT-248",
  slug: "paper-shredder-confirm",
  category: "feedback",
  title: text("Paper Shredder", "碎纸机确认"),
  hint: text("Shred draft with safe restore", "销毁草稿并支持恢复"),
  task: text("Visualize irreversible deletion as paper passing through a shredder slot.", "点击将文档送入碎纸口并落下纸条，随时可一键恢复。"),
  how: text("Scale and slide the sheet into the slot while staggered paper strips glide down below.", "文档向碎纸口收束退场，下方纸条错峰滑落。"),
  scenes: [["draft","Draft","草稿"],["secret","Token","密钥"]],
  duration: 640,
  second: ["speed","Shred speed","碎纸速度","%",60,160,100],
  use: text("Memorable destructive confirmations with undo.", "带撤销保护的销毁确认。"),
  avoid: text("Deleting dozens of items rapidly.", "批量连续快速删除。"),
});
export const bookmarkRibbonPullCase = study({
  id: "CRAFT-249",
  slug: "bookmark-ribbon-pull",
  category: "feedback",
  title: text("Ribbon Bookmark", "丝带书签"),
  hint: text("Pull silk ribbon down to save", "向下拉动丝带书签"),
  task: text("Pull a hanging silk ribbon bookmark to mark reading progress.", "点击拉下垂在书页底部的丝带书签以记录阅读位置。"),
  how: text("Stretch and translate the clipped ribbon downward with spring overshoot from its top attachment edge.", "以书页底缘为支点拉伸下落并带轻微弹性回弹。"),
  scenes: [["vermilion","Vermilion","朱红"],["ink","Ink","墨黑"]],
  duration: 440,
  second: ["pull","Ribbon drop","拉下长度","",12,34,22],
  use: text("Reading progress and favorite toggles.", "阅读书签与收藏状态。"),
  avoid: text("Complex multi-tag bookmarking.", "多标签分类收藏。"),
});
export const vernierCaliperMeasureCase = study({
  id: "CRAFT-250",
  slug: "vernier-caliper-measure",
  category: "control",
  title: text("Vernier Caliper", "游标卡尺"),
  hint: text("Drag jaw to measure width", "拖动游标读取精确间距"),
  task: text("Slide a steel caliper jaw to measure values with crisp tabular digits.", "拖动游标滑动卡口，同步更新标尺间隙与毫米读数。"),
  how: text("Bind slider position directly to caliper gap width and movable jaw offset with smooth transition.", "滑块数值实时驱动卡口间隙与活动钳口位移。"),
  scenes: [["mm","Metric","毫米"],["in","Imperial","英寸"]],
  duration: 320,
  second: ["width","Initial width","初始开口","mm",10,80,42],
  use: text("Precision width and spacing controls.", "精密尺寸与间距调节。"),
  avoid: text("Coarse binary options.", "简单开关选项。"),
});
export const metronomePendulumCase = study({
  id: "CRAFT-251",
  slug: "metronome-pendulum",
  category: "media",
  title: text("Metronome Pendulum", "机械节拍器"),
  hint: text("Adjust BPM to swing tempo", "调整配重改变摆动速度"),
  task: text("Visualize tempo with a harmonic pendulum and movable weight.", "滑动速度配重改变 BPM，摆臂按真实节拍周期往复。"),
  how: text("Invert BPM into swing interval and translate the crimson counterweight along the arm.", "根据 BPM 动态计算摆动周期，并同步移动摆臂配重位置。"),
  scenes: [["classic","Classic","浅色"],["night","Night","暗色"]],
  duration: 500,
  second: ["angle","Swing angle","摆幅角度","°",16,36,26],
  use: text("Tempo pickers and rhythmic visualizers.", "节奏设置与节拍可视化。"),
  avoid: text("Static status badges.", "静态状态标签。"),
});
export const combinationLockDialCase = study({
  id: "CRAFT-252",
  slug: "combination-lock-dial",
  category: "control",
  title: text("Combination Lock", "密码拨轮锁"),
  hint: text("Align 2 · 4 · 8 to pop shackle", "拨至 2 · 4 · 8 弹开锁梁"),
  task: text("Spin three tactile digit wheels until the steel shackle pops open.", "点击三个金属拨轮对齐密码，锁梁弹性上弹解锁。"),
  how: text("Apply click press detent to wheels and spring-overshoot upward translation to the shackle when matched.", "拨轮点击产生按压阻尼，匹配后锁梁带过冲向上弹出。"),
  scenes: [["brass","Silver","银色"],["dark","Dark","暗钢"]],
  duration: 420,
  second: ["detent","Click detent","按压回弹","",6,24,14],
  use: text("Passcode or playful unlock flows.", "密码核验与解锁交互。"),
  avoid: text("Long alphanumeric passwords.", "长文本密码输入。"),
});
export const cameraApertureIrisCase = study({
  id: "CRAFT-253",
  slug: "camera-aperture-iris",
  category: "media",
  title: text("Aperture Iris", "光学光圈"),
  hint: text("Switch f-stop to close blades", "切换光圈值收缩叶片"),
  task: text("Rotate six geometric iris blades across classic photographic f-stops.", "切换 f/1.4 到 f/16，六片光圈叶片同步旋转收缩。"),
  how: text("Rotate the 6-blade SVG group while contracting the aperture ring radius smoothly.", "六片 SVG 叶片组旋转收缩，中心光圈孔径平滑变化。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗房"]],
  duration: 420,
  second: ["aperture","Max opening","最大孔径","%",34,64,52],
  use: text("Camera settings and exposure controls.", "相机参数与光学控制。"),
  avoid: text("Generic dropdown lists.", "普通下拉选项。"),
});
export const chronographStopwatchCase = study({
  id: "CRAFT-254",
  slug: "chronograph-stopwatch",
  category: "media",
  title: text("Chronograph", "飞返计时表"),
  hint: text("Start sweep or flyback to zero", "开始计时或飞返归零"),
  task: text("Run a crisp Swiss chronograph with snappy flyback reset to twelve.", "点击启动秒针走时，点击飞返归零以弹性速度瞬间回到 0。"),
  how: text("Use linear ticking while running and spring-bezier sweep on flyback reset.", "走时阶段使用匀速转动，归零阶段切换弹性曲线飞返。"),
  scenes: [["silver","Silver","白盘"],["black","Black","黑盘"]],
  duration: 340,
  second: ["recoil","Reset recoil","归零回弹","",8,28,18],
  use: text("Timers and benchmark stopwatches.", "秒表计时与任务耗时。"),
  avoid: text("Background silent timers.", "无视觉反馈的后台定时。"),
});
export const spiritLevelBubbleCase = study({
  id: "CRAFT-255",
  slug: "spirit-level-bubble",
  category: "feedback",
  title: text("Spirit Level", "气泡水平仪"),
  hint: text("Tilt bar and snap bubble level", "倾斜标尺观察气泡归中"),
  task: text("Simulate a viscous bubble gliding between hairlines to signal level balance.", "拖动倾角滑块，气泡反向阻尼滑移并在水平时变绿锁定。"),
  how: text("Counter-translate the bubble inversely to the vial rotation with viscous easing.", "气泡随管体旋转反向阻尼滑移，归零误差在 1° 内高亮提示。"),
  scenes: [["lime","Lime","翠绿"],["amber","Amber","琥珀"]],
  duration: 560,
  second: ["tilt","Initial tilt","初始倾角","°",-12,12,0],
  use: text("Alignment and calibration tools.", "对齐校准与平衡反馈。"),
  avoid: text("Unrelated form fields.", "无关表单输入。"),
});
export const compassNeedleOrientCase = study({
  id: "CRAFT-256",
  slug: "compass-needle-orient",
  category: "media",
  title: text("Magnetic Compass", "磁针罗盘"),
  hint: text("Move pointer to attract needle", "移动指针牵引磁针指向"),
  task: text("Let the pointer pull a damped compass needle with realistic overshoot.", "鼠标或指针划过盘面牵引磁针跟随，离开后自动回指北方。"),
  how: text("Compute pointer atan2 angle and animate needle rotation with underdamped spring bezier.", "实时计算指针极角，使用欠阻尼弹簧旋转磁针。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 560,
  second: ["overshoot","Spring bounce","阻尼过冲","",8,30,18],
  use: text("Direction indicators and playful spatial cursors.", "方向指引与空间感交互。"),
  avoid: text("Text-heavy reading views.", "纯文字阅读视图。"),
});
export const springScaleWeighCase = study({
  id: "CRAFT-257",
  slug: "spring-scale-weigh",
  category: "feedback",
  title: text("Spring Scale", "弹簧秤"),
  hint: text("Hang weights to stretch coil", "挂上砝码观察弹簧拉伸"),
  task: text("Express weight differences through elastic coil elongation and bounce.", "点击不同克重砝码，弹簧按比例弹性伸长并过冲回稳。"),
  how: text("Scale coil container height proportionally to selected mass using spring-overshoot easing.", "弹簧容器高度随克重比例拉伸，配合过冲曲线落定。"),
  scenes: [["brass","Brass","黄铜"],["steel","Steel","精钢"]],
  duration: 560,
  second: ["stretch","Coil stretch","拉伸行程","",8,22,14],
  use: text("Payload, storage, and quota weight feedback.", "文件体积、配额重量感知。"),
  avoid: text("Precise numeric tables.", "精密财务表格。"),
});
export const slideRuleCalcCase = study({
  id: "CRAFT-258",
  slug: "slide-rule-calc",
  category: "control",
  title: text("Slide Rule", "计算滑尺"),
  hint: text("Slide middle bar to compute", "滑动中尺即时对照乘积"),
  task: text("Compute simple ratios by sliding a physical middle scale beneath a hairline.", "拖动滑块移动中尺刻度，红线实时对齐乘法结果。"),
  how: text("Translate the central scale strip horizontally beneath a fixed vermilion cursor line.", "固定朱红游标线，平移中间刻度尺完成直观对照。"),
  scenes: [["classic","Classic","浅色"],["dark","Dark","暗色"]],
  duration: 300,
  second: ["travel","Initial factor","初始位置","",20,100,50],
  use: text("Ratio calculators and multiplier controls.", "比例换算与倍率调节。"),
  avoid: text("Complex scientific expressions.", "复杂科学公式输入。"),
});
export const barometerNeedleTapCase = study({
  id: "CRAFT-259",
  slug: "barometer-needle-tap",
  category: "feedback",
  title: text("Barometer Tap", "轻敲气压表"),
  hint: text("Switch weather then tap glass", "切换气压并轻敲表镜校准"),
  task: text("Simulate a lagging aneroid needle settling only after a gentle tap on the glass.", "切换气压预设后参考虚针先行，点击轻敲表镜红针弹性追平。"),
  how: text("Move the dashed reference hand immediately and lag the main needle until tap triggers spring catch-up.", "虚线参考针先动，点击表镜后主针带弹性追平。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 560,
  second: ["overshoot","Lag gap","滞后偏差","°",8,28,18],
  use: text("Sync confirmations and manual refresh cues.", "数据同步确认与手动校准。"),
  avoid: text("Instant zero-latency meters.", "要求零延迟的实时仪表。"),
});
export const cassetteTapeDeckCase = study({
  id: "CRAFT-260",
  slug: "cassette-tape-deck",
  category: "media",
  title: text("Cassette Tape Deck", "磁带机"),
  hint: text("Switch Play, FF, or Stop", "切换播放、快进与停止"),
  task: text("Spin dual cassette reels in sync with interlocking transport buttons.", "点击播放、快进或停止键，双齿轮卷带盘按速度联动旋转。"),
  how: text("Adjust infinite rotation duration across play/fast-forward modes and depress the active transport key.", "按播放与快进档位调节齿轮旋转周期，联动按钮按压态。"),
  scenes: [["clear","Clear","透明"],["smoke","Smoke","烟灰"]],
  duration: 400,
  second: ["speed","Tape speed","走带速度","%",60,180,100],
  use: text("Audio players and retro transport bars.", "音频播放器与拟物播放控制。"),
  avoid: text("Minimal text links.", "纯文字链接。"),
});
export const mixerFaderBankCase = study({
  id: "CRAFT-261",
  slug: "mixer-fader-bank",
  category: "control",
  title: text("Mixer Fader Bank", "电动推子台"),
  hint: text("Click tracks or recall presets", "点按滑轨或一键调用预设"),
  task: text("Recall motorized four-channel fader mixes simultaneously.", "点击四个通道轨或切换预设，全部推子同步平滑归位。"),
  how: text("Animate filled level height and fader cap bottom offset together on preset recall.", "预设切换时同步过渡填充条高度与推子帽位置。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 420,
  second: ["lift","Cap height","推子高度","",6,16,10],
  use: text("Audio mixers and multi-slider dashboards.", "多通道音量与参数预设面板。"),
  avoid: text("Single numeric inputs.", "单个数值输入。"),
});
export const synthPatchCablesCase = study({
  id: "CRAFT-262",
  slug: "synth-patch-cables",
  category: "media",
  title: text("Synth Patch Cable", "合成器跳线"),
  hint: text("Reroute cable between jacks", "点击插孔切换跳线路径"),
  task: text("Route a catenary Bezier patch cable across modular synth jacks.", "点击目标插孔，垂坠的朱红跳线平滑切换连接点。"),
  how: text("Update cubic Bezier endpoints and sag control point between output and destination jacks.", "更新三次贝塞尔曲线终点与垂坠控制点。"),
  scenes: [["modular","Modular","浅色"],["dark","Dark","暗色"]],
  duration: 420,
  second: ["pull","Cable sag","线缆垂坠","",10,44,28],
  use: text("Node wiring and audio routing diagrams.", "节点连线与信号路由演示。"),
  avoid: text("Static flowcharts.", "静态流程图。"),
});
export const filmStripAdvanceCase = study({
  id: "CRAFT-263",
  slug: "film-strip-advance",
  category: "media",
  title: text("Film Strip Advance", "胶片过片"),
  hint: text("Step perforated 35mm frames", "点击推进 35mm 胶片齿孔"),
  task: text("Advance one frame at a time across a perforated 35mm contact strip.", "点击按钮推进胶片，每格精确卡位在取景窗中央。"),
  how: text("Translate the film strip track by exact frame width plus gap using crisp deceleration.", "按单帧宽度加间距精确平移胶片轨道。"),
  scenes: [["bw","Mono","黑白"],["color","Color","彩色"]],
  duration: 420,
  second: ["travel","Step travel","步进幅度","%",80,120,100],
  use: text("Photo galleries and sequential frames.", "照片序列与分镜浏览。"),
  avoid: text("Unordered tag clouds.", "无序标签云。"),
});
export const eqCurveSculptCase = study({
  id: "CRAFT-264",
  slug: "eq-curve-sculpt",
  category: "control",
  title: text("EQ Curve Sculpt", "均衡器曲线"),
  hint: text("Switch acoustic curve presets", "切换低中高频响应曲线"),
  task: text("Sculpt a smooth three-band audio response curve across presets.", "切换暖声、平直与明亮预设，观察曲线与节点同步平滑过渡。"),
  how: text("Transition SVG cubic-Bezier path coordinates smoothly across Low/Mid/High gain values.", "过渡 SVG 曲线路径与三频段圆点坐标。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 420,
  second: ["amp","Boost range","增益幅度","",12,36,24],
  use: text("Audio EQ and tone shaping panels.", "音效均衡与曲线调节。"),
  avoid: text("Tabular numeric spreadsheets.", "数据报表。"),
});
export const projectorSlideCarouselCase = study({
  id: "CRAFT-265",
  slug: "projector-slide-carousel",
  category: "media",
  title: text("Slide Projector", "幻灯机换片"),
  hint: text("Eject and focus next slide", "退片并失焦对焦切入新片"),
  task: text("Swap framed slides upward with a brief shutter blackout and focus-in.", "点击切换时当前幻灯片向上退出并失焦，新幻灯片清晰落位。"),
  how: text("Combine vertical translation, opacity dip, and blur focus-in transition.", "组合上移退场、透明度闪暗与模糊对焦。"),
  scenes: [["studio","Studio","标准"],["night","Night","暗室"]],
  duration: 460,
  second: ["blur","Focus blur","失焦模糊","px",2,16,8],
  use: text("Featured showcase carousels.", "精选作品轮播展示。"),
  avoid: text("Rapid dense tab switching.", "高频密集表格切换。"),
});
export const turntableTonearmCase = study({
  id: "CRAFT-266",
  slug: "turntable-tonearm",
  category: "media",
  title: text("Turntable Tonearm", "唱机唱臂"),
  hint: text("Drop needle or lift to pause", "落针播放或抬臂暂停"),
  task: text("Pivot a precision tonearm onto a spinning vinyl platter.", "点击切换落针播放与抬臂暂停，唱臂平滑旋入唱片纹路。"),
  how: text("Rotate the tonearm from its top pivot as the vinyl disc spins continuously.", "唱臂绕支点平滑旋入旋出并联动唱片旋转。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 560,
  second: ["angle","Drop angle","落针角度","°",18,34,26],
  use: text("Music players and tactile play/pause.", "音乐播放与状态联动。"),
  avoid: text("System mute checkboxes.", "系统静音选项。"),
});
export const dimmerLampPullCase = study({
  id: "CRAFT-267",
  slug: "dimmer-lamp-pull",
  category: "control",
  title: text("Lamp Pull Cord", "拉绳台灯"),
  hint: text("Yank beaded cord to cycle light", "轻拉朱红绳珠切换色温"),
  task: text("Pull a dangling cord to cycle between Off, Warm, and Cool light cones.", "点击下拉绳珠，在关灯、暖光与日光三档光锥间柔和过渡。"),
  how: text("Bounce the pull cord downward with spring return while cross-fading room tone and light cone.", "拉绳带回弹拉伸，背景与光锥色温平滑渐变。"),
  scenes: [["studio","Studio","标准"],["cozy","Cozy","柔和"]],
  duration: 400,
  second: ["pull","Cord pull","下拉幅度","",10,26,16],
  use: text("Theme toggles and ambiance controls.", "主题切换与氛围灯控制。"),
  avoid: text("Dense toolbar icons.", "紧凑工具栏图标。"),
});
export const loupeRgbSubpixelCase = study({
  id: "CRAFT-268",
  slug: "loupe-rgb-subpixel",
  category: "media",
  title: text("RGB Prism Loupe", "色散棱镜"),
  hint: text("Move pointer to inspect pixels", "划过文字查看色散与子像素"),
  task: text("Inspect high-contrast type through a chromatic-fringe optical lens.", "移动指针拖动光学透镜，边缘呈现细微 RGB 色散与子像素栅格。"),
  how: text("Follow pointer coordinates with inset red/cyan edge dispersion and vertical RGB subpixel overlay.", "透镜跟随指针平移，叠加红青边缘色散与子像素纹。"),
  scenes: [["studio","Studio","标准"],["mono","Mono","黑白"]],
  duration: 240,
  second: ["zoom","Lens scale","放大倍率","",10,24,16],
  use: text("Design inspection and print detail previews.", "像素检查与设计细节预览。"),
  avoid: text("Touch-only compact buttons.", "纯触控小按钮。"),
});
export const cinemaClapboardSnapCase = study({
  id: "CRAFT-269",
  slug: "cinema-clapboard-snap",
  category: "media",
  title: text("Cinema Clapboard", "场记打板"),
  hint: text("Snap clapper to increment take", "打板并递增镜头 Take 编号"),
  task: text("Raise and snap a striped film clapper to advance the take counter.", "点击抬起黑白斜纹打板并干脆合拢，同时递增 Take 序号。"),
  how: text("Rotate the hinged clapper stick open then snap back to 0° with spring settle.", "斜纹打板绕左铰链抬起再干脆合拢递增计数。"),
  scenes: [["studio","Studio","标准"],["night","Night","片场"]],
  duration: 320,
  second: ["angle","Open angle","抬板角度","°",16,40,26],
  use: text("Recording start cues and step counters.", "录制开拍提示与场次计数。"),
  avoid: text("Quiet legal disclaimers.", "严肃法律声明。"),
});
export const creditCardFlip3dCase = study({
  id: "CRAFT-270",
  slug: "credit-card-flip-3d",
  category: "control",
  title: text("3D Card Flip", "3D 银行卡"),
  hint: text("Flip card to inspect CVV side", "翻转卡片查看背面安全码"),
  task: text("Group card digits in fours and flip smoothly in 3D to reveal the CVV strip.", "四位分组排版卡号，点击 3D 翻转查看背面磁条与安全码。"),
  how: text("Use preserve-3d and backface-visibility on two faces driven by a 180deg Y-axis rotation.", "双面卡片使用 preserve-3d 绕 Y 轴执行 180° 翻转。"),
  scenes: [["obsidian","Obsidian","墨黑"],["frost","Frost","冰霜"]],
  duration: 560,
  second: ["angle","Flip angle","翻转角度","°",160,180,180],
  use: text("Payment forms and membership cards.", "支付表单与会员卡预览。"),
  avoid: text("Static table rows.", "普通静态表格。"),
});
export const otpMagneticSlotsCase = study({
  id: "CRAFT-271",
  slug: "otp-magnetic-slots",
  category: "control",
  title: text("OTP Magnetic Slots", "验证码槽位"),
  hint: text("Fill or clear 3+3 digit slots", "逐位落入 3+3 验证码槽"),
  task: text("Drop verification digits into grouped 3+3 ceramic slots with staggered bounce.", "点击逐位错峰填入 6 位验证码，边框随校验态平滑转绿。"),
  how: text("Stagger slot lift and digit fade-up transitions across the six grouped slots.", "六个分组槽位错峰执行上浮与数字弹出。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["stagger","Slot stagger","错峰间隔","ms",16,90,45],
  use: text("2FA and SMS verification screens.", "双因素验证与短信验证码。"),
  avoid: text("Long freeform text areas.", "长文本输入框。"),
});
export const rangePriceHistogramCase = study({
  id: "CRAFT-272",
  slug: "range-price-histogram",
  category: "control",
  title: text("Price Histogram", "价格直方图"),
  hint: text("Switch bands to highlight bars", "切换区间高亮分布柱形"),
  task: text("Cross-fade distribution bars inside and outside the selected price span.", "切换价格区间，柱形同步在朱红激活与浅灰弱化间过渡。"),
  how: text("Transition bar color, opacity, and subtle Y-scale across active range indices.", "按区间索引过渡柱条颜色、透明度与缩放。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["gap","Span step","区间跨度","",10,40,20],
  use: text("Search filters and booking price ranges.", "筛选器与预订价格范围。"),
  avoid: text("Single binary toggles.", "单值开关。"),
});
export const timeWheelDrumCase = study({
  id: "CRAFT-273",
  slug: "time-wheel-drum",
  category: "control",
  title: text("Time Wheel Drum", "时间滚筒"),
  hint: text("Click columns to roll time", "点击列滚动时分数字"),
  task: text("Roll hour and minute drums smoothly beneath a crisp center detent rail.", "点击小时或分钟列，滚筒在上下渐变遮罩中平滑对齐中线。"),
  how: text("Translate vertical tracks inside a gradient-masked window framed by vermilion center rails.", "在上下渐变遮罩窗口内平滑平移时分滚筒。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["depth","Fade depth","遮罩景深","",8,28,16],
  use: text("Mobile alarms and appointment pickers.", "闹钟与预约时间选择。"),
  avoid: text("Wide desktop spreadsheets.", "宽表批量日期录入。"),
});
export const colorWheelLoupeCase = study({
  id: "CRAFT-274",
  slug: "color-wheel-loupe",
  category: "control",
  title: text("Color Drop Loupe", "取色水滴"),
  hint: text("Pick a swatch to tint droplet", "点击色块更新水滴与色值"),
  task: text("Display the active color inside a floating droplet loupe with live HEX readout.", "点击色盘圆点弹起高亮并同步平滑切换水滴色值。"),
  how: text("Lift selected swatch with spring overshoot while cross-fading the rotated droplet chip.", "选中色点弹性上浮放大，水滴色值平滑过渡。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["lift","Swatch lift","色点抬起","",6,22,14],
  use: text("Theme and brand accent pickers.", "主题色与品牌强调色选择。"),
  avoid: text("Full spectrum canvas editors.", "专业全色谱编辑器。"),
});
export const starRatingBurstCase = study({
  id: "CRAFT-275",
  slug: "star-rating-burst",
  category: "control",
  title: text("Star Rating Pop", "星级弹射"),
  hint: text("Hover and click to rate 1–5", "点击星标触发弹性评分"),
  task: text("Select a 1–5 rating with lively tilt and overshoot feedback.", "悬停轻倾预选，点击完成带弹性过冲的星级评定。"),
  how: text("Scale and tilt stars on hover and commit fill color with spring easing.", "悬停微倾放大，点击切换填充色与弹性缩放。"),
  scenes: [["vermilion","Vermilion","朱红"],["amber","Amber","琥珀"]],
  duration: 320,
  second: ["overshoot","Pop bounce","弹性幅度","",10,36,22],
  use: text("Reviews, feedback, and bookmarks.", "评价打分与满意度反馈。"),
  avoid: text("Complex multi-axis rubrics.", "复杂多维度评分表。"),
});
export const emojiReactionDockCase = study({
  id: "CRAFT-276",
  slug: "emoji-reaction-dock",
  category: "feedback",
  title: text("Reaction Dock", "回应胶囊坞"),
  hint: text("Hover magnify and increment", "悬停放大并累加回应数"),
  task: text("Show a compact dock of tactile reaction pills that magnify on hover.", "悬停回应徽章弹性放大上浮，点击即时高亮并累加计数。"),
  how: text("Elevate hovered pill with spring scale and invert active pill contrast.", "悬停徽章弹性放大上浮，激活项反转高对比底色。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 280,
  second: ["scale","Hover scale","放大倍率","%",110,145,128],
  use: text("Comments and collaborative docs.", "评论互动与文档回应。"),
  avoid: text("Primary form submits.", "主表单提交按钮。"),
});
export const tagComposerChipsCase = study({
  id: "CRAFT-277",
  slug: "tag-composer-chips",
  category: "control",
  title: text("Tag Overflow +N", "标签折叠 +N"),
  hint: text("Toggle chips and expand +N", "增删标签并展开折叠 +N"),
  task: text("Keep selected tags compact on one row with a crisp +N overflow chip.", "点击下方标签增删，超过 3 项自动折叠为 +N 可随时展开。"),
  how: text("Slice visible chips with an interactive +N toggle badge and spring chip transitions.", "默认展示前 3 项并以 +N 胶囊承接折叠展开。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 280,
  second: ["stagger","Chip ease","过渡间隔","ms",10,50,24],
  use: text("Filters and multi-select metadata.", "筛选器与多选标签栏。"),
  avoid: text("Single exclusive radio choices.", "互斥单选场景。"),
});
export const voiceMemoHoldCase = study({
  id: "CRAFT-278",
  slug: "voice-memo-hold",
  category: "feedback",
  title: text("Voice Memo Pill", "声波录音胶囊"),
  hint: text("Click to morph into waveform", "点击展开实时声波计时"),
  task: text("Morph a crimson record button into a wide dark live-waveform pill.", "点击红色录音按钮横向弹性展开为带跳动声波的计时胶囊。"),
  how: text("Animate pill width and background tone while pulsing staggered waveform bars.", "过渡胶囊宽度与底色，内部六根声波条错峰律动。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["amp","Wave height","波幅高度","",14,34,24],
  use: text("Voice input and quick memo recording.", "语音输入与快捷备忘录音。"),
  avoid: text("Silent text-only forms.", "纯文本表单。"),
});
export const signatureInkPadCase = study({
  id: "CRAFT-279",
  slug: "signature-ink-pad",
  category: "control",
  title: text("Signature Ink Pad", "笔迹签名板"),
  hint: text("Replay calligraphic stroke", "回放钢笔签名笔迹动画"),
  task: text("Animate a continuous signature stroke along its SVG path length.", "点击擦除重签，回放连贯流畅的钢笔手写签名路径。"),
  how: text("Use pathLength=1 and animate stroke-dashoffset cleanly between 1 and 0.", "基于 pathLength=1 平滑过渡 stroke-dashoffset。"),
  scenes: [["ink","Ink","墨黑"],["vermilion","Vermilion","朱红"]],
  duration: 920,
  second: ["speed","Stroke speed","书写速度","%",60,180,100],
  use: text("Contracts, receipts, and approval slips.", "电子签收与确认单据。"),
  avoid: text("Checkbox consents.", "简单勾选协议。"),
});
export const dynamicIslandMorphCase = study({
  id: "CRAFT-280",
  slug: "dynamic-island-morph",
  category: "feedback",
  title: text("Dynamic Capsule", "灵动胶囊"),
  hint: text("Morph capsule across 3 states", "在静默、计时、音乐间变形"),
  task: text("Continuously morph a dark status capsule across width, height, and radius.", "在静默、计时与音乐三种形态间弹性过渡宽高与圆角。"),
  how: text("Animate width, height, and border-radius with spring overshoot bezier.", "同步过渡宽高与圆角并切换内部精简内容。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 460,
  second: ["overshoot","Morph bounce","变形弹性","",10,36,22],
  use: text("Live activities and background timers.", "后台计时与实时活动胶囊。"),
  avoid: text("Large modal forms.", "大型复杂表单弹窗。"),
});
export const radialPieMenuCase = study({
  id: "CRAFT-281",
  slug: "radial-pie-menu",
  category: "nav",
  title: text("Radial Action Ring", "环形菜单"),
  hint: text("Toggle ring and pick action", "展开收起环形快捷命令"),
  task: text("Bloom six radial action pills around a central toggle trigger.", "点击中心朱红按钮向四周弹性绽放 6 个快捷操作。"),
  how: text("Distribute buttons radially using trigonometric offsets with staggered spring reveal.", "按三角函数径向分布按钮并错峰弹性展开。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 340,
  second: ["radius","Ring radius","展开半径","",16,28,22],
  use: text("Quick canvas actions around cursor.", "光标周围的快捷操作环。"),
  avoid: text("Long text menus.", "长文本层级菜单。"),
});
export const bentoTileExpandCase = study({
  id: "CRAFT-282",
  slug: "bento-tile-expand",
  category: "nav",
  title: text("Bento Tile Expand", "便当盒伸缩"),
  hint: text("Click any strip to expand hero", "点击任意模块弹性展开为主区"),
  task: text("Expand the chosen Swiss color tile while siblings compress into clean strips.", "点击任意模块扩展为主视觉，其余模块优雅压缩为竖条。"),
  how: text("Animate CSS flex-grow factor across all tiles inside a fixed-height row.", "同步过渡固定容器内四个模块的 flex 比例。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 420,
  second: ["gap","Tile gap","模块间距","",1,5,2],
  use: text("Feature highlights and showcase panels.", "特性展示与多栏手风琴。"),
  avoid: text("Dense data rows.", "高密度数据列表。"),
});
export const floatingCompassTocCase = study({
  id: "CRAFT-283",
  slug: "floating-compass-toc",
  category: "nav",
  title: text("Compass Ruler TOC", "标尺目录"),
  hint: text("Select chapter to fan ticks", "切换章节触发邻近刻度展开"),
  task: text("Fan out neighboring ruler ticks proportionally around the active chapter.", "点击章节刻度，当前项与邻近刻度按距离渐变伸长。"),
  how: text("Map distance from active index directly to tick bar width with smooth easing.", "根据与当前项的距离渐变映射刻度线宽度。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 280,
  second: ["spread","Fan spread","展开斜率","",8,24,16],
  use: text("Long-form article side navigation.", "长文阅读侧边目录导航。"),
  avoid: text("Flat 2-item tabs.", "仅有两项的简单切换。"),
});
export const kanbanCardLiftCase = study({
  id: "CRAFT-284",
  slug: "kanban-card-lift",
  category: "nav",
  title: text("Kanban Card Lift", "看板卡片流转"),
  hint: text("Move card across columns", "点击跨列倾斜飞移卡片"),
  task: text("Move a task card cleanly between columns with subtle tilt and color flip.", "点击卡片带轻微倾角跨列飞移至已完成并切换状态色条。"),
  how: text("Translate and counter-rotate the floating card between column slots.", "卡片在两列间平移并带微倾角与状态色变化。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 380,
  second: ["tilt","Card tilt","飞移倾角","°",0,10,4],
  use: text("Task boards and workflow status moves.", "任务看板与状态流转。"),
  avoid: text("Static read-only logs.", "静态只读日志。"),
});
export const splitFlapBoardCase = study({
  id: "CRAFT-285",
  slug: "split-flap-board",
  category: "media",
  title: text("Split-Flap Board", "机场翻牌屏"),
  hint: text("Flip tiles to next city", "逐位机械翻牌切换目的地"),
  task: text("Cascade mechanical split-flap character flips across a Swiss railway board.", "点击翻牌依次翻转六个字符块，呈现瑞士车站机械韵律。"),
  how: text("Stagger rotateX flip animation across each character tile separated by a center split line.", "六个字符翻牌块错峰执行 rotateX 翻转。"),
  scenes: [["dark","Night","黑屏"],["light","Light","浅色"]],
  duration: 380,
  second: ["speed","Flip speed","翻牌速度","%",60,180,100],
  use: text("Status boards and editorial headlines.", "航班状态牌与标题翻牌。"),
  avoid: text("Body paragraphs.", "大段正文排版。"),
});
export const hourglassSandTimerCase = study({
  id: "CRAFT-286",
  slug: "hourglass-sand-timer",
  category: "feedback",
  title: text("Hourglass Timer", "沙漏计时"),
  hint: text("Flip 180° to restart sand", "翻转 180° 重新开始漏沙"),
  task: text("Communicate waiting or countdown time with a tactile flipping hourglass.", "点击将几何沙漏带弹性翻转 180° 并切换上下沙堆。"),
  how: text("Accumulate 180deg rotations with spring-overshoot easing as sand polygons swap.", "累加 180° 旋转并带过冲弹性，同步交换沙堆。"),
  scenes: [["amber","Amber","琥珀"],["vermilion","Vermilion","朱红"]],
  duration: 620,
  second: ["speed","Flip speed","翻转速度","%",60,180,100],
  use: text("Loading pauses and break timers.", "等待倒计时与番茄休息。"),
  avoid: text("Instant API callbacks.", "毫秒级瞬时反馈。"),
});
export const batteryChargeLiquidCase = study({
  id: "CRAFT-287",
  slug: "battery-charge-liquid",
  category: "feedback",
  title: text("Battery Charge Fill", "电量渐变槽"),
  hint: text("Switch charge level presets", "切换电量触发色温与填充过渡"),
  task: text("Transition battery fill width and semantic color continuously across charge states.", "在低电红、中电橙与满电绿之间平滑过渡填充与色温。"),
  how: text("Animate fill width and semantic color together behind a contrast-inverted readout.", "同步过渡填充宽度与语义颜色，反色数字居中。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 520,
  second: ["amp","Glow depth","高光强度","",10,32,20],
  use: text("Quota, storage, and charge indicators.", "电量、配额与存储进度条。"),
  avoid: text("Unbounded spinners.", "无明确进度的加载圈。"),
});
export const weatherSkyWindowCase = study({
  id: "CRAFT-288",
  slug: "weather-sky-window",
  category: "media",
  title: text("Sky Window", "拱窗天气"),
  hint: text("Cycle Clear, Rain, and Night", "切换晴朗、阵雨与星夜窗景"),
  task: text("Shift sky gradient, sun, moon, and rain layers inside an arched frame.", "在建筑拱窗中平滑切换晴天太阳、阵雨斜线与静谧月夜。"),
  how: text("Cross-fade sky gradients and vertically glide celestial elements inside an arch mask.", "过渡天空渐变并在拱窗内垂直移入移出日月。"),
  scenes: [["studio","Studio","标准"],["night","Night","夜间"]],
  duration: 560,
  second: ["speed","Shift speed","切换速度","%",60,160,100],
  use: text("Weather cards and ambient hero visuals.", "天气卡片与氛围场景切换。"),
  avoid: text("Dense financial tables.", "高密度财务表格。"),
});
export const checkoutBagSealCase = study({
  id: "CRAFT-289",
  slug: "checkout-bag-seal",
  category: "feedback",
  title: text("Bag Seal Checkout", "装袋封口结算"),
  hint: text("Drop item and seal the bag", "商品入袋后弹出朱红封口章"),
  task: text("Turn order submission into a clean three-beat packing and sealing narrative.", "点击提交后红盒落入纸袋，纸袋轻弹并盖下朱红完成章。"),
  how: text("Drop the item downward while scaling and lifting the bag and revealing the check seal.", "商品向下入袋隐去，纸袋弹性上提并弹出勾选章。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 520,
  second: ["overshoot","Seal bounce","封口弹性","",10,36,22],
  use: text("Checkout, upload, and archive completions.", "下单结算与打包归档反馈。"),
  avoid: text("High-frequency row toggles.", "高频列表项开关。"),
});
export const architectBlueprintFoldCase = study({
  id: "CRAFT-290",
  slug: "architect-blueprint-fold",
  category: "media",
  title: text("Blueprint Fold", "三折工程蓝图"),
  hint: text("Fold or unfold 3-panel plan", "展开收起三折工程蓝图"),
  task: text("Unfold a three-panel architectural blueprint in perspective.", "点击将三折蓝图按左右折痕展开收起。"),
  how: text("Rotate left and right panels around inner crease edges.", "左右翼板绕内折痕执行 3D 折叠。"),
  scenes: [["blue","Blueprint","蓝图"],["mono","Mono","墨黑"]],
  duration: 520,
  second: ["fold","Fold angle","折叠角度","°",40,86,72],
  use: text("Plans and maps.", "图纸与地图展示。"),
  avoid: text("Plain lists.", "普通列表。"),
});
export const letterpressBlockPressCase = study({
  id: "CRAFT-291",
  slug: "letterpress-block-press",
  category: "feedback",
  title: text("Letterpress Type", "凸版凹印"),
  hint: text("Press ink or deboss type", "在朱红油墨与凹印间切换"),
  task: text("Toggle between inked vermilion type and tactile debossed paper.", "点击切换鲜明油墨与压入纸面的凸版凹印质感。"),
  how: text("Transition text color and dual inner highlight/shadow.", "过渡文字颜色与双层上下光影。"),
  scenes: [["paper","Paper","纸色"],["cream","Cream","米白"]],
  duration: 420,
  second: ["lift","Press depth","凹印深度","",6,20,12],
  use: text("Editorial headers.", "刊物封面字标。"),
  avoid: text("Small body copy.", "小号正文。"),
});
export const pantoneFanSpreadCase = study({
  id: "CRAFT-292",
  slug: "pantone-fan-spread",
  category: "control",
  title: text("Pantone Swatch Fan", "色卡扇展"),
  hint: text("Spread fan and pick swatch", "展开色卡扇并抽取色样"),
  task: text("Fan out color cards from a bottom pivot and elevate the chosen swatch.", "点击展开色卡扇，选中卡片向上轻提。"),
  how: text("Rotate cards symmetrically around their bottom edge.", "卡片绕底端支点对称展开。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 420,
  second: ["angle","Fan angle","扇展角度","°",8,22,14],
  use: text("Color palette pickers.", "色卡与配色方案选择。"),
  avoid: text("Long forms.", "长表单。"),
});
export const draftingCompassArcCase = study({
  id: "CRAFT-293",
  slug: "drafting-compass-arc",
  category: "media",
  title: text("Drafting Compass Arc", "圆规绘圆"),
  hint: text("Sweep full 360° arc", "旋转圆规绘制完整圆弧"),
  task: text("Draw a crisp vermilion circle synchronized with a rotating compass arm.", "圆规臂旋转 360° 同步绘制朱红圆周。"),
  how: text("Pair stroke-dashoffset with arm rotation.", "同步过渡描边偏移与圆规臂角度。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 620,
  second: ["angle","Arc angle","圆弧角度","°",120,360,240],
  use: text("Circular progress cues.", "圆形进度与绘制演示。"),
  avoid: text("Linear bars.", "线性进度条。"),
});
export const paperGuillotineTrimCase = study({
  id: "CRAFT-294",
  slug: "paper-guillotine-trim",
  category: "feedback",
  title: text("Paper Guillotine", "裁纸刀裁切"),
  hint: text("Trim bleed edge away", "落刀裁掉出血废边"),
  task: text("Trim excess paper margin with a descending guillotine blade.", "点击落刀裁切右侧出血边并使其滑落退场。"),
  how: text("Rotate blade shut while detaching the scrap strip.", "刀片下压同步让废边旋转退场。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 420,
  second: ["travel","Cut travel","裁切幅度","",8,30,18],
  use: text("Crop and trim actions.", "裁剪与去除冗余操作。"),
  avoid: text("Binary toggles.", "普通开关。"),
});
export const registrationMarkAlignCase = study({
  id: "CRAFT-295",
  slug: "registration-mark-align",
  category: "feedback",
  title: text("Registration Marks", "四色套准"),
  hint: text("Snap cyan & red marks aligned", "一键将青红套准标精准对齐"),
  task: text("Align offset cyan and vermilion print registration crosshairs.", "点击将错开的青红套准十字标弹性归中重合。"),
  how: text("Counter-translate two multiply-blended SVG groups to zero.", "两组叠色十字标反向平移归零。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 420,
  second: ["spread","Initial offset","初始偏差","",6,24,12],
  use: text("Calibration and sync.", "对齐校准与同步完成态。"),
  avoid: text("Text menus.", "文字菜单。"),
});
export const bookSpineShelfCase = study({
  id: "CRAFT-296",
  slug: "book-spine-shelf",
  category: "nav",
  title: text("Book Spine Shelf", "书脊书架"),
  hint: text("Pull a book from the shelf", "从书架向上抽出选定书卷"),
  task: text("Select chapters by lifting upright book spines off a baseline shelf.", "点击书脊向上弹性抽出标记当前章节。"),
  how: text("Translate active book spine upward with spring overshoot.", "选中书脊向上带过冲弹出。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 360,
  second: ["pull","Lift height","抽出高度","",8,24,14],
  use: text("Small vertical nav sets.", "少量竖向章节导航。"),
  avoid: text("Wide menus.", "宽幅菜单。"),
});
export const louvreBlindsTiltCase = study({
  id: "CRAFT-297",
  slug: "louvre-blinds-tilt",
  category: "control",
  title: text("Louvre Blinds", "百叶窗调光"),
  hint: text("Drag slider to tilt slats", "拖动滑块旋转百叶倾角"),
  task: text("Control ambient light by rotating horizontal slats in 3D.", "拖动滑块同步旋转五片百叶控制透光量。"),
  how: text("Map slider angle to rotateX on each slat.", "滑块角度实时映射各叶片 rotateX。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 380,
  second: ["angle","Default tilt","初始倾角","°",10,75,48],
  use: text("Dimmer and privacy toggles.", "亮度调节与隐私遮挡。"),
  avoid: text("Text filters.", "文本筛选。"),
});
export const draftingScaleZoomCase = study({
  id: "CRAFT-298",
  slug: "drafting-scale-zoom",
  category: "control",
  title: text("Scale Ruler Zoom", "比例尺缩放"),
  hint: text("Switch 1:100 / 1:50 / 1:20", "切换建筑比例尺拉伸刻度"),
  task: text("Expand ruler tick spacing smoothly across drafting scale ratios.", "在 1:100、1:50 与 1:20 间平滑拉伸标尺刻度间距。"),
  how: text("Animate flex gap across tick marks.", "过渡刻度容器 gap 间距。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 360,
  second: ["zoom","Scale step","缩放级","",10,24,16],
  use: text("Timeline and map zoom.", "时间轴与地图比例缩放。"),
  avoid: text("Binary buttons.", "二元按钮。"),
});
export const stampPerforationSheetCase = study({
  id: "CRAFT-299",
  slug: "stamp-perforation-sheet",
  category: "control",
  title: text("Stamp Sheet", "齿孔邮票版"),
  hint: text("Tear individual stamps off", "逐枚撕下或还原齿孔邮票"),
  task: text("Pop individual stamps off a perforated sheet with playful recoil.", "点击任意邮票撕离退场，再点可还原版面。"),
  how: text("Scale, rotate, and fade torn stamps in place.", "撕离邮票旋转缩小淡出。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 360,
  second: ["lift","Tear lift","撕起高度","",6,20,12],
  use: text("Collectibles and checklist badges.", "集章打卡与已核销凭证。"),
  avoid: text("Dense tables.", "密集数据表。"),
});
export const toggleRockerSwitchCase = study({
  id: "CRAFT-300",
  slug: "toggle-rocker-switch",
  category: "control",
  title: text("Rocker Switch", "跷板开关"),
  hint: text("Flip physical rocker switch", "拨动工业跷板电源开关"),
  task: text("Flip physical rocker switch.", "拨动工业跷板电源开关。"),
  how: text("Smooth spring-damped transition with reduced-motion support.", "采用阻尼弹性曲线过渡，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["tilt","Rocker tilt","倾角","°",6,18,12],
  use: text("Tactile controls and hardware-inspired UI.", "拟物控制与硬件风格界面。"),
  avoid: text("Dense text tables.", "密集文字表格。"),
});
export const dipSwitchBankCase = study({
  id: "CRAFT-301",
  slug: "dip-switch-bank",
  category: "control",
  title: text("DIP Switch Bank", "拨码开关排"),
  hint: text("Toggle 4 binary DIP switches", "拨动四联二进制开关排"),
  task: text("Toggle 4 binary DIP switches.", "拨动四联二进制开关排。"),
  how: text("Smooth spring-damped transition with reduced-motion support.", "采用阻尼弹性曲线过渡，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["snap","Snap speed","拨动弹性","",6,24,14],
  use: text("Tactile controls and hardware-inspired UI.", "拟物控制与硬件风格界面。"),
  avoid: text("Dense text tables.", "密集文字表格。"),
});
export const detentGearWheelCase = study({
  id: "CRAFT-302",
  slug: "detent-gear-wheel",
  category: "control",
  title: text("Detent Gear Wheel", "棘轮刻度盘"),
  hint: text("Step gear 45° per click", "每点击步进 45° 棘轮刻度"),
  task: text("Step gear 45° per click.", "每点击步进 45° 棘轮刻度。"),
  how: text("Smooth spring-damped transition with reduced-motion support.", "采用阻尼弹性曲线过渡，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["angle","Step angle","步进角度","°",15,60,45],
  use: text("Tactile controls and hardware-inspired UI.", "拟物控制与硬件风格界面。"),
  avoid: text("Dense text tables.", "密集文字表格。"),
});
export const pushButtonLatchCase = study({
  id: "CRAFT-303",
  slug: "push-button-latch",
  category: "control",
  title: text("Latched Push Button", "自锁按钮"),
  hint: text("Press down to latch lit", "按下自锁点亮并再次弹起"),
  task: text("Press down to latch lit.", "按下自锁点亮并再次弹起。"),
  how: text("Smooth spring-damped transition with reduced-motion support.", "采用阻尼弹性曲线过渡，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["lift","Travel depth","键程深度","",6,18,12],
  use: text("Tactile controls and hardware-inspired UI.", "拟物控制与硬件风格界面。"),
  avoid: text("Dense text tables.", "密集文字表格。"),
});
export const analogVuNeedleCase = study({
  id: "CRAFT-304",
  slug: "analog-vu-needle",
  category: "media",
  title: text("Analog VU Meter", "模拟电平表"),
  hint: text("Pulse level presets with bounce", "切换电平触发阻尼表针"),
  task: text("Pulse level presets with bounce.", "切换电平触发阻尼表针。"),
  how: text("Smooth spring-damped transition with reduced-motion support.", "采用阻尼弹性曲线过渡，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["overshoot","Needle bounce","表针过冲","",8,30,18],
  use: text("Tactile controls and hardware-inspired UI.", "拟物控制与硬件风格界面。"),
  avoid: text("Dense text tables.", "密集文字表格。"),
});
export const precisionJogShuttleCase = study({
  id: "CRAFT-305",
  slug: "precision-jog-shuttle",
  category: "control",
  title: text("Jog Shuttle Ring", "飞梭旋钮"),
  hint: text("Rotate shuttle wheel left/right", "左右拨动飞梭控制帧位"),
  task: text("Rotate shuttle wheel left/right.", "左右拨动飞梭控制帧位。"),
  how: text("Smooth spring-damped transition with reduced-motion support.", "采用阻尼弹性曲线过渡，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["angle","Wheel step","旋转步进","°",10,45,24],
  use: text("Tactile controls and hardware-inspired UI.", "拟物控制与硬件风格界面。"),
  avoid: text("Dense text tables.", "密集文字表格。"),
});
export const microJoystickPadCase = study({
  id: "CRAFT-306",
  slug: "micro-joystick-pad",
  category: "control",
  title: text("Micro Joystick", "微摇杆方向"),
  hint: text("Click directions and spring back", "轻推摇杆方向并弹性回中"),
  task: text("Click directions and spring back.", "轻推摇杆方向并弹性回中。"),
  how: text("Smooth spring-damped transition with reduced-motion support.", "采用阻尼弹性曲线过渡，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["radius","Stick throw","推杆行程","",8,24,16],
  use: text("Tactile controls and hardware-inspired UI.", "拟物控制与硬件风格界面。"),
  avoid: text("Dense text tables.", "密集文字表格。"),
});
export const pianoKeyChordCase = study({
  id: "CRAFT-307",
  slug: "piano-key-chord",
  category: "media",
  title: text("Piano Key Chord", "琴键和弦"),
  hint: text("Play keys or trigger triad", "点按琴键或一键奏响和弦"),
  task: text("Play keys or trigger triad.", "点按琴键或一键奏响和弦。"),
  how: text("Smooth spring-damped transition with reduced-motion support.", "采用阻尼弹性曲线过渡，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["lift","Key dip","琴键下沉","",4,16,10],
  use: text("Tactile controls and hardware-inspired UI.", "拟物控制与硬件风格界面。"),
  avoid: text("Dense text tables.", "密集文字表格。"),
});
export const thermostatRingDialCase = study({
  id: "CRAFT-308",
  slug: "thermostat-ring-dial",
  category: "control",
  title: text("Thermostat Dial", "温控旋环"),
  hint: text("Adjust target room temperature", "调节目标室温与暖冷色温"),
  task: text("Adjust target room temperature.", "调节目标室温与暖冷色温。"),
  how: text("Smooth spring-damped transition with reduced-motion support.", "采用阻尼弹性曲线过渡，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["angle","Step arc","转动弧度","°",8,28,16],
  use: text("Tactile controls and hardware-inspired UI.", "拟物控制与硬件风格界面。"),
  avoid: text("Dense text tables.", "密集文字表格。"),
});
export const safetyCoverSwitchCase = study({
  id: "CRAFT-309",
  slug: "safety-cover-switch",
  category: "feedback",
  title: text("Safety Flip Switch", "防误触翻盖开关"),
  hint: text("Lift red guard then flip toggle", "掀开红盖后再拨动触发"),
  task: text("Lift red guard then flip toggle.", "掀开红盖后再拨动触发。"),
  how: text("Smooth spring-damped transition with reduced-motion support.", "采用阻尼弹性曲线过渡，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["angle","Guard lift","翻盖角度","°",40,85,68],
  use: text("Tactile controls and hardware-inspired UI.", "拟物控制与硬件风格界面。"),
  avoid: text("Dense text tables.", "密集文字表格。"),
});
export const copyCodeMorphCase = study({
  id: "CRAFT-310",
  slug: "copy-code-morph",
  category: "feedback",
  title: text("Copy Icon Morph", "复制变形徽章"),
  hint: text("Copy button morphs into check", "点击复制图标平滑变形为对勾"),
  task: text("Copy button morphs into check.", "点击复制图标平滑变形为对勾。"),
  how: text("Smooth micro-interaction with clear state transition.", "流畅状态微交互，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["scale","Pop scale","弹跳放大","%",105,135,118],
  use: text("Core everyday product UI.", "高频日常产品界面。"),
  avoid: text("Long prose.", "长段正文。"),
});
export const likeHeartOrbitCase = study({
  id: "CRAFT-311",
  slug: "like-heart-orbit",
  category: "feedback",
  title: text("Like Heart Orbit", "点赞粒子环"),
  hint: text("Burst subtle Swiss orbit dots", "点击红心绽放克制环形光点"),
  task: text("Burst subtle Swiss orbit dots.", "点击红心绽放克制环形光点。"),
  how: text("Smooth micro-interaction with clear state transition.", "流畅状态微交互，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["overshoot","Pop bounce","弹跳幅度","",10,36,22],
  use: text("Core everyday product UI.", "高频日常产品界面。"),
  avoid: text("Long prose.", "长段正文。"),
});
export const pillCounterBadgeCase = study({
  id: "CRAFT-312",
  slug: "pill-counter-badge",
  category: "feedback",
  title: text("Counter Badge Pop", "计数角标弹跳"),
  hint: text("Increment live red pill badge", "点击递增并弹出消息计数角标"),
  task: text("Increment live red pill badge.", "点击递增并弹出消息计数角标。"),
  how: text("Smooth micro-interaction with clear state transition.", "流畅状态微交互，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["lift","Badge pop","弹出幅度","",6,22,14],
  use: text("Core everyday product UI.", "高频日常产品界面。"),
  avoid: text("Long prose.", "长段正文。"),
});
export const searchShortcutBarCase = study({
  id: "CRAFT-313",
  slug: "search-shortcut-bar",
  category: "nav",
  title: text("⌘K Search Expand", "快捷键搜索条"),
  hint: text("Expand pill into ⌘K bar", "点击展开为带 ⌘K 提示搜索栏"),
  task: text("Expand pill into ⌘K bar.", "点击展开为带 ⌘K 提示搜索栏。"),
  how: text("Smooth micro-interaction with clear state transition.", "流畅状态微交互，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["width","Open width","展开宽度","%",56,82,72],
  use: text("Core everyday product UI.", "高频日常产品界面。"),
  avoid: text("Long prose.", "长段正文。"),
});
export const avatarPresenceRingCase = study({
  id: "CRAFT-314",
  slug: "avatar-presence-ring",
  category: "feedback",
  title: text("Stacked Avatars", "叠加头像组"),
  hint: text("Spread overlapping avatar stack", "悬停或点击展开叠加头像组"),
  task: text("Spread overlapping avatar stack.", "悬停或点击展开叠加头像组。"),
  how: text("Smooth micro-interaction with clear state transition.", "流畅状态微交互，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["scale","Active zoom","选中放大","%",104,124,112],
  use: text("Core everyday product UI.", "高频日常产品界面。"),
  avoid: text("Long prose.", "长段正文。"),
});
export const fileUploadRingCase = study({
  id: "CRAFT-315",
  slug: "file-upload-ring",
  category: "feedback",
  title: text("Upload Progress Ring", "上传圆环进度"),
  hint: text("Fill ring from 0 to 100%", "点击模拟文件上传圆环进度"),
  task: text("Fill ring from 0 to 100%.", "点击模拟文件上传圆环进度。"),
  how: text("Smooth micro-interaction with clear state transition.", "流畅状态微交互，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["speed","Upload speed","上传速度","%",60,180,100],
  use: text("Core everyday product UI.", "高频日常产品界面。"),
  avoid: text("Long prose.", "长段正文。"),
});
export const pricingCycleFlipCase = study({
  id: "CRAFT-316",
  slug: "pricing-cycle-flip",
  category: "control",
  title: text("Pricing Cycle Toggle", "月付年付切换"),
  hint: text("Switch monthly/annual with savings", "切换月付年付平滑滚动价格"),
  task: text("Switch monthly/annual with savings.", "切换月付年付平滑滚动价格。"),
  how: text("Smooth micro-interaction with clear state transition.", "流畅状态微交互，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["depth","Card flip","切换幅度","",6,24,14],
  use: text("Core everyday product UI.", "高频日常产品界面。"),
  avoid: text("Long prose.", "长段正文。"),
});
export const themeSunMoonMorphCase = study({
  id: "CRAFT-317",
  slug: "theme-sun-moon-morph",
  category: "control",
  title: text("Sun Moon Switch", "昼夜主题开关"),
  hint: text("Morph sun rays into crescent moon", "点击将太阳平滑过渡为弯月"),
  task: text("Morph sun rays into crescent moon.", "点击将太阳平滑过渡为弯月。"),
  how: text("Smooth micro-interaction with clear state transition.", "流畅状态微交互，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["angle","Spin angle","旋转角度","°",90,360,180],
  use: text("Core everyday product UI.", "高频日常产品界面。"),
  avoid: text("Long prose.", "长段正文。"),
});
export const notificationBellRingCase = study({
  id: "CRAFT-318",
  slug: "notification-bell-ring",
  category: "feedback",
  title: text("Bell Swing Alert", "铃铛轻摇提醒"),
  hint: text("Swing bell on new notification", "点击触发铃铛钟摆轻摇提醒"),
  task: text("Swing bell on new notification.", "点击触发铃铛钟摆轻摇提醒。"),
  how: text("Smooth micro-interaction with clear state transition.", "流畅状态微交互，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["angle","Swing angle","摇摆角度","°",10,32,20],
  use: text("Core everyday product UI.", "高频日常产品界面。"),
  avoid: text("Long prose.", "长段正文。"),
});
export const downloadArrowTrayCase = study({
  id: "CRAFT-319",
  slug: "download-arrow-tray",
  category: "feedback",
  title: text("Download Tray Drop", "下载落入托盘"),
  hint: text("Drop arrow into tray to confirm", "点击箭头落入托盘并亮起完成态"),
  task: text("Drop arrow into tray to confirm.", "点击箭头落入托盘并亮起完成态。"),
  how: text("Smooth micro-interaction with clear state transition.", "流畅状态微交互，完整支持减少动态效果偏好。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["travel","Drop distance","下落行程","",8,24,16],
  use: text("Core everyday product UI.", "高频日常产品界面。"),
  avoid: text("Long prose.", "长段正文。"),
});
export const cardPeekFanCase = study({
  id: "CRAFT-320",
  slug: "card-peek-fan",
  category: "nav",
  title: text("Card Peek Fan", "卡组微扇预览"),
  hint: text("Fan stacked cards horizontally", "展开重叠卡组预览内容"),
  task: text("Fan stacked cards horizontally.", "展开重叠卡组预览内容。"),
  how: text("Smooth spring-damped transition.", "阻尼弹性过渡并支持减少动态效果。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["spread","Fan spread","扇展间距","",10,30,18],
  use: text("Dashboards and card layouts.", "看板、卡片与数据可视化。"),
  avoid: text("Plain static copy.", "纯静态说明文字。"),
});
export const drawerSheetDetentCase = study({
  id: "CRAFT-321",
  slug: "drawer-sheet-detent",
  category: "nav",
  title: text("Sheet Detent Snap", "抽屉三档吸附"),
  hint: text("Snap sheet between 3 heights", "点击切换抽屉三档停靠高度"),
  task: text("Snap sheet between 3 heights.", "点击切换抽屉三档停靠高度。"),
  how: text("Smooth spring-damped transition.", "阻尼弹性过渡并支持减少动态效果。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["pull","Sheet lift","抬升幅度","",20,80,50],
  use: text("Dashboards and card layouts.", "看板、卡片与数据可视化。"),
  avoid: text("Plain static copy.", "纯静态说明文字。"),
});
export const sparklineHoverDotCase = study({
  id: "CRAFT-322",
  slug: "sparkline-hover-dot",
  category: "feedback",
  title: text("Sparkline Cursor", "迷你折线探点"),
  hint: text("Step highlighted point on line", "点击沿折线滑动高亮数据点"),
  task: text("Step highlighted point on line.", "点击沿折线滑动高亮数据点。"),
  how: text("Smooth spring-damped transition.", "阻尼弹性过渡并支持减少动态效果。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["radius","Dot size","圆点大小","",3,10,5],
  use: text("Dashboards and card layouts.", "看板、卡片与数据可视化。"),
  avoid: text("Plain static copy.", "纯静态说明文字。"),
});
export const donutSegmentFocusCase = study({
  id: "CRAFT-323",
  slug: "donut-segment-focus",
  category: "feedback",
  title: text("Donut Ring Focus", "环形图聚焦"),
  hint: text("Focus segment to thicken stroke", "切换扇区加粗高亮占比"),
  task: text("Focus segment to thicken stroke.", "切换扇区加粗高亮占比。"),
  how: text("Smooth spring-damped transition.", "阻尼弹性过渡并支持减少动态效果。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["lift","Stroke boost","加粗幅度","",2,10,6],
  use: text("Dashboards and card layouts.", "看板、卡片与数据可视化。"),
  avoid: text("Plain static copy.", "纯静态说明文字。"),
});
export const heatmapCellWaveCase = study({
  id: "CRAFT-324",
  slug: "heatmap-cell-wave",
  category: "media",
  title: text("Heatmap Wave", "热力图涟漪"),
  hint: text("Trigger diagonal intensity wave", "点击触发对角线热力密度波"),
  task: text("Trigger diagonal intensity wave.", "点击触发对角线热力密度波。"),
  how: text("Smooth spring-damped transition.", "阻尼弹性过渡并支持减少动态效果。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["stagger","Cell stagger","错峰间隔","ms",12,60,28],
  use: text("Dashboards and card layouts.", "看板、卡片与数据可视化。"),
  avoid: text("Plain static copy.", "纯静态说明文字。"),
});
export const timelineMilestoneRailCase = study({
  id: "CRAFT-325",
  slug: "timeline-milestone-rail",
  category: "nav",
  title: text("Milestone Rail", "里程碑轨道"),
  hint: text("Glide vermilion marker across steps", "平滑推进里程碑进度标点"),
  task: text("Glide vermilion marker across steps.", "平滑推进里程碑进度标点。"),
  how: text("Smooth spring-damped transition.", "阻尼弹性过渡并支持减少动态效果。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["travel","Step span","步进跨度","",10,30,20],
  use: text("Dashboards and card layouts.", "看板、卡片与数据可视化。"),
  avoid: text("Plain static copy.", "纯静态说明文字。"),
});
export const splitCompareBarsCase = study({
  id: "CRAFT-326",
  slug: "split-compare-bars",
  category: "feedback",
  title: text("Split Compare Bar", "双向对比条"),
  hint: text("Swap A vs B distribution", "平滑切换双方占比分布"),
  task: text("Swap A vs B distribution.", "平滑切换双方占比分布。"),
  how: text("Smooth spring-damped transition.", "阻尼弹性过渡并支持减少动态效果。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["width","Initial split","初始占比","%",20,80,62],
  use: text("Dashboards and card layouts.", "看板、卡片与数据可视化。"),
  avoid: text("Plain static copy.", "纯静态说明文字。"),
});
export const masonryFilterReflowCase = study({
  id: "CRAFT-327",
  slug: "masonry-filter-reflow",
  category: "nav",
  title: text("Bento Filter Reflow", "瀑布筛选重排"),
  hint: text("Filter colored tiles cleanly", "切换类别平滑弱化非匹配块"),
  task: text("Filter colored tiles cleanly.", "切换类别平滑弱化非匹配块。"),
  how: text("Smooth spring-damped transition.", "阻尼弹性过渡并支持减少动态效果。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["gap","Grid gap","格子间距","",1,6,2],
  use: text("Dashboards and card layouts.", "看板、卡片与数据可视化。"),
  avoid: text("Plain static copy.", "纯静态说明文字。"),
});
export const carouselDotMorphCase = study({
  id: "CRAFT-328",
  slug: "carousel-dot-morph",
  category: "nav",
  title: text("Carousel Pill Dots", "轮播胶囊指示"),
  hint: text("Stretch active dot into pill", "当前指示点弹性拉长为胶囊"),
  task: text("Stretch active dot into pill.", "当前指示点弹性拉长为胶囊。"),
  how: text("Smooth spring-damped transition.", "阻尼弹性过渡并支持减少动态效果。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["width","Pill width","胶囊宽度","",10,24,16],
  use: text("Dashboards and card layouts.", "看板、卡片与数据可视化。"),
  avoid: text("Plain static copy.", "纯静态说明文字。"),
});
export const tooltipArrowSlideCase = study({
  id: "CRAFT-329",
  slug: "tooltip-arrow-slide",
  category: "feedback",
  title: text("Sliding Tooltip", "滑移气泡提示"),
  hint: text("Glide single tooltip across items", "单个气泡在按钮间平滑滑移"),
  task: text("Glide single tooltip across items.", "单个气泡在按钮间平滑滑移。"),
  how: text("Smooth spring-damped transition.", "阻尼弹性过渡并支持减少动态效果。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 320,
  second: ["travel","Slide gap","滑移距离","",12,32,20],
  use: text("Dashboards and card layouts.", "看板、卡片与数据可视化。"),
  avoid: text("Plain static copy.", "纯静态说明文字。"),
});
export const pendulumCradleBallsCase = study({
  id: "CRAFT-330",
  slug: "pendulum-cradle-balls",
  category: "media",
  title: text("Newton Cradle", "牛顿摆球"),
  hint: text("Swing end sphere to transfer", "点击摆动端球传递动量"),
  task: text("Swing end sphere to transfer.", "点击摆动端球传递动量。"),
  how: text("Playful physical motion with crisp easing.", "生动物理动效与利落回弹曲线。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 360,
  second: ["angle","Swing angle","摆角","°",12,42,28],
  use: text("Delightful feedback and micro-narratives.", "富有温度的反馈与微叙事。"),
  avoid: text("Dense tables.", "密集报表。"),
});
export const waterRippleRingCase = study({
  id: "CRAFT-331",
  slug: "water-ripple-ring",
  category: "feedback",
  title: text("Water Ripple Rings", "水面涟漪"),
  hint: text("Tap surface for expanding rings", "点击水面扩散同心涟漪波"),
  task: text("Tap surface for expanding rings.", "点击水面扩散同心涟漪波。"),
  how: text("Playful physical motion with crisp easing.", "生动物理动效与利落回弹曲线。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 360,
  second: ["scale","Ripple reach","扩散范围","%",120,240,180],
  use: text("Delightful feedback and micro-narratives.", "富有温度的反馈与微叙事。"),
  avoid: text("Dense tables.", "密集报表。"),
});
export const elevatorFloorRollCase = study({
  id: "CRAFT-332",
  slug: "elevator-floor-roll",
  category: "nav",
  title: text("Elevator Floor Roll", "电梯楼层滚牌"),
  hint: text("Roll smoothly to chosen floor", "点击楼层号平滑滚动切层"),
  task: text("Roll smoothly to chosen floor.", "点击楼层号平滑滚动切层。"),
  how: text("Playful physical motion with crisp easing.", "生动物理动效与利落回弹曲线。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 360,
  second: ["lift","Roll speed","滚动行程","",6,24,14],
  use: text("Delightful feedback and micro-narratives.", "富有温度的反馈与微叙事。"),
  avoid: text("Dense tables.", "密集报表。"),
});
export const trafficSignalCycleCase = study({
  id: "CRAFT-333",
  slug: "traffic-signal-cycle",
  category: "feedback",
  title: text("Signal Lamp Cycle", "信号灯切换"),
  hint: text("Cycle Stop / Ready / Go glow", "切换红黄绿状态灯与柔和光晕"),
  task: text("Cycle Stop / Ready / Go glow.", "切换红黄绿状态灯与柔和光晕。"),
  how: text("Playful physical motion with crisp easing.", "生动物理动效与利落回弹曲线。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 360,
  second: ["blur","Glow radius","光晕半径","px",8,28,18],
  use: text("Delightful feedback and micro-narratives.", "富有温度的反馈与微叙事。"),
  avoid: text("Dense tables.", "密集报表。"),
});
export const compassRoseTiltCase = study({
  id: "CRAFT-334",
  slug: "compass-rose-tilt",
  category: "media",
  title: text("3D Compass Rose", "倾斜罗盘玫瑰"),
  hint: text("Tilt dial in 3D with pointer", "移动指针倾斜立体罗盘盘面"),
  task: text("Tilt dial in 3D with pointer.", "移动指针倾斜立体罗盘盘面。"),
  how: text("Playful physical motion with crisp easing.", "生动物理动效与利落回弹曲线。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 360,
  second: ["tilt","Max tilt","最大倾角","°",8,28,18],
  use: text("Delightful feedback and micro-narratives.", "富有温度的反馈与微叙事。"),
  avoid: text("Dense tables.", "密集报表。"),
});
export const magnetPaperclipsPullCase = study({
  id: "CRAFT-335",
  slug: "magnet-paperclips-pull",
  category: "feedback",
  title: text("Magnet Snap Pull", "磁铁吸引"),
  hint: text("Pull clips toward red magnet", "开启磁力吸附周围回形针"),
  task: text("Pull clips toward red magnet.", "开启磁力吸附周围回形针。"),
  how: text("Playful physical motion with crisp easing.", "生动物理动效与利落回弹曲线。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 360,
  second: ["pull","Magnet pull","吸引距离","",10,30,18],
  use: text("Delightful feedback and micro-narratives.", "富有温度的反馈与微叙事。"),
  avoid: text("Dense tables.", "密集报表。"),
});
export const dominoChainFallCase = study({
  id: "CRAFT-336",
  slug: "domino-chain-fall",
  category: "media",
  title: text("Domino Cascade", "多米诺骨牌"),
  hint: text("Topple 6 dominoes in sequence", "错峰推倒六块多米诺骨牌"),
  task: text("Topple 6 dominoes in sequence.", "错峰推倒六块多米诺骨牌。"),
  how: text("Playful physical motion with crisp easing.", "生动物理动效与利落回弹曲线。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 360,
  second: ["stagger","Fall stagger","错峰间隔","ms",30,120,65],
  use: text("Delightful feedback and micro-narratives.", "富有温度的反馈与微叙事。"),
  avoid: text("Dense tables.", "密集报表。"),
});
export const abacusBeadSlideCase = study({
  id: "CRAFT-337",
  slug: "abacus-bead-slide",
  category: "control",
  title: text("Abacus Bead Slide", "算盘拨珠"),
  hint: text("Slide beads along brass rod", "点击算珠沿横梁清脆拨动"),
  task: text("Slide beads along brass rod.", "点击算珠沿横梁清脆拨动。"),
  how: text("Playful physical motion with crisp easing.", "生动物理动效与利落回弹曲线。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 360,
  second: ["travel","Slide distance","拨动距离","",8,24,14],
  use: text("Delightful feedback and micro-narratives.", "富有温度的反馈与微叙事。"),
  avoid: text("Dense tables.", "密集报表。"),
});
export const prismBeamSplitCase = study({
  id: "CRAFT-338",
  slug: "prism-beam-split",
  category: "media",
  title: text("Prism Beam Split", "三棱镜分光"),
  hint: text("Toggle white beam into spectrum", "点击展开三棱镜红黄蓝光谱"),
  task: text("Toggle white beam into spectrum.", "点击展开三棱镜红黄蓝光谱。"),
  how: text("Playful physical motion with crisp easing.", "生动物理动效与利落回弹曲线。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 360,
  second: ["spread","Beam spread","光谱张角","°",10,30,18],
  use: text("Delightful feedback and micro-narratives.", "富有温度的反馈与微叙事。"),
  avoid: text("Dense tables.", "密集报表。"),
});
export const paperPlaneLaunchCase = study({
  id: "CRAFT-339",
  slug: "paper-plane-launch",
  category: "feedback",
  title: text("Paper Plane Send", "纸飞机发送"),
  hint: text("Launch paper plane on send", "点击发送纸飞机沿弧线飞出"),
  task: text("Launch paper plane on send.", "点击发送纸飞机沿弧线飞出。"),
  how: text("Playful physical motion with crisp easing.", "生动物理动效与利落回弹曲线。"),
  scenes: [["studio","Studio","浅色"],["dark","Dark","暗色"]],
  duration: 360,
  second: ["travel","Flight arc","飞行距离","",16,44,28],
  use: text("Delightful feedback and micro-narratives.", "富有温度的反馈与微叙事。"),
  avoid: text("Dense tables.", "密集报表。"),
});
export const metroMapPinCase = study({
  id: "CRAFT-340",
  slug: "metro-map-pin",
  category: "nav",
  title: text("Metro Transfer Pin", "地铁换乘站点"),
  hint: text("Tap a station to glide the train", "点击站名，列车沿线滑行抵达"),
  task: text("A vermilion train dot glides between Swiss metro stations with crisp arrival rings.", "朱红列车标记在站点间平滑滑行，抵达后展开换乘指示。"),
  how: text("Translate marker along fixed SVG coordinates with ease-out transition.", "按预设坐标平滑平移标记并联动站点高亮。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 420,
  second: ["travel","Arrival ring","抵达光圈","px",4,16,10],
  use: text("Step trackers and transit maps.", "路线进度与步骤指示。"),
  avoid: text("Dense unlabeled charts.", "高密度无标签图表。"),
});
export const apertureStopRingCase = study({
  id: "CRAFT-341",
  slug: "aperture-stop-ring",
  category: "media",
  title: text("Aperture Stop Ring", "光圈刻度拨环"),
  hint: text("Switch f-stops to close the iris", "切换光圈值观察孔径收拢"),
  task: text("A clean Swiss iris contracts smoothly across four classic photography f-stops.", "极简圆环光圈在四档经典值间平滑缩放并同步景深数字。"),
  how: text("Scale concentric aperture disc and animate ring stroke width.", "缩放孔径圆片并过渡刻度高亮。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 360,
  second: ["blur","Iris ease","收拢弹性","%",0,24,12],
  use: text("Camera and optical parameter pickers.", "摄影与光学参数切换。"),
  avoid: text("Text-only option menus.", "纯文字设置菜单。"),
});
export const typeSpecimenPairCase = study({
  id: "CRAFT-342",
  slug: "type-specimen-pair",
  category: "control",
  title: text("Type Specimen Pair", "字号对比试纸"),
  hint: text("Cycle editorial size presets", "切换三组字阶观察基线变化"),
  task: text("Swiss headline specimen smoothly shifts scale and tracking across three editorial presets.", "海报样张在三组字号与字距间平滑切换，直观感受呼吸感。"),
  how: text("Transition font-size and letter-spacing together on one baseline.", "同步过渡字号、字距与行高。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 340,
  second: ["ratio","Tracking","字距步长","px",0,8,3],
  use: text("Typography pickers and theme switchers.", "字体与排版预设切换。"),
  avoid: text("Dense tables.", "密集数据表。"),
});
export const envelopeWaxLiftCase = study({
  id: "CRAFT-343",
  slug: "envelope-wax-lift",
  category: "media",
  title: text("Envelope Wax Lift", "信封启封抽信"),
  hint: text("Tap the seal to open the envelope", "点击朱红封口掀开信封"),
  task: text("A minimalist envelope flap lifts smoothly as an editorial letter rises from inside.", "点击火漆封口后三角信盖上掀，内部信纸随之轻盈抽出。"),
  how: text("Combine flap rotateX transform with staggered letter translateY.", "信盖透视翻折配合信纸错峰上移。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 480,
  second: ["lift","Letter lift","信纸抽出","px",10,42,26],
  use: text("Welcome notes, invitations, and confirmation reveals.", "邀请函、贺卡与仪式感确认。"),
  avoid: text("High-frequency utility forms.", "高频后台表单。"),
});
export const compassRoseNorthCase = study({
  id: "CRAFT-344",
  slug: "compass-rose-north",
  category: "control",
  title: text("Compass Needle", "罗盘指针寻北"),
  hint: text("Pick a heading to swing the needle", "切换方位角感受阻尼寻北"),
  task: text("A dual-tone Swiss compass needle rotates smoothly with gentle overshoot to cardinal bearings.", "红白双色菱形磁针带轻度阻尼过冲指向四个主方位。"),
  how: text("Rotate needle group around center with spring cubic-bezier.", "绕圆心使用弹性曲线旋转磁针。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 520,
  second: ["overshoot","Needle spring","磁针过冲","%",0,30,15],
  use: text("Orientation widgets and map headers.", "地图朝向与指南针组件。"),
  avoid: text("Linear progress bars.", "线性进度条。"),
});
export const gridModuleSnapCase = study({
  id: "CRAFT-345",
  slug: "grid-module-snap",
  category: "nav",
  title: text("Grid Quadrant Snap", "网格象限吸附"),
  hint: text("Click any quadrant to snap the block", "点击任意象限吸附红色色块"),
  task: text("A vermilion Swiss module glides cleanly across four dotted reference quadrants.", "朱红模块在四个虚线参考象限间精准吸附飞跃。"),
  how: text("Map quadrant index to translate(x%, y%) inside a 2×2 CSS grid.", "将象限索引映射为二维百分比平移。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 360,
  second: ["pad","Gap","格间距","px",2,16,8],
  use: text("Layout pickers and PIP dock controls.", "布局与角落停靠选择。"),
  avoid: text("Long vertical lists.", "长纵向列表。"),
});
export const receiptPrintTearCase = study({
  id: "CRAFT-346",
  slug: "receipt-print-tear",
  category: "feedback",
  title: text("Thermal Receipt Feed", "热敏小票吐出"),
  hint: text("Tap to feed or tear the receipt", "点击打印吐出或撕下小票"),
  task: text("A crisp paper receipt feeds smoothly downward out of a minimalist black slot.", "白色热敏小票从黑色出纸口平滑向下吐出，再次点击撕下复位。"),
  how: text("Reveal receipt height and translateY inside an overflow-hidden slot.", "裁剪出纸口下方区域并平滑位移。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 460,
  second: ["feed","Paper feed","出纸行程","px",10,36,24],
  use: text("Order receipts and export confirmations.", "订单凭证与导出完成提示。"),
  avoid: text("Inline form errors.", "表单行内错误。"),
});
export const loupeZoomSlideCase = study({
  id: "CRAFT-347",
  slug: "loupe-zoom-slide",
  category: "media",
  title: text("Proof Zoom Steps", "校样比例推杆"),
  hint: text("Switch between 100%, 150% and 200%", "点击倍率在取景框内无损放大"),
  task: text("Grid-backed Swiss specimen zooms smoothly inside a fixed inspection frame.", "带坐标网格的排版样张在固定检查框内平滑切换三档倍率。"),
  how: text("Scale inner specimen container smoothly inside overflow-hidden viewport.", "裁剪视口内平滑过渡 transform: scale。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 360,
  second: ["scale","Max zoom","最大倍率","%",140,240,200],
  use: text("Image viewers and PDF proof tools.", "图片查看与设计校样。"),
  avoid: text("Full-page navigation.", "整页导航。"),
});
export const binderClipClampCase = study({
  id: "CRAFT-348",
  slug: "binder-clip-clamp",
  category: "control",
  title: text("Binder Clip Clamp", "长尾夹合拢"),
  hint: text("Tap to clamp or release the clip", "点击夹紧或松开长尾夹"),
  task: text("Twin wire handles fold flat against a black binder clip as the stack locks tight.", "点击后黑色金属长尾夹双翼平滑合拢，纸堆边缘同步压实。"),
  how: text("Rotate left/right handle divs around inner hinge origins.", "围绕铰链原点对称旋转双侧线框手柄。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 340,
  second: ["angle","Clamp angle","开合角度","deg",12,48,30],
  use: text("Lock/unlock toggles and draft pinning.", "锁定开关与文档固定。"),
  avoid: text("Silent background sync.", "静默后台同步。"),
});
export const colorChipFanCase = study({
  id: "CRAFT-349",
  slug: "color-chip-fan",
  category: "media",
  title: text("Swiss Swatch Fan", "色卡扇形展开"),
  hint: text("Click to fan out five Swiss swatches", "点击展开或合拢五张瑞士色卡"),
  task: text("Five authentic Swiss print swatches smoothly fan out from a shared bottom pivot.", "五张瑞士印刷色票围绕底部铆钉平滑扇形张开，点选突出色号。"),
  how: text("Rotate each swatch strip by centered index offset around bottom origin.", "按中心偏移角度绕底部原点旋转展开。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 420,
  second: ["spread","Fan spread","展开角度","deg",8,22,15],
  use: text("Theme and palette selectors.", "色板与主题预览选择器。"),
  avoid: text("Dense multi-row pickers.", "密集多行色盘。"),
});
export const vernierZeroSlideCase = study({
  id: "CRAFT-350",
  slug: "vernier-zero-slide",
  category: "control",
  title: text("Vernier Zero Slide", "游标零点对齐"),
  hint: text("Step the vernier scale across ticks", "点击档位滑动红线游标精准读数"),
  task: text("A Swiss vernier hairline glides crisply across evenly spaced millimeter graduations.", "细红游标线在等距毫米刻度间平滑滑行并锁定精确读数。"),
  how: text("Translate cursor indicator along a fixed tick grid with ease-out.", "按刻度索引等距平移游标指针。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 360,
  second: ["step","Tick gap","刻度间距","px",8,20,12],
  use: text("Precision measurement and scrubber UI.", "精密测量与时间轴读数。"),
  avoid: text("Binary toggles.", "二元开关。"),
});
export const metronomeArmTickCase = study({
  id: "CRAFT-351",
  slug: "metronome-arm-tick",
  category: "media",
  title: text("Metronome Arm", "机械节拍摆臂"),
  hint: text("Tap to swing the pendulum arm", "点击切换左右节拍摆动"),
  task: text("A minimalist brass-weight metronome arm swings symmetrically with a crisp red beat weight.", "极简节拍器摆臂围绕底部原点对称摆动，红色配重标识拍点。"),
  how: text("Rotate arm element around bottom pivot with cubic-bezier easing.", "绕底部轴心对称旋转摆臂。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 420,
  second: ["angle","Swing angle","摆幅角度","deg",12,34,24],
  use: text("Tempo controls and rhythmic indicators.", "节奏控制与音频节拍指示。"),
  avoid: text("Text paragraphs.", "长文本段落。"),
});
export const typeKerningPairCase = study({
  id: "CRAFT-352",
  slug: "type-kerning-pair",
  category: "control",
  title: text("Kerning Pair Tune", "字符字偶距微调"),
  hint: text("Adjust optical spacing between A and V", "切换松紧三档观察 A V 光学间距"),
  task: text("Classic AV kerning pair smoothly slides horizontally with a live negative-tracking readout.", "经典 AV 字母对在三档字偶距间平滑微调并显示实时间距数值。"),
  how: text("Transition horizontal translateX on the trailing glyph.", "对右侧字符应用平滑水平位移。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 320,
  second: ["shift","Kern shift","字偶位移","px",0,14,6],
  use: text("Font editors and type inspector panels.", "字体工具与排版检查器。"),
  avoid: text("Long prose.", "长篇正文。"),
});
export const ledgerTabFlipCase = study({
  id: "CRAFT-353",
  slug: "ledger-tab-flip",
  category: "nav",
  title: text("Ledger Tab Flip", "账本索引翻页"),
  hint: text("Switch ledger tabs on the right edge", "点击右侧索引签切换账页"),
  task: text("Three stepped Swiss ledger tabs reveal crisp page headers smoothly.", "三枚阶梯索引签切换对应页签，纸面内容平滑过渡。"),
  how: text("Swap active index tab state and animate inner content opacity/translateY.", "激活页签并平滑位移正文。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 320,
  second: ["rise","Page rise","页内位移","px",4,18,10],
  use: text("Archival notebooks and multi-tab cards.", "档案笔记本与标签页。"),
  avoid: text("Deeply nested settings.", "深层嵌套设置。"),
});
export const gaugePressureBarCase = study({
  id: "CRAFT-354",
  slug: "gauge-pressure-bar",
  category: "feedback",
  title: text("Pressure Gauge Bar", "气压红线仪表"),
  hint: text("Tap levels to test the redline alert", "切换压力档位观察红线预警"),
  task: text("A clean horizontal bar meter shifts cleanly from neutral ink into vermilion past redline.", "极简水平气压表在安全档与红线预警档间平滑填充并切换警示色。"),
  how: text("Transition fill width and background color at threshold.", "按阈值过渡进度条宽度与警示色。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 360,
  second: ["limit","Redline","红线阈值","%",60,90,75],
  use: text("Quota meters and system health bars.", "配额仪表与系统负载条。"),
  avoid: text("Unbounded counters.", "无上限计数器。"),
});
export const slideProjectorTrayCase = study({
  id: "CRAFT-355",
  slug: "slide-projector-tray",
  category: "media",
  title: text("Projector Slide Tray", "幻灯片卡槽推进"),
  hint: text("Advance numbered slides smoothly", "点击推进下一张编号幻灯片"),
  task: text("Three numbered Swiss projection slides translate horizontally inside a crisp carousel slot.", "三张编号胶片在固定投影窗内平滑横移切换。"),
  how: text("Translate slide strip by index * -100% inside overflow-hidden frame.", "裁剪视口内按索引百分比横移片轨。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 380,
  second: ["travel","Slot edge","框边留白","px",2,12,6],
  use: text("Story decks and photo carousels.", "图集轮播与幻灯片放映。"),
  avoid: text("Complex data tables.", "复杂数据表。"),
});
export const inkRollerCoatCase = study({
  id: "CRAFT-356",
  slug: "ink-roller-coat",
  category: "media",
  title: text("Ink Roller Reveal", "油墨滚筒显字"),
  hint: text("Tap to roll vermilion ink across the plate", "点击滚筒平涂显出白色字样"),
  task: text("A horizontal vermilion ink pass sweeps smoothly across a white plate to reveal crisp typography.", "朱红油墨层从左向右平滑滚涂，显露出对比鲜明的白色字样。"),
  how: text("Animate clip-path inset(0 X% 0 0) on the overlaid red plate.", "对覆盖层执行水平 clip-path 裁切展开。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 500,
  second: ["sweep","Roller ease","滚涂阻尼","%",0,30,12],
  use: text("Banner reveals and headline emphasis.", "刊头揭示与强调动效。"),
  avoid: text("Inline reading body.", "长篇正文阅读。"),
});
export const dialSafeTumblerCase = study({
  id: "CRAFT-357",
  slug: "dial-safe-tumbler",
  category: "control",
  title: text("Safe Dial Tumbler", "密码拨盘刻度"),
  hint: text("Click to step the combination dial", "点击旋转拨盘对齐红色顶针"),
  task: text("A dark machined combination dial clicks smoothly in 45° increments toward the red index.", "黑色金属感密码拨盘按 45° 步进顺滑旋转并与顶部红线对齐。"),
  how: text("Increment cumulative rotation angle so the dial never rewinds awkwardly.", "累加旋转角度防止跨圈倒转。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 340,
  second: ["deg","Step angle","步进角","deg",30,90,45],
  use: text("Combination locks and step dials.", "密码拨盘与档位旋钮。"),
  avoid: text("Text inputs.", "纯文本输入。"),
});
export const rulerCmInchFlipCase = study({
  id: "CRAFT-358",
  slug: "ruler-cm-inch-flip",
  category: "control",
  title: text("Metric / Imperial Ruler", "厘米英寸双面尺"),
  hint: text("Tap to flip between cm and inch", "点击在厘米与英寸刻度间切换"),
  task: text("A clean Swiss ruler toggles smoothly between metric centimeters and imperial inches.", "双单位标尺在厘米与英寸间平滑切换，同步更新刻度密度与单位。"),
  how: text("Swap tick density and fade unit readout with subtle vertical shift.", "切换刻度密度并平滑过渡单位标识。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 340,
  second: ["ticks","Density","刻度密度","px",4,12,8],
  use: text("Unit switchers in design and engineering apps.", "工程与设计软件单位切换。"),
  avoid: text("Marketing headlines.", "营销大标题。"),
});
export const filmFrameCounterCase = study({
  id: "CRAFT-359",
  slug: "film-frame-counter",
  category: "feedback",
  title: text("Film Frame Counter", "胶卷过片计数器"),
  hint: text("Click advance to roll to the next frame", "点击过片推进圆形计数窗"),
  task: text("A circular vintage camera frame counter advances cleanly from frame 01 through 36.", "仿旁轴相机圆形取景窗，点击过片逐帧平滑滚动计数。"),
  how: text("Translate stacked frame numbers inside a clipped circular window.", "在圆形裁剪窗内平滑位移帧号序列。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 280,
  second: ["max","Roll size","胶卷张数","f",12,36,36],
  use: text("Pagination counters and steppers.", "分页计数与步进器。"),
  avoid: text("Dense numeric tables.", "密集数字表格。"),
});
