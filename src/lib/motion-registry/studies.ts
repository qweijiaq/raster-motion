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
      // Only rewrite parameter defaults. JSX sizes and unrelated local
      // constants (for example an SVG width) must survive a code copy.
      const defaults: Record<string, unknown> = { lang, sceneId, ...params };
      return source.replace(
        /(function \w+Demo\(\{)([\s\S]*?)(\}\s*:)/,
        (_, head, values: string, end) =>
          head +
          values.replace(/(\w+)\s*=\s*("[^"]+"|-?\d+(?:\.\d+)?)/g, (pair, k) =>
            Object.hasOwn(defaults, k)
              ? k + " = " + JSON.stringify(defaults[k])
              : pair,
          ) +
          end,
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
  hint: text(
    "Hover tabs to peek, click to pull forward",
    "悬停探出，点击抽到最前",
  ),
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
  hint: text(
    "Press and hold to confirm, release to cancel",
    "长按蓄力确认，提前松手回弹",
  ),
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
  hint: text(
    "Drag vertically and pull past 0% or 100%",
    "上下拖动，越界拉出阻尼弹性",
  ),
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
  hint: text(
    "Step or jump to flip both halves",
    "增减或跳转，感受机械双瓣翻牌",
  ),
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
  hint: text(
    "Drag vertically, scroll, or pick a stop",
    "上下拖动、滚轮或点击档位",
  ),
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
  hint: text(
    "Hover for sheen, drag up to peel off",
    "悬停扫光，上拖揭开看底标",
  ),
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
  hint: text(
    "Press, drag, or click to stretch and snap",
    "按住拉伸、拖动或点击切换",
  ),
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
  use: text(
    "Primary binary settings and hardware-style switches.",
    "关键开关与硬件拟物切换。",
  ),
  avoid: text(
    "Compact dense table rows with tiny checkboxes.",
    "空间极小的密集表格勾选。",
  ),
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
  use: text(
    "Floating quick-create actions and compact mobile toolbars.",
    "悬浮新建入口与移动端快捷栏。",
  ),
  avoid: text(
    "Menus with more than 4–5 secondary actions.",
    "超过 5 项的复杂二级菜单。",
  ),
});
export const scrubberBarCase = study({
  id: "CRAFT-17",
  slug: "scrubber-bar",
  category: "control",
  title: text("Precision Scrubber", "精密时间轴"),
  hint: text(
    "Drag sideways; pull down for 0.25x fine control",
    "左右拖动，下拉切至 0.25× 微调",
  ),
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
  use: text(
    "Audio/video timelines and precision range seeking.",
    "音视频播放进度与精确拖动定位。",
  ),
  avoid: text(
    "Discrete step selectors with only 3–4 choices.",
    "只有少数离散档位的选择器。",
  ),
});
export const pinPadCase = study({
  id: "CRAFT-18",
  slug: "pin-pad",
  category: "feedback",
  title: text("Tactile PIN Pad", "触感数字锁"),
  hint: text(
    "Enter 2026 to unlock, or wrong code to shake",
    "输入 2026 解锁，输错触发抖动",
  ),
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
  use: text(
    "Short verification codes and lock-screen style confirmation.",
    "短口令验证与锁屏式确认。",
  ),
  avoid: text(
    "Long alphanumeric password entry.",
    "需要完整键盘输入的复杂密码。",
  ),
});
export const colorSwatchFanCase = study({
  id: "CRAFT-19",
  slug: "color-swatch-fan",
  category: "media",
  title: text("Color Swatch Fan", "色卡展开扇"),
  hint: text(
    "Click blades to inspect, or toggle fold",
    "点击色片抬起，或折叠收起",
  ),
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
  use: text(
    "Theme pickers, material swatches, and brand palettes.",
    "主题配色选择、材质色板与品牌色展示。",
  ),
  avoid: text(
    "Color pickers requiring arbitrary hex spectrum selection.",
    "需要任意拾取百万色的专业调色板。",
  ),
});
export const magneticButtonCase = study({
  id: "CRAFT-20",
  slug: "magnetic-button",
  category: "control",
  title: text("Magnetic CTA", "磁吸按钮"),
  hint: text(
    "Move cursor inside the dashed ring",
    "在虚线圈内移动感受磁吸偏移",
  ),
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
  use: text(
    "Hero CTAs and signature landing page actions.",
    "首屏主按钮与品牌展示型行动入口。",
  ),
  avoid: text(
    "Form submit buttons stacked in tight toolbars.",
    "密集工具栏内连续排列的普通按钮。",
  ),
});
export const toastStackCase = study({
  id: "CRAFT-21",
  slug: "toast-stack",
  category: "feedback",
  title: text("Stacked Toasts", "层叠通知栈"),
  hint: text(
    "Hover or tap to fan out notifications",
    "悬停或点击将堆叠通知扇形展开",
  ),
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
  use: text(
    "Transient save confirmations and stacked background events.",
    "保存提示、导出完成等非阻塞通知。",
  ),
  avoid: text(
    "Critical blocking errors requiring immediate reading.",
    "需要用户立刻阻断处理的严重报错。",
  ),
});
export const stepperRollerCase = study({
  id: "CRAFT-22",
  slug: "stepper-roller",
  category: "control",
  title: text("Odometer Stepper", "滚轮步进器"),
  hint: text(
    "Step through 0–9 and bump the edges",
    "增减滚动数字，到边界轻撞回弹",
  ),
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
  use: text(
    "Quantity selectors, seat counts, and short bounded ranges.",
    "数量增减、人数选择与短区间步进。",
  ),
  avoid: text(
    "Arbitrary large numbers like prices or zip codes.",
    "需要直接键入的大数字输入。",
  ),
});
export const accordionSheetsCase = study({
  id: "CRAFT-23",
  slug: "accordion-sheets",
  category: "nav",
  title: text("Elevated Accordion", "浮起折叠板"),
  hint: text(
    "Open a sheet to lift it above siblings",
    "展开任意条目感受轻抬与让位",
  ),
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
  use: text(
    "FAQs, progressive settings disclosure, and spec sheets.",
    "FAQ、渐进式设置披露与参数说明。",
  ),
  avoid: text(
    "Deeply nested multi-level accordion trees.",
    "超过两层的复杂嵌套折叠。",
  ),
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
  use: text(
    "Feature showcases, membership passes, and hero cards.",
    "核心特性卡片、电子凭证与展示封面。",
  ),
  avoid: text(
    "Dense reading paragraphs where glare hurts legibility.",
    "大段长文阅读卡片。",
  ),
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
  use: text(
    "High-stakes publish, payout, or destructive reset actions.",
    "高风险发布、打款或重置操作。",
  ),
  avoid: text(
    "Frequent routine actions needing one-tap speed.",
    "需要单次快速点击的日常高频动作。",
  ),
});
export const elasticDrawerCase = study({
  id: "CRAFT-26",
  slug: "elastic-drawer",
  category: "nav",
  title: text("Layered Sheet", "景深抽屉"),
  hint: text(
    "Open the bottom sheet to recede the view",
    "拉出抽屉观察底层画布缩退",
  ),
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
  use: text(
    "Mobile modals, secondary editors, and contextual sheets.",
    "移动端半屏弹窗与上下文操作面板。",
  ),
  avoid: text(
    "Tiny inline popovers or single-line tooltips.",
    "简单的轻量气泡提示。",
  ),
});
export const gaugeMeterCase = study({
  id: "CRAFT-27",
  slug: "gauge-meter",
  category: "feedback",
  title: text("Needle Gauge", "阻尼仪表"),
  hint: text(
    "Switch presets to watch needle overshoot",
    "切换档位看指针过冲落定",
  ),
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
  use: text(
    "Capacity indicators, score meters, and system load dials.",
    "负载指示、评分仪表与进度总览。",
  ),
  avoid: text(
    "Comparing many metrics side by side in a table.",
    "需要密集横向对比多组数值的表格。",
  ),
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
  use: text(
    "Invitations, gift reveals, and memorable message moments.",
    "邀请函、礼卡揭晓与仪式感通知。",
  ),
  avoid: text(
    "Standard enterprise inbox row actions.",
    "高频办公邮件列表中的日常操作。",
  ),
});
export const keycapPressCase = study({
  id: "CRAFT-29",
  slug: "keycap-press",
  category: "control",
  title: text("Mechanical Keycaps", "机械键帽"),
  hint: text(
    "Press keys to feel bottom-out travel",
    "按下键帽感受触底行程与回弹",
  ),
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
  use: text(
    "Command-palette hints, keyboard tutorials, and shortcut demos.",
    "快捷键教学、命令面板提示与交互演示。",
  ),
  avoid: text(
    "Replacing regular accessible text links or forms.",
    "替代常规表单按钮或文本链接。",
  ),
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
  use: text(
    "Lightweight sync indicators and stateful progress badges.",
    "轻量同步状态与任务完成过渡。",
  ),
  avoid: text(
    "Long downloads where users need exact percentage ETAs.",
    "需要精确百分比与剩余时间的大文件下载。",
  ),
});
export const tactileSelectCase = study({
  id: "CRAFT-31",
  slug: "tactile-select",
  category: "control",
  title: text("Gliding Select", "丝滑下拉框"),
  hint: text(
    "Open menu and glide across options",
    "展开菜单并划过选项感受高亮跟随",
  ),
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
  use: text(
    "Compact single-choice dropdowns and timezone/locale pickers.",
    "轻量单选菜单与城市/时区选择器。",
  ),
  avoid: text(
    "Very long lists exceeding 20 items without search.",
    "超过 20 项且无搜索能力的长列表。",
  ),
});
export const curtainCompareCase = study({
  id: "CRAFT-32",
  slug: "curtain-compare",
  category: "media",
  title: text("Poster Curtain", "同位擦看"),
  hint: text(
    "Drag the center handle or tap a preset",
    "拖动中线或点击预设百分比对比",
  ),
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
  use: text(
    "Before/after design comparisons, photo retouching, and dark/light previews.",
    "前后对比、修图对照与线稿/成品展示。",
  ),
  avoid: text(
    "Images with different aspect ratios or misaligned subjects.",
    "构图未对齐或尺寸比例不同的两张图。",
  ),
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
  use: text(
    "Voice notes, podcasts, and compact media scrubbers.",
    "语音备忘录、播客与轻量音频播放器。",
  ),
  avoid: text(
    "Silent static lists without time-based playback.",
    "不包含时间轴播放的静态条目。",
  ),
});
export const avatarFanCase = study({
  id: "CRAFT-34",
  slug: "avatar-fan",
  category: "control",
  title: text("Parting Avatars", "叠层头像扇"),
  hint: text(
    "Hover or click any avatar to part the stack",
    "悬停或点击头像感受两侧让位",
  ),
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
  use: text(
    "Collaborator stacks, reviewers, and team credits.",
    "协作者头像组、评审成员与团队署名。",
  ),
  avoid: text(
    "Large directories needing full names visible simultaneously.",
    "需要同时看清所有人全名的通讯录。",
  ),
});
export const bookCoverOpenCase = study({
  id: "CRAFT-35",
  slug: "book-cover-open",
  category: "media",
  title: text("Cloth Monograph", "精装书封"),
  hint: text(
    "Hover to peek, click to open the spread",
    "悬停轻掀，点击翻开精装书封",
  ),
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
  use: text(
    "Book previews, case studies, and digital publications.",
    "电子刊物、画册封面与作品集入口。",
  ),
  avoid: text(
    "Utilitarian document lists where instant text scanning wins.",
    "追求极速扫码浏览的后台文档列表。",
  ),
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
  use: text(
    "Card metadata rows and filter bars with variable tag counts.",
    "卡片元数据行与多标签筛选栏。",
  ),
  avoid: text(
    "Critical status badges that must never be hidden.",
    "绝不能隐藏的关键状态告警标签。",
  ),
});
export const passwordShutterCase = study({
  id: "CRAFT-37",
  slug: "password-shutter",
  category: "control",
  title: text("Shutter Token", "百叶密码显隐"),
  hint: text(
    "Toggle the eye button to sweep reveal",
    "点击眼睛按钮逐字百叶揭示",
  ),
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
  use: text(
    "API keys, verification tokens, and password inputs.",
    "API 密钥、卡号令牌与密码输入框。",
  ),
  avoid: text(
    "Non-sensitive text fields that are always visible.",
    "本身无需遮蔽的普通文本字段。",
  ),
});
export const floatingConfirmCase = study({
  id: "CRAFT-38",
  slug: "floating-confirm",
  category: "feedback",
  title: text("Frosted Confirm", "毛玻璃确认框"),
  hint: text(
    "Trigger the dialog and try cancel or undo",
    "打开弹窗体验景深退让与撤销",
  ),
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
  use: text(
    "Destructive or state-changing confirmations needing brief pause.",
    "归档、删除等需要短暂停顿确认的操作。",
  ),
  avoid: text(
    "Routine saves or reversible lightweight toggles.",
    "日常高频保存或可瞬间撤回的轻量开关。",
  ),
});
export const metricBarsCase = study({
  id: "CRAFT-39",
  slug: "metric-bars",
  category: "media",
  title: text("Staggered Bars", "韵律柱状图"),
  hint: text(
    "Switch weeks or hover individual bars",
    "切换周次或划过单柱高亮读数",
  ),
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
  use: text(
    "Weekly activity snapshots, reading stats, and compact dashboards.",
    "周活跃概览、阅读统计与轻量看板。",
  ),
  avoid: text(
    "Dense multi-series financial charts requiring dual axes.",
    "需要双坐标轴与密集对比的专业金融图表。",
  ),
});
export const splitPaneDragCase = study({
  id: "CRAFT-40",
  slug: "split-pane-drag",
  category: "nav",
  title: text("Magnetic Split", "磁吸分栏"),
  hint: text(
    "Drag the divider or collapse the rail",
    "拖动中缝感受磁吸档位或一键收起",
  ),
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
  use: text(
    "Documentation sidebars, split editors, and inspector panels.",
    "文档侧栏、双栏编辑器与属性面板。",
  ),
  avoid: text(
    "Narrow mobile viewports where stacked navigation fits better.",
    "更适合上下堆叠或抽屉导航的窄屏设备。",
  ),
});
const ldScenes: [string, string, string][] = [
  ["light", "Porcelain", "瓷白浅色"],
  ["dark", "Obsidian", "曜黑深色"],
];
export const undoListGlideCase = study({
  id: "CRAFT-41",
  slug: "undo-list-glide",
  category: "feedback",
  title: text("Glide Undo List", "滑移撤销列表"),
  hint: text("Remove a row and restore it", "移走条目感受收拢与撤销浮出"),
  task: text(
    "Rows collapse smoothly on delete while a floating undo pill restores them in place.",
    "删除时行高平滑收起，底部浮出撤销胶囊可原位恢复。",
  ),
  how: text(
    "Collapse deleted rows with grid-template-rows and lift the undo pill.",
    "用 grid-template-rows 收拢高度并上浮撤销胶囊。",
  ),
  scenes: ldScenes,
  duration: 360,
  second: ["lift", "Toast lift", "浮出位移", "px", 2, 18, 8],
  use: text("Deletable lists and queues.", "支持撤销的可删列表。"),
  avoid: text("Irreversible batch purges.", "不可恢复的批量清空。"),
});
export const breadcrumbTrailCase = study({
  id: "CRAFT-42",
  slug: "breadcrumb-trail",
  category: "nav",
  title: text("Directional Trail", "方向感面包屑"),
  hint: text("Step deeper or jump back up", "深入或返回感受方向滑入"),
  task: text(
    "Titles enter from the direction of navigation across directory levels.",
    "切换目录层级时标题沿前进或后退方向平滑进入。",
  ),
  how: text(
    "Slide new level content by navigation sign.",
    "按导航方向符号偏移新层级标题。",
  ),
  scenes: ldScenes,
  duration: 320,
  second: ["travel", "Slide offset", "滑动位移", "px", 8, 28, 16],
  use: text("Nested folders and docs.", "多层目录与文档导航。"),
  avoid: text("Flat single-level tabs.", "扁平单层切换。"),
});
export const radioDetentCase = study({
  id: "CRAFT-43",
  slug: "radio-detent",
  category: "control",
  title: text("Detent Radio", "弹性单选组"),
  hint: text(
    "Switch options to pop the red dot",
    "切换选项感受圆点过冲与底块跟随",
  ),
  task: text(
    "A shared sliding highlight tracks selection while the vermilion dot pops with spring overshoot.",
    "共享底块平滑滑向选中项，红点带过冲弹性弹出。",
  ),
  how: text(
    "Translate backdrop pill and scale dot with spring curve.",
    "平移高亮底块并按弹簧曲线缩放圆点。",
  ),
  scenes: ldScenes,
  duration: 300,
  second: ["overshoot", "Dot overshoot", "过冲弹性", "%", 0, 30, 16],
  use: text("Small mutually exclusive options.", "少量互斥参数选择。"),
  avoid: text("Long scrollable lists.", "超长滚动选项。"),
});
export const checkboxStrokeCase = study({
  id: "CRAFT-44",
  slug: "checkbox-stroke",
  category: "control",
  title: text("Ink Checklist", "笔画勾选单"),
  hint: text(
    "Toggle tasks to draw checkmarks",
    "勾选条目看路径绘制与进度条推进",
  ),
  task: text(
    "Checkmarks draw smoothly along SVG stroke paths while updating the top hairline bar.",
    "勾选框沿 SVG 路径顺滑落笔，同步推进顶部进度细线。",
  ),
  how: text(
    "Animate stroke-dashoffset from 1 to 0.",
    "过渡 stroke-dashoffset 完成勾画。",
  ),
  scenes: ldScenes,
  duration: 320,
  second: ["thickness", "Stroke width", "笔画粗细", "px", 1, 4, 2],
  use: text("Checklists and onboarding steps.", "任务清单与核对步骤。"),
  avoid: text("Binary immediate settings.", "即时生效的硬件开关。"),
});
export const pageTurnNavCase = study({
  id: "CRAFT-45",
  slug: "page-turn-nav",
  category: "nav",
  title: text("Paged Counter", "韵律分页器"),
  hint: text(
    "Switch pages to slide numerals",
    "切换页码感受方向滑入与红环跟随",
  ),
  task: text(
    "A minimal pagination capsule with a gliding red indicator and directional hero numeral.",
    "极简分页胶囊配红色滑行指示环，上方大数字按翻页方向滑入。",
  ),
  how: text(
    "Translate active ring horizontally and enter numerals directionally.",
    "横向平移红环并按方向切换页码。",
  ),
  scenes: ldScenes,
  duration: 320,
  second: ["travel", "Numeral slide", "数字位移", "px", 8, 30, 18],
  use: text("Paginated galleries and articles.", "图集与文章分页。"),
  avoid: text("Infinite social streams.", "无限滚动信息流。"),
});
export const optionFilterBoxCase = study({
  id: "CRAFT-46",
  slug: "option-filter-box",
  category: "control",
  title: text("Calm Filter", "静谧筛选卡"),
  hint: text("Switch category pills to filter", "切换分类标签平滑收拢列表"),
  task: text(
    "Rows collapse smoothly with zero jump when filtering between categories.",
    "切换筛选条件时非匹配行平滑收起，无生硬跳动。",
  ),
  how: text(
    "Use grid-template-rows 1fr→0fr with light stagger.",
    "通过 grid-template-rows 轻错峰收放。",
  ),
  scenes: ldScenes,
  duration: 300,
  second: ["stagger", "Row stagger", "行间错峰", "ms", 0, 50, 24],
  use: text("Compact option pickers.", "轻量筛选列表。"),
  avoid: text("Massive server tables.", "万级服务端表格。"),
});
export const tooltipSpringCase = study({
  id: "CRAFT-47",
  slug: "tooltip-spring",
  category: "feedback",
  title: text("Spring Tooltip", "弹簧气泡"),
  hint: text("Hover or tap icons in the dock", "划过或点击图标感受气泡跟随"),
  task: text(
    "One floating dark tooltip glides between dock icons with a gentle pop.",
    "单枚提示气泡在图标坞间平滑滑行并弹性浮现。",
  ),
  how: text(
    "Translate the shared bubble container and pop inner pill.",
    "平移共用气泡容器并轻弹内容。",
  ),
  scenes: ldScenes,
  duration: 280,
  second: ["rise", "Pop rise", "弹出位移", "px", 2, 16, 8],
  use: text("Icon-only compact toolbars.", "纯图标紧凑工具栏。"),
  avoid: text("Essential multi-line instructions.", "关键长篇说明。"),
});
export const connectionPillCase = study({
  id: "CRAFT-48",
  slug: "connection-pill",
  category: "feedback",
  title: text("Live Status Pill", "在线脉冲胶囊"),
  hint: text("Toggle offline, linking, and live", "切换离线、连接中与在线态"),
  task: text(
    "A calm status capsule with animated concentric pulse ring indicating live state.",
    "状态胶囊通过同心脉冲环优雅表达连接状态变化。",
  ),
  how: text(
    "Transition dot tint and pulse ring keyframes.",
    "过渡状态点色彩与脉冲扩散环。",
  ),
  scenes: ldScenes,
  duration: 360,
  second: ["speed", "Pulse speed", "脉冲频率", "%", 50, 180, 100],
  use: text("Realtime sync and network badges.", "实时同步与网络状态徽章。"),
  avoid: text("Static unchanging labels.", "静态无变化标签。"),
});
export const toolPaletteCase = study({
  id: "CRAFT-49",
  slug: "tool-palette",
  category: "nav",
  title: text("Drafting Bar", "绘图工具条"),
  hint: text("Switch tools for crisp stretch", "切换工具感受液态滑块跟随"),
  task: text(
    "A four-slot Swiss drafting toolbar with a gliding highlight block.",
    "四格极简绘图工具栏，高亮底块带微拉伸平滑追踪。",
  ),
  how: text(
    "Translate shared square indicator with brief scaleX pulse.",
    "平移高亮块并叠加短暂横向拉伸。",
  ),
  scenes: ldScenes,
  duration: 300,
  second: ["stretch", "Slide stretch", "滑行拉伸", "%", 0, 24, 12],
  use: text("Editor mode switchers.", "编辑器模式切换。"),
  avoid: text("Navigation with long text labels.", "长文本主导航。"),
});
export const sideRailSheetCase = study({
  id: "CRAFT-50",
  slug: "side-rail-sheet",
  category: "nav",
  title: text("Side Index Sheet", "侧滑目录抽屉"),
  hint: text("Open the index drawer", "点击目录滑出右侧抽屉"),
  task: text(
    "A right-side porcelain drawer slides in with staggered chapter entries.",
    "右侧瓷白抽屉平滑滑入，章节条目错峰显现。",
  ),
  how: text(
    "Pair backdrop opacity with translateX drawer and row stagger.",
    "遮罩淡入配合抽屉平入与条目错峰。",
  ),
  scenes: ldScenes,
  duration: 380,
  second: ["stagger", "Item stagger", "条目错峰", "ms", 0, 60, 32],
  use: text("Table of contents and filters.", "章节目录与筛选侧栏。"),
  avoid: text("Tiny inline confirmations.", "轻量行内确认。"),
});
export const trendSparklineCase = study({
  id: "CRAFT-51",
  slug: "trend-sparkline",
  category: "media",
  title: text("Trend Lens", "趋势读数线"),
  hint: text("Move across the line to inspect", "划过曲线实时吸附红点读数"),
  task: text(
    "A minimal sparkline with a snapping vermilion dot and live tabular readout.",
    "极简折线卡，光标划过时红点平滑吸附节点并更新读数。",
  ),
  how: text(
    "Snap SVG circle and hairline guide smoothly to nearest point.",
    "SVG 圆点与参考线平滑吸附最近数据点。",
  ),
  scenes: ldScenes,
  duration: 260,
  second: ["radius", "Dot radius", "圆点半径", "px", 4, 10, 6],
  use: text("Compact KPI trend cards.", "轻量趋势指标卡。"),
  avoid: text("Multi-axis financial charts.", "复杂双轴图表。"),
});
export const dailyRingArcCase = study({
  id: "CRAFT-52",
  slug: "daily-ring-arc",
  category: "feedback",
  title: text("Daily Arc", "今日进度环"),
  hint: text("Switch percentages to fill ring", "切换进度感受圆弧顺滑蓄力"),
  task: text(
    "A minimal progress ring that turns vermilion upon reaching 100%.",
    "极简圆环平滑推进，达成 100% 时转为瑞士信号红。",
  ),
  how: text(
    "Transition SVG stroke-dasharray with smooth ease.",
    "过渡 SVG 弧线虚线长度。",
  ),
  scenes: ldScenes,
  duration: 520,
  second: ["thickness", "Ring width", "圆环粗细", "px", 6, 16, 10],
  use: text("Daily goals and completion meters.", "每日目标与完成度。"),
  avoid: text("Dense horizontal comparisons.", "多项横向数值对比。"),
});
export const loupeMagnifierCase = study({
  id: "CRAFT-53",
  slug: "loupe-magnifier",
  category: "media",
  title: text("Optical Loupe", "光学放大镜"),
  hint: text("Move pointer across the poster", "移动光标用圆镜放大检视细节"),
  task: text(
    "A floating circular glass lens refracts and magnifies the Swiss poster beneath it.",
    "圆形光学放大镜跟随光标实时放大下方海报纹理与字体细节。",
  ),
  how: text(
    "Mirror artwork inside an overflow-clipped circle scaled by zoom.",
    "在圆形裁剪容器内镜像放大底层内容。",
  ),
  scenes: ldScenes,
  duration: 240,
  second: ["zoom", "Magnify", "放大倍率", "×", 12, 26, 18],
  use: text("Print inspection and fine photo viewing.", "画作细节与摄影检查。"),
  avoid: text("Long reading articles.", "大段文字阅读。"),
});
export const frameStepperCase = study({
  id: "CRAFT-54",
  slug: "frame-stepper",
  category: "media",
  title: text("Contact Strip", "逐帧胶片条"),
  hint: text(
    "Select a frame or step with the arrow keys",
    "点选画面或用方向键逐帧切换",
  ),
  task: text(
    "The selected frame rises from a strip of six without hiding its neighbours.",
    "从六格中抬起当前帧，前后的画面始终可见。",
  ),
  how: text(
    "Lift the selected frame and soften adjacent frames.",
    "选中的画面上移，其他画面略微缩小。",
  ),
  scenes: ldScenes,
  duration: 320,
  second: ["gap", "Frame gap", "帧间距", "px", 4, 20, 10],
  use: text("Timeline review and shot picking.", "逐帧审片与分镜挑选。"),
  avoid: text("Unordered tag lists.", "无序标签展示。"),
});
export const loopLightboxCase = study({
  id: "CRAFT-55",
  slug: "loop-lightbox",
  category: "media",
  title: text("Loop Gallery", "循环灯箱"),
  hint: text("Cycle plates with morphing pips", "前后循环切换感受指示点形变"),
  task: text(
    "A seamless looping poster gallery with morphing capsule pagination pips.",
    "无缝循环海报灯箱，底部指示点同步拉伸形变。",
  ),
  how: text(
    "Wrap index modulo length with directional entrance.",
    "取模循环索引并按方向切换画面。",
  ),
  scenes: ldScenes,
  duration: 400,
  second: ["travel", "Slide offset", "滑动位移", "px", 10, 36, 24],
  use: text("Featured showcases and carousels.", "精选图集轮播。"),
  avoid: text("Critical forms hidden in slides.", "藏在轮播里的关键表单。"),
});
export const posterReelStripCase = study({
  id: "CRAFT-56",
  slug: "poster-reel-strip",
  category: "media",
  title: text("Spread Reel", "多页画册带"),
  hint: text("Click any page to center it", "点击任意页码居中抬起"),
  task: text(
    "Miniature poster spreads tilt subtly on the sides while elevating the center pick.",
    "两侧画册微倾退让，选中页平滑居中放大浮起。",
  ),
  how: text(
    "Apply symmetric rotateY and scale based on index offset.",
    "按距中心偏移量施加对称倾角与缩放。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["tilt", "Side tilt", "侧页倾角", "°", 0, 22, 12],
  use: text("Magazine previews and decks.", "刊物预览与演示页览。"),
  avoid: text("Dense spreadsheets.", "密集数据表格。"),
});
export const regionFocusZoomCase = study({
  id: "CRAFT-57",
  slug: "region-focus-zoom",
  category: "media",
  title: text("Blueprint Zoom", "区域聚焦缩放"),
  hint: text("Switch zones to zoom smoothly", "切换区域平滑推拉缩放视图"),
  task: text(
    "Smoothly zoom and pan between architectural grid overview and focal regions.",
    "在总览网格与局部重点区域间平滑推拉缩放。",
  ),
  how: text(
    "Transform SVG viewport with matched scale and translate.",
    "同步变换容器缩放与平移坐标。",
  ),
  scenes: ldScenes,
  duration: 460,
  second: ["zoom", "Focus zoom", "放大倍率", "×", 14, 25, 19],
  use: text("Maps, diagrams, and floorplans.", "地图、流程图与户型图。"),
  avoid: text("Single-column text articles.", "单栏纯文本页面。"),
});
export const printGridSelectCase = study({
  id: "CRAFT-58",
  slug: "print-grid-select",
  category: "control",
  title: text("Export Picker", "导出选图网格"),
  hint: text("Toggle tiles to stamp checks", "点选画片盖下红勾并实时计数"),
  task: text(
    "Selecting tiles subtly depresses them with a popping vermilion badge and live export count.",
    "选中画片轻微缩紧并弹出红勾徽章，底部导出栏实时计数。",
  ),
  how: text(
    "Scale pressed tile and pop corner check badge.",
    "微缩选中瓦片并弹性弹出角标。",
  ),
  scenes: ldScenes,
  duration: 300,
  second: ["scale", "Pressed scale", "选中缩放", "%", 88, 98, 94],
  use: text("Multi-select galleries and asset export.", "多选相册与素材导出。"),
  avoid: text("Single radio selection.", "仅限单选的设置项。"),
});
export const canvasTidySortCase = study({
  id: "CRAFT-59",
  slug: "canvas-tidy-sort",
  category: "nav",
  title: text("Canvas Tidy", "画布一键整理"),
  hint: text("Tidy scattered cards into a grid", "在散落与整齐网格间一键切换"),
  task: text(
    "Playfully scattered desk cards snap into a razor-sharp 2x2 Swiss grid.",
    "散落倾斜的卡片一键错峰归位为严谨的 2×2 瑞士网格。",
  ),
  how: text(
    "Interpolate free translate/rotate to aligned coordinates.",
    "在自由倾角与标准网格坐标间插值。",
  ),
  scenes: ldScenes,
  duration: 480,
  second: ["stagger", "Card stagger", "归位错峰", "ms", 0, 70, 35],
  use: text("Moodboards and visual organizers.", "灵感板与白板整理。"),
  avoid: text("Rigid accounting tables.", "严谨财务报表。"),
});
export const miniPlayerMorphCase = study({
  id: "CRAFT-60",
  slug: "mini-player-morph",
  category: "media",
  title: text("Mini Player", "听读胶囊收放"),
  hint: text("Expand or collapse the pill", "点击在紧凑胶囊与播放卡片间形变"),
  task: text(
    "A compact floating listening pill morphs gracefully into a full playback card.",
    "紧凑听读胶囊原地展开为完整的播放控制卡片。",
  ),
  how: text(
    "Morph width, height, and border-radius together.",
    "同步形变宽高与圆角半径。",
  ),
  scenes: ldScenes,
  duration: 400,
  second: ["width", "Open width", "展开宽度", "cqw", 56, 76, 66],
  use: text("Persistent audio players.", "悬浮音频与播客播放器。"),
  avoid: text("Blocking modal dialogs.", "阻断式确认弹窗。"),
});
export const inlineExpandCardCase = study({
  id: "CRAFT-61",
  slug: "inline-expand-card",
  category: "nav",
  title: text("Inline Inspector", "原地展开详情"),
  hint: text("Expand the card in place", "原地展开查看对齐的键值规格"),
  task: text(
    "A quiet row lifts slightly and unfolds aligned key-value specs in place.",
    "简洁条目轻抬并在原地平滑展开对齐的规格参数。",
  ),
  how: text(
    "Use grid-template-rows 0fr→1fr with subtle lift.",
    "用 grid-template-rows 展开并微抬卡片。",
  ),
  scenes: ldScenes,
  duration: 360,
  second: ["lift", "Active lift", "轻抬高度", "px", 0, 16, 8],
  use: text("Spec rows and compact inspection.", "规格说明与轻量详情查看。"),
  avoid: text("Multi-page nested editors.", "复杂多页编辑器。"),
});
export const listDetailMorphCase = study({
  id: "CRAFT-62",
  slug: "list-detail-morph",
  category: "nav",
  title: text("List to Detail", "列表进详情"),
  hint: text("Tap a row to slide into detail", "点击条目平滑推进详情视图"),
  task: text(
    "Smoothly transition between a three-row index and its detail card.",
    "在三行目录列表与对应详情卡片之间双向滑移切换。",
  ),
  how: text(
    "Translate opposing panes cleanly along X axis.",
    "列表与详情双面板反向横向过渡。",
  ),
  scenes: ldScenes,
  duration: 380,
  second: ["travel", "Slide travel", "切换位移", "px", 10, 34, 22],
  use: text("Mobile master-detail flows.", "移动端列表进详情。"),
  avoid: text("Wide desktop split panes.", "宽屏双栏并排视图。"),
});
export const codeSnippetFoldCase = study({
  id: "CRAFT-63",
  slug: "code-snippet-fold",
  category: "nav",
  title: text("Code Fold", "代码块收起"),
  hint: text("Toggle hidden lines smoothly", "点击平滑展开或折叠中间代码行"),
  task: text(
    "Middle lines fold gracefully into a compact ellipsis pill without abrupt jumps.",
    "中间代码平滑折叠收束，避免突兀的高度跳跃。",
  ),
  how: text(
    "Expand middle container with grid-template-rows.",
    "用 grid-template-rows 控制折叠区块。",
  ),
  scenes: [
    ["dark", "Obsidian", "曜黑深色"],
    ["light", "Porcelain", "瓷白浅色"],
  ],
  duration: 340,
  second: ["stagger", "Line stagger", "逐行错峰", "ms", 0, 45, 20],
  use: text("Docs and code examples.", "技术文档与示例折叠。"),
  avoid: text("Short 2-line snippets.", "仅两三行的短代码。"),
});
export const lineWidthMeasureCase = study({
  id: "CRAFT-64",
  slug: "line-width-measure",
  category: "control",
  title: text("Reading Measure", "阅读栏宽调节"),
  hint: text("Switch narrow, optimal, or wide", "切换栏宽同时保持高亮行清晰"),
  task: text(
    "The column breathes smoothly between widths while anchoring eye focus on the highlighted line.",
    "栏宽平滑呼吸切换，高亮锚点句始终易于追踪。",
  ),
  how: text(
    "Transition container width along a damped curve.",
    "按阻尼曲线平滑过渡容器宽度。",
  ),
  scenes: ldScenes,
  duration: 380,
  second: ["width", "Optimal width", "舒适栏宽", "cqw", 48, 68, 58],
  use: text("Long-form readers and settings.", "长文阅读器宽度设置。"),
  avoid: text("Fixed-width data grids.", "固定列宽数据表。"),
});
export const skeletonToArticleCase = study({
  id: "CRAFT-65",
  slug: "skeleton-to-article",
  category: "feedback",
  title: text("Skeleton Handoff", "骨架接替正文"),
  hint: text("Replay shimmer to text reveal", "点击重播无抖动骨架接替"),
  task: text(
    "Shimmering placeholders share exact geometry with real text for zero-shift arrival.",
    "骨架占位与正文共享尺寸，切换瞬间零抖动。",
  ),
  how: text(
    "Stack skeleton and copy in one CSS grid cell.",
    "用单格 Grid 重叠骨架与正文淡入淡出。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["stagger", "Block stagger", "区块错峰", "ms", 0, 90, 45],
  use: text("Async article and card loads.", "异步文章与卡片载入。"),
  avoid: text("Instant local static text.", "本地即时静态文字。"),
});
export const coverBlurRevealCase = study({
  id: "CRAFT-66",
  slug: "cover-blur-reveal",
  category: "media",
  title: text("Cover Focus", "封面渐清载入"),
  hint: text("Replay blur-to-sharp reveal", "重播封面由模糊渐清显现"),
  task: text(
    "A reserved-ratio monograph cover settles gently from ambient blur into razor focus.",
    "预留比例的画册封面从柔和虚化稳步聚焦至清晰锐利。",
  ),
  how: text(
    "Interpolate blur filter and gentle scale down to 1.",
    "同步过渡 blur 滤镜与微幅缩放。",
  ),
  scenes: ldScenes,
  duration: 520,
  second: ["blur", "Initial blur", "初始虚化", "px", 6, 24, 14],
  use: text("Hero media and cover art.", "首屏主图与画册封面。"),
  avoid: text("Tiny 16px avatars.", "极小尺寸图标头像。"),
});
export const bookmarkFlyInCase = study({
  id: "CRAFT-67",
  slug: "bookmark-fly-in",
  category: "feedback",
  title: text("Ribbon Bookmark", "丝带收藏入库"),
  hint: text("Toggle save to drop the ribbon", "点击收藏感受红带弹性垂落"),
  task: text(
    "A sculptural vermilion ribbon drops from the card edge while pulsing the library count.",
    "点击收藏时朱红丝带从顶边弹性垂落并联动计数。",
  ),
  how: text(
    "Spring translateY on ribbon clip-path polygon.",
    "用弹簧曲线垂落剪裁丝带。",
  ),
  scenes: ldScenes,
  duration: 400,
  second: ["rise", "Count nudge", "计数弹跳", "px", 8, 28, 20],
  use: text("Save-for-later articles and books.", "文章与书单收藏入库。"),
  avoid: text("Frequent multi-row checkboxes.", "高频表格批量勾选。"),
});
export const uploadCloudSealCase = study({
  id: "CRAFT-68",
  slug: "upload-cloud-seal",
  category: "feedback",
  title: text("Cloud Sync Pill", "云端同步确认"),
  hint: text("Start sync to watch ring fill", "点击开始同步观察圆环推进"),
  task: text(
    "One clean pill transitions smoothly from idle through progress ring to synced vermilion lock.",
    "单枚胶囊优雅串联待机、圆环进度与同步完成态。",
  ),
  how: text(
    "Sweep SVG circle stroke-dasharray to 100%.",
    "推进 SVG 圆环进度至完成变色。",
  ),
  scenes: ldScenes,
  duration: 560,
  second: ["speed", "Upload speed", "上传速率", "%", 50, 180, 100],
  use: text("Save & cloud sync buttons.", "保存并同步云端按钮。"),
  avoid: text("Multi-file batch queues.", "多文件大型上传队列。"),
});
export const retryProgressBarCase = study({
  id: "CRAFT-69",
  slug: "retry-progress-bar",
  category: "feedback",
  title: text("Resume Bar", "断章续传条"),
  hint: text("Resume seamlessly from paused %", "点击从断点位置平滑续传完成"),
  task: text(
    "Interrupted transfers resume right from where they stopped instead of resetting to zero.",
    "传输中断后点击继续，从当前断点无缝推进至完成。",
  ),
  how: text(
    "Advance bar width from paused threshold to 100%.",
    "从断点百分比继续推进宽度至满格。",
  ),
  scenes: ldScenes,
  duration: 460,
  second: ["threshold", "Pause point", "断点位置", "%", 30, 80, 64],
  use: text("Offline-resilient downloads.", "弱网断点续传场景。"),
  avoid: text("Atomic non-resumable calls.", "不支持续传的原子请求。"),
});
export const inkHighlightNoteCase = study({
  id: "CRAFT-70",
  slug: "ink-highlight-note",
  category: "feedback",
  title: text("Ink Highlight", "划词墨迹批注"),
  hint: text(
    "Tap phrase to sweep ink highlight",
    "点击短语体验墨迹扫过与批注浮现",
  ),
  task: text(
    "Clicking a phrase sweeps translucent vermilion ink across it and unfolds a clean attached note.",
    "点击短语横向扫过透明红墨，随后下方平滑展开关联批注。",
  ),
  how: text(
    "Animate linear-gradient background-size from 0% to 100%.",
    "过渡渐变背景宽度实现划词墨迹效果。",
  ),
  scenes: ldScenes,
  duration: 380,
  second: ["spread", "Ink opacity", "墨迹浓度", "%", 8, 30, 18],
  use: text("Reading annotations and citations.", "阅读批注与引用高亮。"),
  avoid: text("Over-highlighted dense paragraphs.", "大面积泛滥的高亮段落。"),
});
export const monthRollerSheetCase = study({
  id: "CRAFT-71",
  slug: "month-roller-sheet",
  category: "control",
  title: text("Month Roller", "月份滑页历"),
  hint: text("Step months and pick a day", "切换月份感受方向滑入与选日红环"),
  task: text(
    "Minimal porcelain calendar gliding smoothly between months.",
    "极简瓷白月历在月份间按方向顺滑切换并高亮选日。",
  ),
  how: text(
    "Slide month header and grid along navigation direction.",
    "按前后翻月方向滑动标题与日期网。",
  ),
  scenes: ldScenes,
  duration: 340,
  second: ["travel", "Slide offset", "滑动位移", "px", 10, 32, 20],
  use: text("Compact date pickers.", "轻量日期选择器。"),
  avoid: text("Multi-year dense scheduling.", "跨年密集排期表。"),
});
export const underlineTabGlideCase = study({
  id: "CRAFT-72",
  slug: "underline-tab-glide",
  category: "nav",
  title: text("Hairline Tabs", "细线标签栏"),
  hint: text("Switch tabs to glide the red line", "切换标签观察红线连续滑行"),
  task: text(
    "A calm hairline underline glides seamlessly between tabs as copy enters directionally.",
    "极细信号红底线连续滑行追踪当前标签，正文按方向切换。",
  ),
  how: text("Translate underline by index × 100%.", "按索引平移底线指示条。"),
  scenes: ldScenes,
  duration: 300,
  second: ["thickness", "Line weight", "线宽", "px", 1, 4, 2],
  use: text("Clean text navigation tabs.", "简洁文字标签切换。"),
  avoid: text("Dense icon toolbars.", "密集纯图标工具栏。"),
});
export const yearShelfExpandCase = study({
  id: "CRAFT-73",
  slug: "year-shelf-expand",
  category: "nav",
  title: text("Archive Spines", "年份书脊展开"),
  hint: text("Click a year spine to expand", "点击年份书脊平滑展开档案"),
  task: text(
    "Three hardcover year spines expand cleanly into focus while neighbors tuck aside.",
    "三枚年份书脊点击后平滑展宽并显现摘要，邻册让位。",
  ),
  how: text(
    "Interpolate flex ratio smoothly across sibling spines.",
    "平滑过渡相邻书脊的弹性占比。",
  ),
  scenes: ldScenes,
  duration: 400,
  second: ["spread", "Expand ratio", "展开比例", "", 12, 32, 24],
  use: text("Yearly archives and timelines.", "年度档案与时间线。"),
  avoid: text("More than 6 top-level groups.", "超过 6 组的大型导航。"),
});
export const vernierScaleSliderCase = study({
  id: "CRAFT-74",
  slug: "vernier-scale-slider",
  category: "control",
  title: text("Vernier Ruler", "游标刻度尺"),
  hint: text("Drag the ruler under the red line", "左右拖动刻度尺精调读数"),
  task: text(
    "A machined tick ruler glides beneath a fixed vermilion hairline needle.",
    "精细刻度尺在固定红线准星下顺滑滑动读数。",
  ),
  how: text(
    "Map drag offset directly to ruler translateX.",
    "将水平拖拽实时映射为刻度尺位移。",
  ),
  scenes: ldScenes,
  duration: 280,
  second: ["elastic", "Drag feel", "阻尼手感", "", 4, 20, 10],
  use: text("Fine numeric measurements.", "高精度连续数值调节。"),
  avoid: text("Binary toggles.", "简单二元开关。"),
});
export const priorityFilterExitCase = study({
  id: "CRAFT-75",
  slug: "priority-filter-exit",
  category: "feedback",
  title: text("Priority Exit", "筛选后归位"),
  hint: text("Filter urgent rows cleanly", "切换筛选观察条目收拢补位"),
  task: text(
    "Non-urgent tasks fold away smoothly while urgent items glide up.",
    "非紧急项平滑收起，紧急项顺势上移补位。",
  ),
  how: text(
    "Collapse rows with grid-template-rows and gentle stagger.",
    "通过 grid-template-rows 轻错峰收拢。",
  ),
  scenes: ldScenes,
  duration: 360,
  second: ["stagger", "Row stagger", "行间错峰", "ms", 0, 60, 30],
  use: text("Task triage queues.", "任务分级筛选列表。"),
  avoid: text("Fixed static tables.", "固定不变的数据表。"),
});
export const microToggleWaveCase = study({
  id: "CRAFT-76",
  slug: "micro-toggle-wave",
  category: "control",
  title: text("Wave Toggle", "波纹联动开关"),
  hint: text("Flip the switch to ripple tiles", "拨动开关观察四格波纹传递"),
  task: text(
    "A crisp hardware toggle sends a directional wave across preview tiles.",
    "拨动开关向下方四枚色块传递正反向错峰波纹。",
  ),
  how: text(
    "Reverse transitionDelay order depending on toggle state.",
    "按开关方向反转四格错峰延迟。",
  ),
  scenes: ldScenes,
  duration: 340,
  second: ["stagger", "Wave delay", "波纹错峰", "ms", 0, 70, 36],
  use: text("Switches with live preview.", "带即时预览反馈的开关。"),
  avoid: text("Crowded form rows.", "极度紧凑的表单行。"),
});
export const assetDropLandingCase = study({
  id: "CRAFT-77",
  slug: "asset-drop-landing",
  category: "feedback",
  title: text("Asset Landing", "落点预排"),
  hint: text("Insert a new tile into the strip", "点击插入体验预留空位与落定"),
  task: text(
    "Existing tiles slide aside to open space before the new vermilion card lands.",
    "现有卡片先平滑让出空位，新素材再轻落入位。",
  ),
  how: text(
    "Grow reserved slot width while settling the tile.",
    "同步撑开预留宽度与弹性落位。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["lift", "Drop lift", "落入高度", "px", 4, 20, 10],
  use: text("Media queues and galleries.", "素材队列与图库新增。"),
  avoid: text("Unordered text logs.", "无序文本日志。"),
});
export const actionUndoBannerCase = study({
  id: "CRAFT-78",
  slug: "action-undo-banner",
  category: "feedback",
  title: text("Undo Banner", "归档撤销条"),
  hint: text("Archive the note to summon undo", "归档文档后底部浮出撤销条"),
  task: text(
    "Status updates immediately, followed by a calm floating undo pill.",
    "文档状态先变更，底部随后浮出高对比撤销胶囊。",
  ),
  how: text(
    "Slide undo banner upward with spring curve.",
    "底部撤销条弹性上浮显现。",
  ),
  scenes: ldScenes,
  duration: 360,
  second: ["rise", "Banner rise", "浮出位移", "px", 4, 24, 12],
  use: text("Safe archive & delete flows.", "安全归档与可撤销操作。"),
  avoid: text("Silent irreversible commits.", "不可撤回的危险提交。"),
});
export const streamChatFollowCase = study({
  id: "CRAFT-79",
  slug: "stream-chat-follow",
  category: "feedback",
  title: text("Dialogue Follow", "对话跟读"),
  hint: text("Append messages smoothly", "点击追加体验新消息轻抬入场"),
  task: text(
    "New messages float calmly into the thread with clear visual hierarchy.",
    "新回复轻柔上浮归位，保持清晰阅读焦点。",
  ),
  how: text(
    "Enter appended bubbles via short upward fade.",
    "追加气泡执行短距上浮淡入。",
  ),
  scenes: ldScenes,
  duration: 320,
  second: ["rise", "Entry rise", "入场位移", "px", 4, 20, 10],
  use: text("AI chats and activity feeds.", "对话流与活动记录。"),
  avoid: text("Dense static archives.", "静态历史存档。"),
});
export const faqPlusMorphCase = study({
  id: "CRAFT-80",
  slug: "faq-plus-morph",
  category: "nav",
  title: text("FAQ Morph", "问答加减变形"),
  hint: text("Toggle questions cleanly", "展开问答观察加号收成减号"),
  task: text(
    "Plus rotates cleanly into minus while answers unfold smoothly.",
    "加号旋转收成减号，答案区块无跳动展开。",
  ),
  how: text(
    "Sync vertical bar collapse with grid-template-rows.",
    "同步竖线收隐与行高展开。",
  ),
  scenes: ldScenes,
  duration: 340,
  second: ["stagger", "Delay", "微错峰", "ms", 0, 50, 24],
  use: text("Help centers and FAQs.", "帮助中心与常见问题。"),
  avoid: text("Always-visible legal copy.", "必须默认展开的条款。"),
});
export const boundedMeterStepCase = study({
  id: "CRAFT-81",
  slug: "bounded-meter-step",
  category: "control",
  title: text("Bounded Meter", "步进边界反馈"),
  hint: text("Tap past 0 or 5 for elastic bump", "点至两端边界感受轻撞回弹"),
  task: text(
    "A five-step capsule meter that gently bumps when stepping beyond bounds.",
    "五档胶囊步进器触及边界时产生柔和弹性碰撞。",
  ),
  how: text(
    "Apply brief horizontal nudge on out-of-range taps.",
    "越界点击时施加短暂水平弹撞。",
  ),
  scenes: ldScenes,
  duration: 280,
  second: ["elastic", "Edge bump", "边界回弹", "px", 2, 16, 8],
  use: text("Small bounded levels.", "有限档位强弱调节。"),
  avoid: text("Exact decimal input.", "小数精确录入。"),
});
export const sortOrderReorderCase = study({
  id: "CRAFT-82",
  slug: "sort-order-reorder",
  category: "nav",
  title: text("Smooth Reorder", "平滑排序归位"),
  hint: text("Switch sort mode to glide rows", "切换排序方式看条目穿梭换位"),
  task: text(
    "Rows physically glide past each other into their new ranked slots.",
    "条目沿纵向轨道平滑穿梭换位至新排序位置。",
  ),
  how: text(
    "Position each row absolutely via translateY(slot × height).",
    "按新序号映射纵向位移实现平滑重排。",
  ),
  scenes: ldScenes,
  duration: 400,
  second: ["stagger", "Row stagger", "行间错峰", "ms", 0, 45, 20],
  use: text("Sortable lists and boards.", "可排序列表与榜单。"),
  avoid: text("Huge 1000-row tables.", "千行级大型数据表。"),
});
export const readingDepthBarCase = study({
  id: "CRAFT-83",
  slug: "reading-depth-bar",
  category: "feedback",
  title: text("Reading Rail", "阅读进度导轨"),
  hint: text("Jump chapters or trigger overscroll", "切换章节或触发越界弹性"),
  task: text(
    "A hairline vermilion reading rail expands subtly when pulled past 100%.",
    "顶部红色阅读细线在越界时轻微弹性增厚并回落。",
  ),
  how: text(
    "Transition rail width and pulse scaleY on overscroll.",
    "过渡宽度并在越界瞬间弹性放大高度。",
  ),
  scenes: ldScenes,
  duration: 320,
  second: ["elastic", "Overscroll", "越界弹性", "", 4, 24, 12],
  use: text("Long-form reading views.", "长文阅读进度指示。"),
  avoid: text("Short single-screen cards.", "单屏短卡片。"),
});
export const conflictRenamePillCase = study({
  id: "CRAFT-84",
  slug: "conflict-rename-pill",
  category: "feedback",
  title: text("Name Conflict", "重名冲突处理"),
  hint: text("Retry conflict or rename to -v2", "重试触发抖动或一键重命名"),
  task: text(
    "A duplicate filename shakes softly in vermilion until resolved with a one-tap suffix.",
    "重名提示轻柔抖动，一键追加 -v2 即可化解冲突。",
  ),
  how: text(
    "Trigger short damped shake keyframes on conflict retry.",
    "重试冲突时执行短促阻尼摇晃。",
  ),
  scenes: ldScenes,
  duration: 360,
  second: ["shake", "Shake width", "抖动幅度", "px", 4, 16, 8],
  use: text("File restores and uploads.", "文件恢复与重名校验。"),
  avoid: text("Unvalidated silent overwrites.", "静默覆盖的危险操作。"),
});
export const asyncResultSwapCase = study({
  id: "CRAFT-85",
  slug: "async-result-swap",
  category: "feedback",
  title: text("Calm Swap", "异步结果替换"),
  hint: text("Swap query under the top sweep", "顶边细线扫过并柔和替换结果"),
  task: text(
    "Current items stay readable under a hairline sweep before fading cleanly into new results.",
    "旧结果先保留可读并配顶边细线扫动，再柔和切换新数据。",
  ),
  how: text(
    "Dim old rows slightly during top bar sweep, then enter new set.",
    "加载期轻暗旧数据并扫过红线，随后平滑入场。",
  ),
  scenes: ldScenes,
  duration: 340,
  second: ["travel", "Entry offset", "入场位移", "px", 4, 22, 12],
  use: text("Search refreshes and filters.", "搜索与异步列表刷新。"),
  avoid: text("Blank white loading flashes.", "整块闪白清空加载。"),
});
export const replyInsertGlideCase = study({
  id: "CRAFT-86",
  slug: "reply-insert-glide",
  category: "feedback",
  title: text("Inline Reply", "新回复归位"),
  hint: text("Post a reply to open space", "发送回复感受空间平滑撑开"),
  task: text(
    "Posting opens space seamlessly before settling the new reply with a vermilion dot.",
    "发送后原地顺滑撑开高度并落定带红点的新回复。",
  ),
  how: text(
    "Combine grid-template-rows with upward fade entry.",
    "结合行高展开与轻柔上浮淡入。",
  ),
  scenes: ldScenes,
  duration: 380,
  second: ["rise", "Reply rise", "上浮位移", "px", 4, 20, 10],
  use: text("Comment threads and notes.", "评论区与讨论串。"),
  avoid: text("Modal-only reply forms.", "全屏弹窗回复。"),
});
export const commandCursorGlideCase = study({
  id: "CRAFT-87",
  slug: "command-cursor-glide",
  category: "nav",
  title: text("Command Glide", "搜索游标滑行"),
  hint: text("Hover commands to glide the bar", "划过命令感受高亮条连续追踪"),
  task: text(
    "A single soft highlight bar glides smoothly across command rows without flicker.",
    "单条柔和红底游标在命令项间无缝追踪无闪烁。",
  ),
  how: text(
    "Translate one shared background bar by row index.",
    "按悬停索引连续平移共享高亮条。",
  ),
  scenes: ldScenes,
  duration: 260,
  second: ["travel", "Text nudge", "文字轻移", "px", 0, 16, 8],
  use: text("Command palettes and search.", "命令面板与快捷搜索。"),
  avoid: text("Static paragraph links.", "普通正文超链接。"),
});
export const batchHistoryUndoCase = study({
  id: "CRAFT-88",
  slug: "batch-history-undo",
  category: "feedback",
  title: text("Batch History", "整组撤销重做"),
  hint: text("Undo or redo all four steps", "一键整组错峰撤销或重做"),
  task: text(
    "Four editorial steps roll back and forward as a crisp staggered cascade.",
    "四步编辑记录按逆序或正序错峰整组撤回与重做。",
  ),
  how: text(
    "Flip transitionDelay direction between undo and redo.",
    "切换撤销/重做时反转错峰顺序。",
  ),
  scenes: ldScenes,
  duration: 380,
  second: ["stagger", "Step delay", "步间错峰", "ms", 0, 70, 35],
  use: text("Multi-step undo stacks.", "多步骤批处理撤销。"),
  avoid: text("Single atomic toggles.", "单步即时开关。"),
});
export const kineticGridMorphCase = study({
  id: "CRAFT-89",
  slug: "kinetic-grid-morph",
  category: "media",
  title: text("Kinetic Matrix", "图形矩阵变奏"),
  hint: text(
    "Switch formations to rotate bars",
    "切换阵型看 16 根线条韵律编排",
  ),
  task: text(
    "Sixteen geometric bars rotate smoothly between Grid, Orbit, Wave, and Cross.",
    "16 根瑞士几何短线在网格、轨道、波浪与十字阵型间流畅变奏。",
  ),
  how: text(
    "Stagger CSS transforms across a 4×4 matrix.",
    "在 4×4 矩阵上错峰插值旋转与位移。",
  ),
  scenes: ldScenes,
  duration: 480,
  second: ["stagger", "Bar stagger", "线条错峰", "ms", 0, 40, 16],
  use: text("Brand moments and showcases.", "品牌视觉与创意展示。"),
  avoid: text("Dense utility forms.", "高密度业务表单。"),
});
export const vinylSleevePullCase = study({
  id: "CRAFT-90",
  slug: "vinyl-sleeve-pull",
  category: "media",
  title: text("Vinyl Sleeve", "极简黑胶封套"),
  hint: text("Hover to peek, click to pull out", "悬停轻露，点击对称抽出唱片"),
  task: text(
    "Minimalist porcelain sleeve and grooved black record glide symmetrically apart.",
    "瓷白封套与带红芯的黑胶唱片向两侧对称平滑抽出。",
  ),
  how: text(
    "Split opposing translateX travel and rotate record proportionally.",
    "两层反向对半分摊行程并同步转动唱片。",
  ),
  scenes: ldScenes,
  duration: 560,
  second: ["travel", "Pull travel", "抽出距离", "%", 20, 56, 36],
  use: text("Album art and media cards.", "专辑封面与视听展示。"),
  avoid: text("Utilitarian playback controls.", "需要明确按钮的播放器。"),
});
export const contactFanDeckCase = study({
  id: "CRAFT-91",
  slug: "contact-fan-deck",
  category: "media",
  title: text("Print Fan", "三联画片扇"),
  hint: text("Hover or click any print", "划过或点击扶正抬起画片"),
  task: text(
    "Three geometric Swiss prints lift cleanly from their bottom hinge while neighbors part.",
    "三张极简画片绕底边展开，选中片扶正上提、邻片让位。",
  ),
  how: text(
    "Rotate around bottom transform-origin and elevate focused plate.",
    "绕底部锚点对称展开并抬升焦点片。",
  ),
  scenes: ldScenes,
  duration: 460,
  second: ["angle", "Fan angle", "展开角度", "°", 6, 24, 14],
  use: text("Curated 3-card collections.", "三张一组的精选画片集。"),
  avoid: text("Large comparison matrices.", "大规模横向对比图。"),
});
export const baselineRiseCase = study({
  id: "CRAFT-92",
  slug: "baseline-rise",
  category: "media",
  title: text("Baseline Rise", "基线升起"),
  hint: text("Replay headline mask reveal", "重播标题从基线遮罩升起"),
  task: text(
    "Headline lines emerge cleanly out of horizontal baseline masks.",
    "标题逐行从水平基线遮罩中利落升起。",
  ),
  how: text(
    "Translate lines from 108% inside overflow-hidden masks.",
    "在裁切容器内从底部错峰平移显现。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["stagger", "Line delay", "行间错峰", "ms", 0, 100, 65],
  use: text("Hero editorial entrances.", "首屏主标题入场。"),
  avoid: text("Dense body paragraphs.", "大段正文阅读区。"),
});
export const swissRailClockCase = study({
  id: "CRAFT-93",
  slug: "swiss-rail-clock",
  category: "media",
  title: text("Railway Clock", "瑞士铁路钟"),
  hint: text("Watch the red hand pause at 12", "观察红针在 12 点处的停顿"),
  task: text(
    "Classic Swiss railway dial with a smooth lollipop second hand pausing briefly at the top.",
    "致敬瑞士铁路钟经典节律，红圆秒针每圈在顶部停顿。",
  ),
  how: text(
    "Pause rotation at 86%–100% of each cycle.",
    "在周期末尾短暂停顿形成节律。",
  ),
  scenes: ldScenes,
  duration: 480,
  second: ["speed", "Clock speed", "走时速度", "%", 50, 180, 100],
  use: text("Ambient rhythm showcases.", "品牌节奏与时间展示。"),
  avoid: text("High-precision stopwatches.", "精确计时工具。"),
});
export const splitCurtainWipeCase = study({
  id: "CRAFT-94",
  slug: "split-curtain-wipe",
  category: "media",
  title: text("Asymmetric Wipe", "非对称擦除"),
  hint: text("Switch editions to wipe panes", "切换版本感受错峰擦除"),
  task: text(
    "Two asymmetric poster columns wipe in with gentle stagger.",
    "非对称双栏海报错峰擦除切换。",
  ),
  how: text(
    "Animate clip-path inset across left and right columns.",
    "对双栏错峰过渡 clip-path inset。",
  ),
  scenes: ldScenes,
  duration: 440,
  second: ["stagger", "Pane delay", "栏间错峰", "ms", 0, 120, 70],
  use: text("Editorial hero banners.", "编辑型海报切换。"),
  avoid: text("Small utility cards.", "轻量工具卡片。"),
});
export const odometerCounterCase = study({
  id: "CRAFT-95",
  slug: "odometer-counter",
  category: "control",
  title: text("Tabular Odometer", "四位滚轮数"),
  hint: text("Jump between numeric presets", "切换数值观察四列错峰滚动"),
  task: text(
    "Four-digit tabular counter rolling each digit column smoothly.",
    "四位等宽数字分列滚轮顺滑切换。",
  ),
  how: text(
    "Slide vertical 0–9 strips with column stagger.",
    "按列错峰平移 0–9 数字带。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["stagger", "Digit delay", "位间错峰", "ms", 0, 80, 40],
  use: text("Hero stats and milestones.", "核心指标与里程碑。"),
  avoid: text("Sub-second live telemetry.", "高频实时刷新。"),
});
export const modularGridExpandCase = study({
  id: "CRAFT-96",
  slug: "modular-grid-expand",
  category: "nav",
  title: text("Modular Expand", "模数栏位展开"),
  hint: text("Click any column to widen", "点击任意栏位平滑展宽"),
  task: text(
    "Three modular columns trade flex width gracefully on click.",
    "三栏模数网格点击后平滑交换聚焦宽度。",
  ),
  how: text(
    "Transition flex ratio across columns.",
    "过渡相邻栏位的 flex 占比。",
  ),
  scenes: ldScenes,
  duration: 380,
  second: ["spread", "Focus ratio", "聚焦比例", "", 16, 36, 24],
  use: text("Feature trios and galleries.", "三列特性展示。"),
  avoid: text("Equal-width data tables.", "等宽数据表格。"),
});
export const mastheadCompressCase = study({
  id: "CRAFT-97",
  slug: "masthead-compress",
  category: "nav",
  title: text("Sticky Masthead", "吸顶刊头压缩"),
  hint: text("Toggle scroll compression", "切换滚动压缩顶栏高度"),
  task: text(
    "Oversized masthead shrinks cleanly into a compact sticky bar.",
    "大字刊头平滑收束为紧凑吸顶导航栏。",
  ),
  how: text(
    "Transition header height and title font-size together.",
    "同步过渡顶栏高度与字号。",
  ),
  scenes: ldScenes,
  duration: 360,
  second: ["lift", "Body shift", "内容上移", "px", 0, 20, 12],
  use: text("Editorial publication headers.", "刊物型顶部导航。"),
  avoid: text("Fixed compact app bars.", "固定紧凑工具栏。"),
});
export const crosshairSnapGridCase = study({
  id: "CRAFT-98",
  slug: "crosshair-snap-grid",
  category: "control",
  title: text("Crosshair Snap", "准星吸附网格"),
  hint: text("Move across the dot matrix", "划过点阵感受十字准星吸附"),
  task: text(
    "Thin vermilion crosshair snaps magnetically onto nearest grid node.",
    "细红十字准星磁吸锁定最近网格节点并显示坐标。",
  ),
  how: text(
    "Translate X and Y hairlines smoothly to node center.",
    "平滑平移横纵参考线至节点中心。",
  ),
  scenes: ldScenes,
  duration: 240,
  second: ["radius", "Node size", "节点直径", "px", 4, 10, 6],
  use: text("Coordinate pickers and grids.", "坐标拾取与对齐网。"),
  avoid: text("Simple text menus.", "常规文字菜单。"),
});
export const typeInvertHoverCase = study({
  id: "CRAFT-99",
  slug: "type-invert-hover",
  category: "media",
  title: text("Type Inversion", "文字反色扫掠"),
  hint: text("Hover rows to invert contrast", "划过条目感受反色扫掠"),
  task: text(
    "Solid ink sweeps smoothly across rows inverting label contrast.",
    "墨色底块横向扫过条目，文字反白并轻移。",
  ),
  how: text(
    "Slide solid fill behind text from -101% to 0.",
    "在文字下方扫入反色背景层。",
  ),
  scenes: ldScenes,
  duration: 280,
  second: ["travel", "Text shift", "文字位移", "px", 0, 20, 10],
  use: text("Bold editorial indexes.", "强风格目录索引。"),
  avoid: text("Dense muted tables.", "低对比密集表格。"),
});
export const accessGatePillCase = study({
  id: "CRAFT-100",
  slug: "access-gate-pill",
  category: "feedback",
  title: text("Access Gate", "权限申请胶囊"),
  hint: text("Step through request and grant", "依次体验申请与授权状态"),
  task: text(
    "Clean state pill steps calmly from restricted to pending to approved.",
    "权限状态从受限、待审批平和过渡至已授权。",
  ),
  how: text(
    "Transition pill tint and status label cleanly.",
    "平滑过渡胶囊色彩与状态文案。",
  ),
  scenes: ldScenes,
  duration: 380,
  second: ["speed", "Transition", "变化速度", "%", 60, 160, 100],
  use: text("Private resource gates.", "私有资源申请。"),
  avoid: text("Public open links.", "公开免权限链接。"),
});
export const accordionLiftRowsCase = study({
  id: "CRAFT-101",
  slug: "accordion-lift-rows",
  category: "nav",
  title: text("Layered Accordion", "分层折叠行"),
  hint: text("Height opens before copy rises", "先撑开空间再浮现正文"),
  task: text(
    "Separate height growth from delayed copy rise for airy motion.",
    "高度展开与正文微抬淡入分离，节奏更舒展。",
  ),
  how: text(
    "Delay text opacity/translate inside grid-template-rows.",
    "在行高展开容器内延迟正文入场。",
  ),
  scenes: ldScenes,
  duration: 360,
  second: ["stagger", "Copy delay", "正文延迟", "ms", 0, 90, 45],
  use: text("Clean expandable sections.", "清爽可折叠说明。"),
  avoid: text("Deeply nested trees.", "多层嵌套树。"),
});
export const sourceChipIntakeCase = study({
  id: "CRAFT-102",
  slug: "source-chip-intake",
  category: "feedback",
  title: text("Source Intake", "来源标签注入"),
  hint: text("Tap + to pop a new chip", "点击加号弹性注入新来源"),
  task: text(
    "New source pills pop smoothly into the reference bar.",
    "新参考来源以弹簧胶囊形态顺滑加入。",
  ),
  how: text(
    "Scale and lift newly mounted pills cleanly.",
    "新挂载标签执行短距上浮缩放。",
  ),
  scenes: ldScenes,
  duration: 360,
  second: ["rise", "Pop rise", "弹入位移", "px", 2, 16, 8],
  use: text("Citations and context chips.", "引用与上下文标签。"),
  avoid: text("Static read-only tags.", "纯静态标签。"),
});
export const alignGlyphBarCase = study({
  id: "CRAFT-103",
  slug: "align-glyph-bar",
  category: "control",
  title: text("Text Alignment", "对齐滑移演示"),
  hint: text("Toggle left, center, or right", "切换左中右观察线条滑行"),
  task: text(
    "Typographic lines physically glide to their chosen alignment.",
    "文字示意线条随对齐方式平滑横移。",
  ),
  how: text(
    "Translate each bar horizontally by remaining slack.",
    "按剩余留白平移各行示意条。",
  ),
  scenes: ldScenes,
  duration: 320,
  second: ["travel", "Shift ratio", "偏移幅度", "", 10, 22, 16],
  use: text("Editor formatting toolbars.", "编辑器排版栏。"),
  avoid: text("Non-layout settings.", "非排版类设置。"),
});
export const anchorCopyBadgeCase = study({
  id: "CRAFT-104",
  slug: "anchor-copy-badge",
  category: "feedback",
  title: text("Anchor Copy", "锚点复制反馈"),
  hint: text("Copy the section anchor", "点击 # 复制标题锚点"),
  task: text(
    "Subtle anchor button morphs into a vermilion confirmation pill.",
    "锚点按钮原地变红显示已复制后柔和复位。",
  ),
  how: text("Transition pill color and gentle lift.", "过渡底色与轻抬位移。"),
  scenes: ldScenes,
  duration: 300,
  second: ["rise", "Lift nudge", "轻抬高度", "px", 2, 16, 8],
  use: text("Doc heading permalinks.", "文档标题锚点。"),
  avoid: text("Large primary CTAs.", "大型主行动按钮。"),
});
export const approvalQueueFlowCase = study({
  id: "CRAFT-105",
  slug: "approval-queue-flow",
  category: "feedback",
  title: text("Approval Queue", "审批出队流"),
  hint: text("Approve or reject to advance", "点击通过或驳回推进队列"),
  task: text(
    "Cards exit left or right cleanly while the next request replaces them.",
    "当前审批卡按结果左右退出，下一条自动补位。",
  ),
  how: text(
    "Exit card via translateX + rotate before advancing index.",
    "带倾角退出当前卡片后切换下一项。",
  ),
  scenes: ldScenes,
  duration: 380,
  second: ["travel", "Exit swing", "退出位移", "px", 12, 36, 24],
  use: text("Triage and review queues.", "连续审批与分拣。"),
  avoid: text("Multi-column comparison.", "多列同时对比。"),
});
export const archivePocketDropCase = study({
  id: "CRAFT-106",
  slug: "archive-pocket-drop",
  category: "feedback",
  title: text("Archive Pocket", "归档口袋收纳"),
  hint: text("Stow the card into the pocket", "点击口袋将卡片缩小收入"),
  task: text(
    "A document card scales downward into the archive counter pill.",
    "文档卡片缩小下沉收入底部归档口袋。",
  ),
  how: text(
    "Combine translateY, scale, and opacity into pocket.",
    "协同下沉缩放与透明度淡出。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["scale", "Stow scale", "收入缩放", "%", 60, 92, 78],
  use: text("Stow & restore workflows.", "收起与恢复交互。"),
  avoid: text("Instant hard deletes.", "不可恢复的删除。"),
});
export const attachmentRouteChipCase = study({
  id: "CRAFT-107",
  slug: "attachment-route-chip",
  category: "nav",
  title: text("File Routing", "附件归类路由"),
  hint: text("Pick a folder to move the pill", "选择文件夹让附件滑移归类"),
  task: text(
    "An attachment pill glides across folder targets cleanly.",
    "附件胶囊在目标文件夹间平滑滑移。",
  ),
  how: text(
    "Translate pill horizontally over target slot.",
    "按目标索引平移附件胶囊。",
  ),
  scenes: ldScenes,
  duration: 340,
  second: ["travel", "Route span", "移动跨度", "", 12, 24, 18],
  use: text("Folder routing controls.", "文件分类与路由。"),
  avoid: text("Deep multi-level trees.", "深层多级树。"),
});
export const backlinkPeekCardCase = study({
  id: "CRAFT-108",
  slug: "backlink-peek-card",
  category: "nav",
  title: text("Backlink Peek", "反向链接预读"),
  hint: text("Toggle the floating preview", "点击红链切换浮层预读"),
  task: text(
    "A compact preview card rises smoothly above an inline backlink.",
    "点击文内双链后在上方柔和浮出摘要卡片。",
  ),
  how: text(
    "Pair opacity and short upward scale transform.",
    "配合透明度与轻抬缩放显现。",
  ),
  scenes: ldScenes,
  duration: 300,
  second: ["rise", "Pop rise", "浮出位移", "px", 4, 18, 10],
  use: text("Knowledge bases and notes.", "知识库与笔记双链。"),
  avoid: text("Long full-page editors.", "长篇全屏编辑器。"),
});
export const backupStageStepsCase = study({
  id: "CRAFT-109",
  slug: "backup-stage-steps",
  category: "feedback",
  title: text("Backup Stages", "三段备份进度"),
  hint: text("Advance through Scan, Pack, Cloud", "点击推进三段备份节点"),
  task: text(
    "Connecting hairline fills smoothly as each backup node pops active.",
    "细线进度平滑推进并依次点亮三个阶段节点。",
  ),
  how: text(
    "Animate connector width and node scale.",
    "过渡连线宽度与节点弹出。",
  ),
  scenes: ldScenes,
  duration: 400,
  second: ["stagger", "Node delay", "节点错峰", "ms", 0, 80, 40],
  use: text("Multi-stage sync flows.", "多阶段同步步骤。"),
  avoid: text("Unknown duration spinners.", "未知时长转圈。"),
});
export const batchPickBarCase = study({
  id: "CRAFT-110",
  slug: "batch-pick-bar",
  category: "control",
  title: text("Batch Action Bar", "批量操作浮栏"),
  hint: text("Toggle items to show action bar", "勾选条目唤起底部批量胶囊"),
  task: text(
    "A floating selection capsule rises cleanly when one or more rows are picked.",
    "选中条目后底部浮出简洁批量计数胶囊。",
  ),
  how: text(
    "Reveal bottom bar smoothly from translateY offset.",
    "按选中数平滑上浮显示底栏。",
  ),
  scenes: ldScenes,
  duration: 340,
  second: ["rise", "Bar rise", "浮出高度", "px", 4, 22, 12],
  use: text("Multi-select toolbars.", "列表多选工具栏。"),
  avoid: text("Single-pick radio sets.", "单选设置组。"),
});
export const bindVolumesStackCase = study({
  id: "CRAFT-111",
  slug: "bind-volumes-stack",
  category: "media",
  title: text("Bind Volumes", "多册合订"),
  hint: text("Toggle loose folios and bound book", "切换单册散放与合订一体"),
  task: text(
    "Three chapter folios draw seamlessly together into one bound spine.",
    "三册分卷平滑靠拢合并为统一书脊。",
  ),
  how: text(
    "Collapse flex gap and tighten border radius together.",
    "同步收拢间距与圆角半径。",
  ),
  scenes: ldScenes,
  duration: 460,
  second: ["gap", "Split gap", "拆分间距", "", 6, 22, 14],
  use: text("Collections and grouping.", "合集打包与合并。"),
  avoid: text("Flat text checklists.", "纯文本清单。"),
});
export const bookmarkFoldTabCase = study({
  id: "CRAFT-112",
  slug: "bookmark-fold-tab",
  category: "control",
  title: text("Margin Fold Tab", "页边折签"),
  hint: text("Fold the red tab inward", "点击折入或收回右侧红签"),
  task: text(
    "A vermilion index tab slides smoothly inward from the card edge.",
    "红色索引页签从卡片右边平滑折入。",
  ),
  how: text(
    "Animate tab width from 0 to target fold depth.",
    "过渡页签宽度实现折入效果。",
  ),
  scenes: ldScenes,
  duration: 380,
  second: ["fold", "Tab depth", "页签深度", "", 10, 26, 18],
  use: text("Saved reading pages.", "阅读页面标记。"),
  avoid: text("Crowded table cells.", "密集表格单元。"),
});
export const branchTreeExpandCase = study({
  id: "CRAFT-113",
  slug: "branch-tree-expand",
  category: "nav",
  title: text("Tree Branch", "树枝目录展开"),
  hint: text("Toggle folder to unfold children", "点击目录平滑展开子文件"),
  task: text(
    "Nested children glide open behind a crisp vertical guide line.",
    "子文件在左侧细竖线内平滑错峰展开。",
  ),
  how: text(
    "Pair caret rotation with grid-template-rows.",
    "配合箭头旋转与行高展开。",
  ),
  scenes: ldScenes,
  duration: 340,
  second: ["stagger", "Item delay", "子项错峰", "ms", 0, 60, 32],
  use: text("File explorers and nav trees.", "文件树与导航目录。"),
  avoid: text("Flat single-level tabs.", "扁平单层切换。"),
});
export const bridgeLineConnectCase = study({
  id: "CRAFT-114",
  slug: "bridge-line-connect",
  category: "media",
  title: text("Bridge Link", "节点连线桥"),
  hint: text("Toggle curved Bezier link", "点击绘制或断开节点连线"),
  task: text(
    "An SVG Bezier curve draws cleanly between two glowing concept pills.",
    "SVG 贝塞尔曲线在两枚节点间顺滑勾勒连接。",
  ),
  how: text(
    "Transition stroke-dashoffset along curve path.",
    "沿曲线路径过渡虚线偏移。",
  ),
  scenes: ldScenes,
  duration: 440,
  second: ["thickness", "Line width", "线宽", "px", 1, 5, 2],
  use: text("Graph & flow diagrams.", "关系图与连线流程。"),
  avoid: text("Plain bullet lists.", "普通项目列表。"),
});
export const briefSortSwitchCase = study({
  id: "CRAFT-115",
  slug: "brief-sort-switch",
  category: "nav",
  title: text("Brief Reorder", "简报重排"),
  hint: text("Toggle default and priority order", "切换默认与优先级顺序"),
  task: text(
    "Three brief cards glide smoothly past each other into ranked order.",
    "三张简报卡平滑穿梭重排至新顺序。",
  ),
  how: text(
    "Translate each card vertically by sorted slot index.",
    "按排序序号映射纵向位移。",
  ),
  scenes: ldScenes,
  duration: 360,
  second: ["stagger", "Row delay", "行间错峰", "ms", 0, 50, 24],
  use: text("Priority lists and queues.", "优先级列表切换。"),
  avoid: text("Large unsorted logs.", "超长未排序日志。"),
});
export const budgetThresholdBarCase = study({
  id: "CRAFT-116",
  slug: "budget-threshold-bar",
  category: "feedback",
  title: text("Budget Threshold", "预算阈值条"),
  hint: text("Cross 80% to trigger vermilion alert", "跨过 80% 触发红标提示"),
  task: text(
    "A calm bar flips vermilion with a crisp badge when crossing its marker.",
    "越过阈值刻度瞬间切换信号红并更新状态徽章。",
  ),
  how: text(
    "Animate width and threshold color state.",
    "过渡填充宽度与超限警示色。",
  ),
  scenes: ldScenes,
  duration: 380,
  second: ["threshold", "Limit point", "阈值位置", "%", 50, 90, 80],
  use: text("Quotas and capacity bars.", "配额与容量监控。"),
  avoid: text("Unbounded counters.", "无上限计数值。"),
});
export const categorySlotCreateCase = study({
  id: "CRAFT-117",
  slug: "category-slot-create",
  category: "feedback",
  title: text("New Category", "新分类落位"),
  hint: text("Add a new category pill", "点击新建分类并弹性落位"),
  task: text(
    "Fresh category rows pop calmly into the list with a vermilion dot.",
    "新建分类带红点标记弹性落入列表。",
  ),
  how: text(
    "Animate newly inserted row with spring entrance.",
    "为新增条目施加轻弹入场。",
  ),
  scenes: ldScenes,
  duration: 360,
  second: ["rise", "Entry rise", "入场位移", "px", 2, 16, 8],
  use: text("Custom tag/folder creation.", "自定义分类新增。"),
  avoid: text("Fixed enum menus.", "固定枚举菜单。"),
});
export const chapterDaysStripCase = study({
  id: "CRAFT-118",
  slug: "chapter-days-strip",
  category: "control",
  title: text("Streak Strip", "七日打卡条"),
  hint: text("Tap days to toggle completion", "点击星期圆钮切换打卡"),
  task: text(
    "Seven day discs pop crisply in vermilion while updating the live streak.",
    "七枚日期圆钮点击弹性变红并同步统计。",
  ),
  how: text(
    "Scale pressed day disc with spring curve.",
    "按弹簧曲线缩放高亮日期圆钮。",
  ),
  scenes: ldScenes,
  duration: 280,
  second: ["overshoot", "Pop spring", "过冲弹性", "%", 0, 30, 16],
  use: text("Habit & reading streaks.", "阅读打卡与习惯追踪。"),
  avoid: text("Full monthly calendars.", "完整月历选择器。"),
});
export const characterChainLinkCase = study({
  id: "CRAFT-119",
  slug: "character-chain-link",
  category: "media",
  title: text("Chain Sequence", "节点依次串联"),
  hint: text("Toggle sequential link animation", "观察四节点顺序串联动画"),
  task: text(
    "Four monogram nodes light up sequentially as bridges draw between them.",
    "四个字母节点与中间连线从左到右依次点亮串联。",
  ),
  how: text(
    "Cascade scaleX and border tint with staggered delay.",
    "错峰级联缩放连线并点亮节点。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["stagger", "Link delay", "级联错峰", "ms", 15, 90, 55],
  use: text("Pipeline & flow intros.", "流程串联演示。"),
  avoid: text("Instant toggle switches.", "即时单点开关。"),
});
export const chatDockCornerCase = study({
  id: "CRAFT-120",
  slug: "chat-dock-corner",
  category: "nav",
  title: text("Corner Chat Dock", "角落对话停靠"),
  hint: text("Expand the floating corner pill", "点击右下角胶囊展开对话"),
  task: text(
    "A quiet floating pill morphs cleanly upward into a reply panel.",
    "右下角悬浮胶囊平滑展开为对话卡片。",
  ),
  how: text(
    "Morph width, height, and border-radius together.",
    "同步过渡宽高与圆角形态。",
  ),
  scenes: ldScenes,
  duration: 380,
  second: ["rise", "Lift offset", "微抬位移", "px", 4, 22, 12],
  use: text("Non-blocking help widgets.", "非阻塞角落助手。"),
  avoid: text("Full-screen messaging apps.", "全屏聊天界面。"),
});
export const clearFieldSweepCase = study({
  id: "CRAFT-121",
  slug: "clear-field-sweep",
  category: "control",
  title: text("Field Clear", "搜索框一键清空"),
  hint: text("Tap × to sweep query away", "点击 × 扫走文字并收起按钮"),
  task: text(
    "Clearing sweeps query text gently left while shrinking the clear button.",
    "清空时文字柔和左移淡出，清除按钮同步缩隐。",
  ),
  how: text(
    "Transition text offset and button scale together.",
    "同步过渡文字偏移与按钮缩放。",
  ),
  scenes: ldScenes,
  duration: 300,
  second: ["travel", "Sweep offset", "扫除位移", "px", 6, 24, 14],
  use: text("Search & filter inputs.", "搜索与筛选输入框。"),
  avoid: text("Read-only labels.", "只读展示文本。"),
});
export const cloneNodeWireCase = study({
  id: "CRAFT-122",
  slug: "clone-node-wire",
  category: "media",
  title: text("Clone Wire", "带线复制"),
  hint: text("Duplicate the linked node", "复制节点，保留它的连线"),
  task: text(
    "The copy branches out while the original stays connected.",
    "原节点留在原位，副本沿第二条连线展开。",
  ),
  how: text(
    "The copy branches out while the original stays connected.",
    "原节点留在原位，副本沿第二条连线展开。",
  ),
  scenes: ldScenes,
  duration: 490,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Directional graphs and file relationships",
    "有方向的关系图与条目归属",
  ),
  avoid: text(
    "Dense diagrams that require all links to stay visible",
    "关系很多且需要同时核对全部连线",
  ),
});
export const conceptMergeOrbCase = study({
  id: "CRAFT-123",
  slug: "concept-merge-orb",
  category: "media",
  title: text("Concept Merge", "概念合并"),
  hint: text("Combine two concepts", "合并两个相关概念"),
  task: text(
    "The concepts converge on one label and separate back to their original positions.",
    "两个概念向中间靠拢，拆分后回到各自的位置。",
  ),
  how: text(
    "The concepts converge on one label and separate back to their original positions.",
    "两个概念向中间靠拢，拆分后回到各自的位置。",
  ),
  scenes: ldScenes,
  duration: 490,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Directional graphs and file relationships",
    "有方向的关系图与条目归属",
  ),
  avoid: text(
    "Dense diagrams that require all links to stay visible",
    "关系很多且需要同时核对全部连线",
  ),
});
export const threadContinueBarCase = study({
  id: "CRAFT-124",
  slug: "thread-continue-bar",
  category: "feedback",
  title: text("Thread Continuation", "对话续接"),
  hint: text("Resume the previous thread", "展开上次讨论的三轮对话"),
  task: text(
    "Review the last three turns without leaving the conversation.",
    "续接前先回看最近的讨论，收起后保留主题。",
  ),
  how: text(
    "Review the last three turns without leaving the conversation.",
    "续接前先回看最近的讨论，收起后保留主题。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Inspecting context inside a list",
    "列表内补充上下文，减少页面往返",
  ),
  avoid: text("Side-by-side reading of long documents", "必须同时比较多段长文"),
});
export const resendCountdownRingCase = study({
  id: "CRAFT-125",
  slug: "resend-countdown-ring",
  category: "feedback",
  title: text("Resend Lock", "重发倒计时"),
  hint: text("Start the resend timer", "试一次重新发送"),
  task: text(
    "The button unlocks when the ring completes a full turn.",
    "倒数期间按钮暂时禁用，圆环走完后可再次触发。",
  ),
  how: text(
    "The button unlocks when the ring completes a full turn.",
    "倒数期间按钮暂时禁用，圆环走完后可再次触发。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Waiting, retry and local editing", "等待、重试和本地编辑状态"),
  avoid: text("Events requiring a persistent log", "需要保留完整记录的事件"),
});
export const crossLibraryBridgeCase = study({
  id: "CRAFT-126",
  slug: "cross-library-bridge",
  category: "nav",
  title: text("Cross Library", "跨库迁移"),
  hint: text("Move a draft to Picks", "把草稿移入精选"),
  task: text(
    "A file moves between libraries and both counts update together.",
    "条目沿两座资料库之间的路径移动，数量同步更新。",
  ),
  how: text(
    "A file moves between libraries and both counts update together.",
    "条目沿两座资料库之间的路径移动，数量同步更新。",
  ),
  scenes: ldScenes,
  duration: 490,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Directional graphs and file relationships",
    "有方向的关系图与条目归属",
  ),
  avoid: text(
    "Dense diagrams that require all links to stay visible",
    "关系很多且需要同时核对全部连线",
  ),
});
export const dateHoverPreviewCase = study({
  id: "CRAFT-127",
  slug: "date-hover-preview",
  category: "control",
  title: text("Date Preview", "日期暂选"),
  hint: text("Hover a date before choosing", "悬停试选日期，点按确认"),
  task: text(
    "Hovering previews a date. Leaving restores the selection.",
    "试选时日期先变化，移开恢复已选日期。",
  ),
  how: text(
    "Hovering previews a date. Leaving restores the selection.",
    "试选时日期先变化，移开恢复已选日期。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const densityToggleGridCase = study({
  id: "CRAFT-128",
  slug: "density-toggle-grid",
  category: "control",
  title: text("List Density", "列表密度"),
  hint: text("Change row spacing", "调整列表间距"),
  task: text(
    "Compare three densities while the titles keep their left edge.",
    "同一份目录在三种密度之间过渡，标题始终左对齐。",
  ),
  how: text(
    "Compare three densities while the titles keep their left edge.",
    "同一份目录在三种密度之间过渡，标题始终左对齐。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Reading, proofing and organising ordered items",
    "阅读、校对和整理有序条目",
  ),
  avoid: text("Single-record views", "只显示一条记录的视图"),
});
export const relationOrbitCardCase = study({
  id: "CRAFT-129",
  slug: "relation-orbit-card",
  category: "nav",
  title: text("Relation Orbit", "关系详情"),
  hint: text("Explore backlinks", "展开引用与反向链接"),
  task: text(
    "Keep the subject still while its references spread to either side.",
    "焦点留在中心，两类引用向左右分开。",
  ),
  how: text(
    "Keep the subject still while its references spread to either side.",
    "焦点留在中心，两类引用向左右分开。",
  ),
  scenes: ldScenes,
  duration: 415,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Browsing related items in a small space",
    "在固定空间浏览关联内容",
  ),
  avoid: text("Editing multiple documents at once", "需要同时编辑的多份文稿"),
});
export const diffContextFoldCase = study({
  id: "CRAFT-130",
  slug: "diff-context-fold",
  category: "nav",
  title: text("Diff Context", "差异上下文"),
  hint: text("Show three lines of context", "补回差异前后的三行"),
  task: text(
    "Keep the changed line visible while revealing the surrounding source.",
    "保留变更行，在它下方展开原文。",
  ),
  how: text(
    "Keep the changed line visible while revealing the surrounding source.",
    "保留变更行，在它下方展开原文。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Inspecting context inside a list",
    "列表内补充上下文，减少页面往返",
  ),
  avoid: text("Side-by-side reading of long documents", "必须同时比较多段长文"),
});
export const draftAutosavePillCase = study({
  id: "CRAFT-131",
  slug: "draft-autosave-pill",
  category: "feedback",
  title: text("Draft autosave", "草稿自动保存"),
  hint: text("Edit the title and pause", "修改标题，稍停片刻"),
  task: text(
    "The preview saves after typing stops and waits for IME composition to finish.",
    "停止输入后保存本次预览里的标题，输入法选字期间不会提前保存。",
  ),
  how: text(
    "The preview saves after typing stops and waits for IME composition to finish.",
    "停止输入后保存本次预览里的标题，输入法选字期间不会提前保存。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Short inline edits", "短文本的就地编辑"),
  avoid: text("Long articles or concurrent editing", "多段正文或多人同时编辑"),
});
export const draftLinkChipsCase = study({
  id: "CRAFT-132",
  slug: "draft-link-chips",
  category: "nav",
  title: text("Linked Drafts", "关联草稿"),
  hint: text("Inspect linked drafts", "查看关联的草稿"),
  task: text(
    "Related titles appear under their parent draft.",
    "关联文稿沿当前草稿下方依次展开。",
  ),
  how: text(
    "Related titles appear under their parent draft.",
    "关联文稿沿当前草稿下方依次展开。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Inspecting context inside a list",
    "列表内补充上下文，减少页面往返",
  ),
  avoid: text("Side-by-side reading of long documents", "必须同时比较多段长文"),
});
export const draftSavedToastCase = study({
  id: "CRAFT-133",
  slug: "draft-saved-toast",
  category: "feedback",
  title: text("Save confirmation", "保存提示"),
  hint: text("Save this draft", "保存这篇短文"),
  task: text(
    "A brief confirmation clears itself without shifting the editor.",
    "确认出现在编辑区下方，片刻后自动收起。",
  ),
  how: text(
    "A brief confirmation clears itself without shifting the editor.",
    "确认出现在编辑区下方，片刻后自动收起。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Editing, context switches and reversible actions",
    "文档编辑、状态切换与可撤销操作",
  ),
  avoid: text("Destructive irreversible changes", "无法撤销且后果严重的变更"),
});
export const dualRunCompareCase = study({
  id: "CRAFT-134",
  slug: "dual-run-compare",
  category: "feedback",
  title: text("Dual Run", "双轨对比"),
  hint: text("Compare run times", "比较两次执行的时间"),
  task: text(
    "Compare both timings against one shared scale.",
    "同一把尺上对照两次耗时，切换样本只移动条形末端。",
  ),
  how: text(
    "Compare both timings against one shared scale.",
    "同一把尺上对照两次耗时，切换样本只移动条形末端。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Comparisons and progress on one scale", "同一量纲下的对比和进展"),
  avoid: text("Uncertain totals", "无法给出可靠分母的估算"),
});
export const duplicateCardForkCase = study({
  id: "CRAFT-135",
  slug: "duplicate-card-fork",
  category: "media",
  title: text("Duplicate Fork", "卡片分叉"),
  hint: text("Fork the original", "从原稿创建分支"),
  task: text(
    "The new branch peels away from the original.",
    "副本沿原位置向右分出，原稿仍可辨认。",
  ),
  how: text(
    "The new branch peels away from the original.",
    "副本沿原位置向右分出，原稿仍可辨认。",
  ),
  scenes: ldScenes,
  duration: 415,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Browsing related items in a small space",
    "在固定空间浏览关联内容",
  ),
  avoid: text("Editing multiple documents at once", "需要同时编辑的多份文稿"),
});
export const waitEtaMeterCase = study({
  id: "CRAFT-136",
  slug: "wait-eta-meter",
  category: "feedback",
  title: text("ETA Estimate", "等待预估"),
  hint: text("Compare queue estimates", "比较三种排队时长"),
  task: text(
    "The remaining estimate shrinks as the queue moves.",
    "剩余时间随排队位置更新，已用时间留在同一基线上。",
  ),
  how: text(
    "The remaining estimate shrinks as the queue moves.",
    "剩余时间随排队位置更新，已用时间留在同一基线上。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const evidenceFoldCardCase = study({
  id: "CRAFT-137",
  slug: "evidence-fold-card",
  category: "nav",
  title: text("Supporting Quotes", "引用论据"),
  hint: text("Check the evidence", "展开结论的依据"),
  task: text(
    "Keep the finding in view as three measurements appear.",
    "先读结论，再展开三条测量记录。",
  ),
  how: text(
    "Keep the finding in view as three measurements appear.",
    "先读结论，再展开三条测量记录。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Inspecting context inside a list",
    "列表内补充上下文，减少页面往返",
  ),
  avoid: text("Side-by-side reading of long documents", "必须同时比较多段长文"),
});
export const evidenceSplitViewCase = study({
  id: "CRAFT-138",
  slug: "evidence-split-view",
  category: "nav",
  title: text("Evidence Sides", "正反对照"),
  hint: text("Compare both sides", "把正反论据放在一起看"),
  task: text(
    "Switch perspectives without losing the counts on either side.",
    "切换视角时两侧保留各自的数量。",
  ),
  how: text(
    "Switch perspectives without losing the counts on either side.",
    "切换视角时两侧保留各自的数量。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const feedCheckPulseCase = study({
  id: "CRAFT-139",
  slug: "feed-check-pulse",
  category: "feedback",
  title: text("Feed Status", "订阅动态"),
  hint: text("Check for updates", "检查未读动态"),
  task: text(
    "Two updates arrive in sequence. Mark them read to clear the count.",
    "两条新动态依次出现，标为已读后计数归零。",
  ),
  how: text(
    "Two updates arrive in sequence. Mark them read to clear the count.",
    "两条新动态依次出现，标为已读后计数归零。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Editing, context switches and reversible actions",
    "文档编辑、状态切换与可撤销操作",
  ),
  avoid: text("Destructive irreversible changes", "无法撤销且后果严重的变更"),
});
export const filterChipSlideCase = study({
  id: "CRAFT-140",
  slug: "filter-chip-slide",
  category: "control",
  title: text("Filter Slide", "筛选滑块"),
  hint: text("Filter the results", "切换筛选条件，看数量变化"),
  task: text(
    "The selection moves while the count and results update together.",
    "筛选标记移动，结果数与可见条目同时更新。",
  ),
  how: text(
    "The selection moves while the count and results update together.",
    "筛选标记移动，结果数与可见条目同时更新。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const firstLineLeadCase = study({
  id: "CRAFT-141",
  slug: "first-line-lead",
  category: "media",
  title: text("Opening Line", "首行聚焦"),
  hint: text("Read past the first line", "从首句展开整段"),
  task: text(
    "The lead stays visible as the rest of the paragraph unfolds.",
    "首句保留，余下文字接着它展开。",
  ),
  how: text(
    "The lead stays visible as the rest of the paragraph unfolds.",
    "首句保留，余下文字接着它展开。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Inspecting context inside a list",
    "列表内补充上下文，减少页面往返",
  ),
  avoid: text("Side-by-side reading of long documents", "必须同时比较多段长文"),
});
export const graphIslandClusterCase = study({
  id: "CRAFT-142",
  slug: "graph-island-cluster",
  category: "media",
  title: text("Graph Islands", "图谱聚类"),
  hint: text("Group six nodes", "将六个节点分成两组"),
  task: text(
    "Six nodes gather into two labeled groups and return to their original places.",
    "按归属把散点聚到各自的中心，位置变化可逆。",
  ),
  how: text(
    "Six nodes gather into two labeled groups and return to their original places.",
    "按归属把散点聚到各自的中心，位置变化可逆。",
  ),
  scenes: ldScenes,
  duration: 415,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Browsing related items in a small space",
    "在固定空间浏览关联内容",
  ),
  avoid: text("Editing multiple documents at once", "需要同时编辑的多份文稿"),
});
export const guidePausePillCase = study({
  id: "CRAFT-143",
  slug: "guide-pause-pill",
  category: "feedback",
  title: text("Guided Tour", "自动导览"),
  hint: text("Pause and resume", "暂停，再从当前位置继续"),
  task: text(
    "Pausing preserves the current stop and resumes along the same path.",
    "暂停会保留当前导览位置，继续时沿原路径走完。",
  ),
  how: text(
    "Pausing preserves the current stop and resumes along the same path.",
    "暂停会保留当前导览位置，继续时沿原路径走完。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Local progress that can pause or stop", "可暂停或中止的本地进度"),
  avoid: text("Before a worker acknowledges a stop", "实际任务尚未确认中止时"),
});
export const historyScopeBarCase = study({
  id: "CRAFT-144",
  slug: "history-scope-bar",
  category: "control",
  title: text("History Scope", "时间范围"),
  hint: text("Change the history window", "从一天切换到整月"),
  task: text(
    "Bars move from their old heights to the new time window.",
    "时间窗改变时，柱形从原高度过渡到新读数。",
  ),
  how: text(
    "Bars move from their old heights to the new time window.",
    "时间窗改变时，柱形从原高度过渡到新读数。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const imageBatchStackCase = study({
  id: "CRAFT-145",
  slug: "image-batch-stack",
  category: "media",
  title: text("Image Batch", "批量图叠"),
  hint: text("Spread the attachments", "展开附件，核对编号"),
  task: text(
    "Reveal the attachments in order and preserve the first when folded.",
    "图片按原始顺序水平排开，收起后保留第一张。",
  ),
  how: text(
    "Reveal the attachments in order and preserve the first when folded.",
    "图片按原始顺序水平排开，收起后保留第一张。",
  ),
  scenes: ldScenes,
  duration: 415,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Browsing related items in a small space",
    "在固定空间浏览关联内容",
  ),
  avoid: text("Editing multiple documents at once", "需要同时编辑的多份文稿"),
});
export const imageInlineInsertCase = study({
  id: "CRAFT-146",
  slug: "image-inline-insert",
  category: "media",
  title: text("Inline Insert", "文内插图"),
  hint: text("Insert a figure", "在段落间插入图形"),
  task: text(
    "Paragraphs make room for a figure and close up when it is removed.",
    "上下两段为插图让出空间，移除后恢复连续阅读。",
  ),
  how: text(
    "Paragraphs make room for a figure and close up when it is removed.",
    "上下两段为插图让出空间，移除后恢复连续阅读。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Editing, context switches and reversible actions",
    "文档编辑、状态切换与可撤销操作",
  ),
  avoid: text("Destructive irreversible changes", "无法撤销且后果严重的变更"),
});
export const imageUsageMeterCase = study({
  id: "CRAFT-147",
  slug: "image-usage-meter",
  category: "feedback",
  title: text("Image Usage", "配额用量"),
  hint: text("Estimate image usage", "试算图片配额"),
  task: text(
    "Each segment counts five images. The remainder updates as you go.",
    "每格代表五张图片，接近上限时同时显示剩余额度。",
  ),
  how: text(
    "Each segment counts five images. The remainder updates as you go.",
    "每格代表五张图片，接近上限时同时显示剩余额度。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Comparisons and progress on one scale", "同一量纲下的对比和进展"),
  avoid: text("Uncertain totals", "无法给出可靠分母的估算"),
});
export const impactConfirmCardCase = study({
  id: "CRAFT-148",
  slug: "impact-confirm-card",
  category: "feedback",
  title: text("Bulk Change", "批量变更"),
  hint: text("Review changes", "确认受影响的项目"),
  task: text(
    "Inspect the scope before updating all six items. Undo reverses the changes.",
    "先列出影响范围，确认时六个对象依次更新，可撤销。",
  ),
  how: text(
    "Inspect the scope before updating all six items. Undo reverses the changes.",
    "先列出影响范围，确认时六个对象依次更新，可撤销。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Editing, context switches and reversible actions",
    "文档编辑、状态切换与可撤销操作",
  ),
  avoid: text("Destructive irreversible changes", "无法撤销且后果严重的变更"),
});
export const eyedropperSampleLensCase = study({
  id: "CRAFT-149",
  slug: "eyedropper-sample-lens",
  category: "control",
  title: text("Ink Sample", "色值取样"),
  hint: text("Sample a color", "从色样读取色值"),
  task: text(
    "The lens follows the sample and displays its exact hex value.",
    "取样放大镜跟着选择移动，保留准确的十六进制值。",
  ),
  how: text(
    "The lens follows the sample and displays its exact hex value.",
    "取样放大镜跟着选择移动，保留准确的十六进制值。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const inlineEvidencePopCase = study({
  id: "CRAFT-150",
  slug: "inline-evidence-pop",
  category: "nav",
  title: text("Inline Evidence", "行内佐证"),
  hint: text("Inspect the source", "就地查看结论出处"),
  task: text(
    "The source opens below its claim and closes in place.",
    "引用浮现在原句下方，关闭后回到原句。",
  ),
  how: text(
    "The source opens below its claim and closes in place.",
    "引用浮现在原句下方，关闭后回到原句。",
  ),
  scenes: ldScenes,
  duration: 465,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Two closely related pieces of content", "上下文紧密的两段内容"),
  avoid: text(
    "Proofreading two versions side by side",
    "需要并排校对原文和修改稿",
  ),
});
export const intakeQueueLineCase = study({
  id: "CRAFT-151",
  slug: "intake-queue-line",
  category: "feedback",
  title: text("Intake Queue", "待处理队列"),
  hint: text("Admit the next entry", "收入下一份材料"),
  task: text(
    "Each remaining item advances when the first is filed.",
    "第一项离开队首后，余下的条目依次前移。",
  ),
  how: text(
    "Each remaining item advances when the first is filed.",
    "第一项离开队首后，余下的条目依次前移。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Reading, proofing and organising ordered items",
    "阅读、校对和整理有序条目",
  ),
  avoid: text("Single-record views", "只显示一条记录的视图"),
});
export const jacketTitleLinkCase = study({
  id: "CRAFT-152",
  slug: "jacket-title-link",
  category: "media",
  title: text("Jacket Link", "封面联动"),
  hint: text("Match a title to its issue", "选标题，看对应期号"),
  task: text(
    "Changing the title updates the issue number and synopsis in place.",
    "选择标题时只有对应的期号和摘要变化。",
  ),
  how: text(
    "Changing the title updates the issue number and synopsis in place.",
    "选择标题时只有对应的期号和摘要变化。",
  ),
  scenes: ldScenes,
  duration: 415,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Browsing related items in a small space",
    "在固定空间浏览关联内容",
  ),
  avoid: text("Editing multiple documents at once", "需要同时编辑的多份文稿"),
});
export const leadStoryFocusCase = study({
  id: "CRAFT-153",
  slug: "lead-story-focus",
  category: "media",
  title: text("Lead Story", "头条聚焦"),
  hint: text("Change headline priority", "修改标题的层级"),
  task: text(
    "The deck yields space as headline size and weight increase.",
    "标题加重放大，摘要向下让出空间。",
  ),
  how: text(
    "The deck yields space as headline size and weight increase.",
    "标题加重放大，摘要向下让出空间。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Reading, proofing and organising ordered items",
    "阅读、校对和整理有序条目",
  ),
  avoid: text("Single-record views", "只显示一条记录的视图"),
});
export const linePlayerBarCase = study({
  id: "CRAFT-154",
  slug: "line-player-bar",
  category: "media",
  title: text("Line Player", "单行播控"),
  hint: text("Stop at a second", "让进度停在某一秒"),
  task: text(
    "Play, pause and replay share one control.",
    "播放、暂停和重新开始共用一个按钮。",
  ),
  how: text(
    "Play, pause and replay share one control.",
    "播放、暂停和重新开始共用一个按钮。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Local progress that can pause or stop", "可暂停或中止的本地进度"),
  avoid: text("Before a worker acknowledges a stop", "实际任务尚未确认中止时"),
});
export const listFillHydrateCase = study({
  id: "CRAFT-155",
  slug: "list-fill-hydrate",
  category: "feedback",
  title: text("Hydrated Rows", "目录补齐"),
  hint: text("Fill the table of contents", "让目录填进占位行"),
  task: text(
    "Replace each placeholder without changing the height of the contents.",
    "三条灰色占位行依次换成标题，列表高度不变。",
  ),
  how: text(
    "Replace each placeholder without changing the height of the contents.",
    "三条灰色占位行依次换成标题，列表高度不变。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Inspecting context inside a list",
    "列表内补充上下文，减少页面往返",
  ),
  avoid: text("Side-by-side reading of long documents", "必须同时比较多段长文"),
});
export const marginNoteDodgeCase = study({
  id: "CRAFT-156",
  slug: "margin-note-dodge",
  category: "nav",
  title: text("Margin Notes", "页边批注流"),
  hint: text("Separate nearby notes", "展开相邻的两条批注"),
  task: text(
    "The notes part to reveal detail while the text stays put.",
    "注释向两侧让位，正文仍停在原行。",
  ),
  how: text(
    "The notes part to reveal detail while the text stays put.",
    "注释向两侧让位，正文仍停在原行。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Reading, proofing and organising ordered items",
    "阅读、校对和整理有序条目",
  ),
  avoid: text("Single-record views", "只显示一条记录的视图"),
});
export const marginLinkBeamCase = study({
  id: "CRAFT-157",
  slug: "margin-link-beam",
  category: "nav",
  title: text("Margin Beam", "页边引线"),
  hint: text("Connect a sentence to its note", "点亮句子对应的批注"),
  task: text(
    "A leader runs from the passage to its margin note and retracts on the same path.",
    "引线从原句伸向批注，收起时沿原路撤回。",
  ),
  how: text(
    "A leader runs from the passage to its margin note and retracts on the same path.",
    "引线从原句伸向批注，收起时沿原路撤回。",
  ),
  scenes: ldScenes,
  duration: 490,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Directional graphs and file relationships",
    "有方向的关系图与条目归属",
  ),
  avoid: text(
    "Dense diagrams that require all links to stay visible",
    "关系很多且需要同时核对全部连线",
  ),
});
export const marginMinimapPeekCase = study({
  id: "CRAFT-158",
  slug: "margin-minimap-peek",
  category: "nav",
  title: text("Margin Map", "页边缩略"),
  hint: text("Jump through the outline", "用缩略图快速定位"),
  task: text(
    "The moving viewport tracks the visible range of chapters.",
    "滑动的取景框对应当前章节范围。",
  ),
  how: text(
    "The moving viewport tracks the visible range of chapters.",
    "滑动的取景框对应当前章节范围。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const marginShelfSlideCase = study({
  id: "CRAFT-159",
  slug: "margin-shelf-slide",
  category: "nav",
  title: text("Margin Shelf", "页边书架"),
  hint: text("Bring notes beside the page", "将页边资料拉到正文旁"),
  task: text(
    "Text makes room on the left for references on the right.",
    "正文向左让出空间，三种补充资料留在右侧。",
  ),
  how: text(
    "Text makes room on the left for references on the right.",
    "正文向左让出空间，三种补充资料留在右侧。",
  ),
  scenes: ldScenes,
  duration: 415,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Browsing related items in a small space",
    "在固定空间浏览关联内容",
  ),
  avoid: text("Editing multiple documents at once", "需要同时编辑的多份文稿"),
});
export const searchHitMarksCase = study({
  id: "CRAFT-160",
  slug: "search-hit-marks",
  category: "feedback",
  title: text("Search Hits", "搜索词命中"),
  hint: text("Jump to a match", "跳到下一个匹配项"),
  task: text(
    "Step through matches without losing the surrounding sentence.",
    "命中词逐个点亮，保留前后文。",
  ),
  how: text(
    "Step through matches without losing the surrounding sentence.",
    "命中词逐个点亮，保留前后文。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Reading, proofing and organising ordered items",
    "阅读、校对和整理有序条目",
  ),
  avoid: text("Single-record views", "只显示一条记录的视图"),
});
export const storageSplitBarCase = study({
  id: "CRAFT-161",
  slug: "storage-split-bar",
  category: "feedback",
  title: text("Storage Split", "存储占比"),
  hint: text("Inspect disk usage", "看各类文件占了多少空间"),
  task: text(
    "Segment lengths stay fixed while the chosen category comes into focus.",
    "容量条保留各段长度，只突出当前分类。",
  ),
  how: text(
    "Segment lengths stay fixed while the chosen category comes into focus.",
    "容量条保留各段长度，只突出当前分类。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const mergeNodesSnapCase = study({
  id: "CRAFT-162",
  slug: "merge-nodes-snap",
  category: "media",
  title: text("Merge Nodes", "节点合并"),
  hint: text("Merge matching nodes", "把重复节点并成一个"),
  task: text(
    "Coalesce duplicates and carry the total number of references into the merged node.",
    "两个同名节点合并，保留双方的引用数。",
  ),
  how: text(
    "Coalesce duplicates and carry the total number of references into the merged node.",
    "两个同名节点合并，保留双方的引用数。",
  ),
  scenes: ldScenes,
  duration: 490,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Directional graphs and file relationships",
    "有方向的关系图与条目归属",
  ),
  avoid: text(
    "Dense diagrams that require all links to stay visible",
    "关系很多且需要同时核对全部连线",
  ),
});
export const modelScopeSwitchCase = study({
  id: "CRAFT-163",
  slug: "model-scope-switch",
  category: "control",
  title: text("Model Scope", "模型档位"),
  hint: text("Compare response budgets", "对比不同模式的响应预算"),
  task: text(
    "Three sample budgets share one scale for estimated latency.",
    "控制台用同一单位展示三种预设的预计延迟。",
  ),
  how: text(
    "Three sample budgets share one scale for estimated latency.",
    "控制台用同一单位展示三种预设的预计延迟。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const nextPickCarouselCase = study({
  id: "CRAFT-164",
  slug: "next-pick-carousel",
  category: "media",
  title: text("Next Pick", "下一推荐"),
  hint: text("Advance to the next pick", "切到下一篇推荐"),
  task: text(
    "The next recommendation slides in from the right and returns along the same path.",
    "当前推荐向左退出，返回时沿原路复位。",
  ),
  how: text(
    "The next recommendation slides in from the right and returns along the same path.",
    "当前推荐向左退出，返回时沿原路复位。",
  ),
  scenes: ldScenes,
  duration: 465,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Two closely related pieces of content", "上下文紧密的两段内容"),
  avoid: text(
    "Proofreading two versions side by side",
    "需要并排校对原文和修改稿",
  ),
});
export const graphNodeZoomCase = study({
  id: "CRAFT-165",
  slug: "graph-node-zoom",
  category: "media",
  title: text("Node Zoom", "图谱缩放"),
  hint: text("Zoom into the graph", "放大关系图的中心"),
  task: text(
    "Zoom around the active node without rearranging its neighbors.",
    "镜头绕选中节点缩放，邻居保持原有关系。",
  ),
  how: text(
    "Zoom around the active node without rearranging its neighbors.",
    "镜头绕选中节点缩放，邻居保持原有关系。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const noteComposePadCase = study({
  id: "CRAFT-166",
  slug: "note-compose-pad",
  category: "feedback",
  title: text("Quick Capture", "随手记录"),
  hint: text("Capture a thought", "记下一句灵感"),
  task: text(
    "Type immediately, press Enter to keep it or Escape to keep editing later.",
    "展开后可直接输入，回车收好，退出时保留还没写完的内容。",
  ),
  how: text(
    "Type immediately, press Enter to keep it or Escape to keep editing later.",
    "展开后可直接输入，回车收好，退出时保留还没写完的内容。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Short inline edits", "短文本的就地编辑"),
  avoid: text("Long articles or concurrent editing", "多段正文或多人同时编辑"),
});
export const noteImportTrayCase = study({
  id: "CRAFT-167",
  slug: "note-import-tray",
  category: "feedback",
  title: text("Note Import", "Markdown 导入"),
  hint: text("Preview a note import", "试导入三篇笔记"),
  task: text(
    "Stage the three files in the inbox and update the count.",
    "三个文件按顺序进入收件箱，计数随导入更新。",
  ),
  how: text(
    "Stage the three files in the inbox and update the count.",
    "三个文件按顺序进入收件箱，计数随导入更新。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Inspecting context inside a list",
    "列表内补充上下文，减少页面往返",
  ),
  avoid: text("Side-by-side reading of long documents", "必须同时比较多段长文"),
});
export const footnoteJumpReturnCase = study({
  id: "CRAFT-168",
  slug: "footnote-jump-return",
  category: "nav",
  title: text("Footnote Return", "脚注往返"),
  hint: text("Visit the footnote and return", "跳到脚注，再返回原句"),
  task: text(
    "A shared reference number keeps the note tied to its passage.",
    "原文和注解共用同一个编号，往返时保留定位。",
  ),
  how: text(
    "A shared reference number keeps the note tied to its passage.",
    "原文和注解共用同一个编号，往返时保留定位。",
  ),
  scenes: ldScenes,
  duration: 465,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Two closely related pieces of content", "上下文紧密的两段内容"),
  avoid: text(
    "Proofreading two versions side by side",
    "需要并排校对原文和修改稿",
  ),
});
export const orbitNeighborRingCase = study({
  id: "CRAFT-169",
  slug: "orbit-neighbor-ring",
  category: "nav",
  title: text("Orbit Neighbors", "图谱邻域"),
  hint: text("Show upstream and downstream", "看当前节点的上下游"),
  task: text(
    "The active node stays fixed between incoming and outgoing links.",
    "以当前节点为轴，把上下游分到两侧。",
  ),
  how: text(
    "The active node stays fixed between incoming and outgoing links.",
    "以当前节点为轴，把上下游分到两侧。",
  ),
  scenes: ldScenes,
  duration: 415,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Browsing related items in a small space",
    "在固定空间浏览关联内容",
  ),
  avoid: text("Editing multiple documents at once", "需要同时编辑的多份文稿"),
});
export const orphanNoteAdoptCase = study({
  id: "CRAFT-170",
  slug: "orphan-note-adopt",
  category: "nav",
  title: text("Adopt Note", "孤岛归档"),
  hint: text("File an orphaned note", "给孤立笔记补上归属"),
  task: text(
    "Moving the note into a project reduces the unfiled count.",
    "笔记移入项目后，未归类计数减少。",
  ),
  how: text(
    "Moving the note into a project reduces the unfiled count.",
    "笔记移入项目后，未归类计数减少。",
  ),
  scenes: ldScenes,
  duration: 490,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Directional graphs and file relationships",
    "有方向的关系图与条目归属",
  ),
  avoid: text(
    "Dense diagrams that require all links to stay visible",
    "关系很多且需要同时核对全部连线",
  ),
});
export const outlineFillSyncCase = study({
  id: "CRAFT-171",
  slug: "outline-fill-sync",
  category: "feedback",
  title: text("Outline Fill", "大纲填充"),
  hint: text("Set outline progress", "调整大纲进度"),
  task: text(
    "Each section fills in turn while finished sections hold their place.",
    "下一个章节由轮廓填实，已完成的章节保持原位。",
  ),
  how: text(
    "Each section fills in turn while finished sections hold their place.",
    "下一个章节由轮廓填实，已完成的章节保持原位。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Comparisons and progress on one scale", "同一量纲下的对比和进展"),
  avoid: text("Uncertain totals", "无法给出可靠分母的估算"),
});
export const pageOverlaySheetCase = study({
  id: "CRAFT-172",
  slug: "page-overlay-sheet",
  category: "nav",
  title: text("Page Overlay", "覆盖预览"),
  hint: text("Expand the page", "将缩略页展开为阅读层"),
  task: text(
    "One page grows from a thumbnail and returns to its starting point.",
    "同一张页面从缩略状态扩展，关闭时回到原位置。",
  ),
  how: text(
    "One page grows from a thumbnail and returns to its starting point.",
    "同一张页面从缩略状态扩展，关闭时回到原位置。",
  ),
  scenes: ldScenes,
  duration: 465,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Two closely related pieces of content", "上下文紧密的两段内容"),
  avoid: text(
    "Proofreading two versions side by side",
    "需要并排校对原文和修改稿",
  ),
});
export const pageSeekScrubberCase = study({
  id: "CRAFT-173",
  slug: "page-seek-scrubber",
  category: "control",
  title: text("Page Seek", "跳页定位"),
  hint: text("Drag or use arrow keys", "拖动或用方向键跳页"),
  task: text(
    "Scrub to a page. The step buttons stop at each end.",
    "从页码轨道直接定位，首尾按钮到达边界后禁用。",
  ),
  how: text(
    "Scrub to a page. The step buttons stop at each end.",
    "从页码轨道直接定位，首尾按钮到达边界后禁用。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Paging and date navigation", "跨页查找和时间导航"),
  avoid: text("Entering a long exact identifier", "需要精确键入很长编号的场景"),
});
export const pageWindowShiftCase = study({
  id: "CRAFT-174",
  slug: "page-window-shift",
  category: "nav",
  title: text("Page Window", "页码换窗"),
  hint: text("Move the page window", "让页码窗口向前滑动"),
  task: text(
    "Slide the page strip to reveal the next five pages.",
    "当前页段变化时，页码从同一排滑入。",
  ),
  how: text(
    "Slide the page strip to reveal the next five pages.",
    "当前页段变化时，页码从同一排滑入。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const pairGlyphKernCase = study({
  id: "CRAFT-175",
  slug: "pair-glyph-kern",
  category: "control",
  title: text("Pair Kerning", "字偶微调"),
  hint: text("Adjust the space between A and V", "让 A 和 V 靠近一点"),
  task: text(
    "Anchor A and move V to compare three kerning settings.",
    "固定第一个字母，只调整第二个字母的位置。",
  ),
  how: text(
    "Anchor A and move V to compare three kerning settings.",
    "固定第一个字母，只调整第二个字母的位置。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const pairedPaperCompareCase = study({
  id: "CRAFT-176",
  slug: "paired-paper-compare",
  category: "media",
  title: text("Paired Papers", "双稿对比"),
  hint: text("Compare three layouts", "展开对比三版排版"),
  task: text(
    "Unfold the drafts to compare type and margins.",
    "固定第一版的参照，比较不同字号与留白。",
  ),
  how: text(
    "Unfold the drafts to compare type and margins.",
    "固定第一版的参照，比较不同字号与留白。",
  ),
  scenes: ldScenes,
  duration: 415,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Browsing related items in a small space",
    "在固定空间浏览关联内容",
  ),
  avoid: text("Editing multiple documents at once", "需要同时编辑的多份文稿"),
});
export const paperToneSwatchCase = study({
  id: "CRAFT-177",
  slug: "paper-tone-swatch",
  category: "control",
  title: text("Paper Tones", "纸面色调"),
  hint: text("Try three paper tones", "切换纸色，比较阅读对比度"),
  task: text(
    "Keep the line in place and invert the ink on dark paper.",
    "同一行文字在三种纸色间切换，深色纸同步反转文字。",
  ),
  how: text(
    "Keep the line in place and invert the ink on dark paper.",
    "同一行文字在三种纸色间切换，深色纸同步反转文字。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const paragraphRewriteDiffCase = study({
  id: "CRAFT-178",
  slug: "paragraph-rewrite-diff",
  category: "feedback",
  title: text("Rewrite Diff", "改写对比"),
  hint: text("Compare sentence edits", "只替换句子中改写的部分"),
  task: text(
    "Keep the sentence intact around the edited phrase.",
    "上下文保持不变，改写部分在原句中替换。",
  ),
  how: text(
    "Keep the sentence intact around the edited phrase.",
    "上下文保持不变，改写部分在原句中替换。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const parallelClaimCardsCase = study({
  id: "CRAFT-179",
  slug: "parallel-claim-cards",
  category: "nav",
  title: text("Parallel Claims", "并行观点"),
  hint: text("Place a claim beside a counterexample", "把假设和反例放到同一行"),
  task: text(
    "Open both sides around the question to check the argument.",
    "围绕问题展开两侧信息，便于核对论点。",
  ),
  how: text(
    "Open both sides around the question to check the argument.",
    "围绕问题展开两侧信息，便于核对论点。",
  ),
  scenes: ldScenes,
  duration: 415,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Browsing related items in a small space",
    "在固定空间浏览关联内容",
  ),
  avoid: text("Editing multiple documents at once", "需要同时编辑的多份文稿"),
});
export const parallelDraftSwapCase = study({
  id: "CRAFT-180",
  slug: "parallel-draft-swap",
  category: "nav",
  title: text("Draft Swap", "对调比较"),
  hint: text("Compare two drafts", "切换两段文案"),
  task: text(
    "Two drafts share a fixed measure for comparing tone and length.",
    "两个版本使用相同宽度，方便检查语气和行长。",
  ),
  how: text(
    "Two drafts share a fixed measure for comparing tone and length.",
    "两个版本使用相同宽度，方便检查语气和行长。",
  ),
  scenes: ldScenes,
  duration: 465,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Two closely related pieces of content", "上下文紧密的两段内容"),
  avoid: text(
    "Proofreading two versions side by side",
    "需要并排校对原文和修改稿",
  ),
});
export const parsePagesStreamCase = study({
  id: "CRAFT-181",
  slug: "parse-pages-stream",
  category: "feedback",
  title: text("Page Parser", "逐页解析"),
  hint: text("Inspect page progress", "查看每页解析进度"),
  task: text(
    "Reveal each page result and leave the final page in review.",
    "按页显示处理结果，最后一页留在校验状态。",
  ),
  how: text(
    "Reveal each page result and leave the final page in review.",
    "按页显示处理结果，最后一页留在校验状态。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Inspecting context inside a list",
    "列表内补充上下文，减少页面往返",
  ),
  avoid: text("Side-by-side reading of long documents", "必须同时比较多段长文"),
});
export const pathDrillStepsCase = study({
  id: "CRAFT-182",
  slug: "path-drill-steps",
  category: "nav",
  title: text("Path Drill", "层级下钻"),
  hint: text("Move along the path", "逐层打开目录，再退回"),
  task: text(
    "Drill down from the current level and keep the parent on return.",
    "从当前层级向内展开，退回时保留父目录。",
  ),
  how: text(
    "Drill down from the current level and keep the parent on return.",
    "从当前层级向内展开，退回时保留父目录。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const pathReverseFlowCase = study({
  id: "CRAFT-183",
  slug: "path-reverse-flow",
  category: "nav",
  title: text("Path Reverse", "路径反向"),
  hint: text("Reverse the direction", "调转路径方向"),
  task: text(
    "The endpoints stay fixed while the marker follows the curve in reverse.",
    "端点保持不动，标记沿曲线返回起点。",
  ),
  how: text(
    "The endpoints stay fixed while the marker follows the curve in reverse.",
    "端点保持不动，标记沿曲线返回起点。",
  ),
  scenes: ldScenes,
  duration: 490,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Directional graphs and file relationships",
    "有方向的关系图与条目归属",
  ),
  avoid: text(
    "Dense diagrams that require all links to stay visible",
    "关系很多且需要同时核对全部连线",
  ),
});
export const pauseBatchQueueCase = study({
  id: "CRAFT-184",
  slug: "pause-batch-queue",
  category: "feedback",
  title: text("Pause Batch", "批量暂停"),
  hint: text("Pause the queue", "暂停处理队列"),
  task: text(
    "The count freezes on pause and resumes at the next item.",
    "暂停冻结已完成的数量，继续时从下一项开始。",
  ),
  how: text(
    "The count freezes on pause and resumes at the next item.",
    "暂停冻结已完成的数量，继续时从下一项开始。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Local progress that can pause or stop", "可暂停或中止的本地进度"),
  avoid: text("Before a worker acknowledges a stop", "实际任务尚未确认中止时"),
});
export const popupOriginSpringCase = study({
  id: "CRAFT-185",
  slug: "popup-origin-spring",
  category: "nav",
  title: text("Popup Origin", "弹层来源"),
  hint: text("Open a tip from each anchor", "从三个不同的锚点打开提示"),
  task: text(
    "The tip expands directly above each trigger with a matching origin.",
    "提示从当前按钮上方展开，变化的原点对准手指。",
  ),
  how: text(
    "The tip expands directly above each trigger with a matching origin.",
    "提示从当前按钮上方展开，变化的原点对准手指。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const portCableMatchCase = study({
  id: "CRAFT-186",
  slug: "port-cable-match",
  category: "control",
  title: text("Port Match", "多端口配线"),
  hint: text("Connect matching ports", "连接两个匹配的端口"),
  task: text(
    "A plug travels from output to input and retracts on disconnect.",
    "连线从输出端延伸到输入端，断开时收回插头。",
  ),
  how: text(
    "A plug travels from output to input and retracts on disconnect.",
    "连线从输出端延伸到输入端，断开时收回插头。",
  ),
  scenes: ldScenes,
  duration: 490,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Directional graphs and file relationships",
    "有方向的关系图与条目归属",
  ),
  avoid: text(
    "Dense diagrams that require all links to stay visible",
    "关系很多且需要同时核对全部连线",
  ),
});
export const posterFormatRatioCase = study({
  id: "CRAFT-187",
  slug: "poster-format-ratio",
  category: "media",
  title: text("Poster Format", "模板换版"),
  hint: text("Resize the poster", "改变海报比例"),
  task: text(
    "Resize from the center and keep the label at the lower left.",
    "以画面中心为基准改变宽度，文字始终贴着左下角。",
  ),
  how: text(
    "Resize from the center and keep the label at the lower left.",
    "以画面中心为基准改变宽度，文字始终贴着左下角。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const posterStatusStampCase = study({
  id: "CRAFT-188",
  slug: "poster-status-stamp",
  category: "feedback",
  title: text("Poster · 04", "展览海报 · 04"),
  hint: text("Stamp the proof", "给校样盖上状态戳"),
  task: text(
    "The stamp settles onto the proof and lifts on recall.",
    "状态戳从略大的尺寸压到校样上，撤回时抬起。",
  ),
  how: text(
    "The stamp settles onto the proof and lifts on recall.",
    "状态戳从略大的尺寸压到校样上，撤回时抬起。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Editing, context switches and reversible actions",
    "文档编辑、状态切换与可撤销操作",
  ),
  avoid: text("Destructive irreversible changes", "无法撤销且后果严重的变更"),
});
export const previewExpandTileCase = study({
  id: "CRAFT-189",
  slug: "preview-expand-tile",
  category: "media",
  title: text("Preview Expand", "缩略图展开"),
  hint: text("Expand a thumbnail", "将缩略图展开至全幅"),
  task: text(
    "The same composition grows around its center.",
    "同一画面在三档尺寸间连续过渡，中心保持不动。",
  ),
  how: text(
    "The same composition grows around its center.",
    "同一画面在三档尺寸间连续过渡，中心保持不动。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const projectActionStripCase = study({
  id: "CRAFT-190",
  slug: "project-action-strip",
  category: "nav",
  title: text("Swiss Motion", "项目 · 瑞士动效"),
  hint: text("Reveal project actions", "展开项目操作"),
  task: text(
    "Reveal the project actions and see changes in place.",
    "打开当前项目的操作栏，选择后在原处更新项目状态。",
  ),
  how: text(
    "Reveal the project actions and see changes in place.",
    "打开当前项目的操作栏，选择后在原处更新项目状态。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Inspecting context inside a list",
    "列表内补充上下文，减少页面往返",
  ),
  avoid: text("Side-by-side reading of long documents", "必须同时比较多段长文"),
});
export const promptJoinMergeCase = study({
  id: "CRAFT-191",
  slug: "prompt-join-merge",
  category: "control",
  title: text("Prompt Join", "提示词拼装"),
  hint: text("Join two prompt fragments", "组合两段提示词"),
  task: text(
    "Two prompt fragments join in order and separate again.",
    "两个片段按原顺序接成一句，拆开后恢复原位。",
  ),
  how: text(
    "Two prompt fragments join in order and separate again.",
    "两个片段按原顺序接成一句，拆开后恢复原位。",
  ),
  scenes: ldScenes,
  duration: 490,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Directional graphs and file relationships",
    "有方向的关系图与条目归属",
  ),
  avoid: text(
    "Dense diagrams that require all links to stay visible",
    "关系很多且需要同时核对全部连线",
  ),
});
export const proofFocusDimCase = study({
  id: "CRAFT-192",
  slug: "proof-focus-dim",
  category: "feedback",
  title: text("Proof Focus", "校对聚光"),
  hint: text("Move between sentences", "在句子间移动焦点"),
  task: text(
    "The active sentence stays dark as other lines recede.",
    "激活句保留原色，其余句子降低对比度。",
  ),
  how: text(
    "The active sentence stays dark as other lines recede.",
    "激活句保留原色，其余句子降低对比度。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Reading, proofing and organising ordered items",
    "阅读、校对和整理有序条目",
  ),
  avoid: text("Single-record views", "只显示一条记录的视图"),
});
export const queryRangeBrushCase = study({
  id: "CRAFT-193",
  slug: "query-range-brush",
  category: "control",
  title: text("Query Range", "区间刷选"),
  hint: text("Narrow the query range", "缩小查询的日期范围"),
  task: text(
    "Handles bracket the selected months while the others dim.",
    "两端手柄圈定月份，范围外的柱形退后。",
  ),
  how: text(
    "Handles bracket the selected months while the others dim.",
    "两端手柄圈定月份，范围外的柱形退后。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const quietPageVeilCase = study({
  id: "CRAFT-194",
  slug: "quiet-page-veil",
  category: "nav",
  title: text("Quiet Mode", "纯净阅读模式"),
  hint: text("Quiet the page", "收起阅读干扰"),
  task: text(
    "Fade the header and notes while the text stays fixed.",
    "页眉和脚注淡出，正文保留在原位。",
  ),
  how: text(
    "Fade the header and notes while the text stays fixed.",
    "页眉和脚注淡出，正文保留在原位。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Editing, context switches and reversible actions",
    "文档编辑、状态切换与可撤销操作",
  ),
  avoid: text("Destructive irreversible changes", "无法撤销且后果严重的变更"),
});
export const quizAnswerRevealCase = study({
  id: "CRAFT-195",
  slug: "quiz-answer-reveal",
  category: "feedback",
  title: text("Quiz Reveal", "测验揭晓"),
  hint: text("Reveal the answer", "看答案，再试一次"),
  task: text(
    "Try answering before revealing the explanation. Return to retry.",
    "先想一想，再展开答案。返回后问题仍在原处。",
  ),
  how: text(
    "Try answering before revealing the explanation. Return to retry.",
    "先想一想，再展开答案。返回后问题仍在原处。",
  ),
  scenes: ldScenes,
  duration: 465,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Two closely related pieces of content", "上下文紧密的两段内容"),
  avoid: text(
    "Proofreading two versions side by side",
    "需要并排校对原文和修改稿",
  ),
});
export const quoteBookPullCase = study({
  id: "CRAFT-196",
  slug: "quote-book-pull",
  category: "media",
  title: text("Quote Pull", "引文摘录"),
  hint: text("Pull out a quote", "从原句拉出引文"),
  task: text(
    "Preserve the original while revealing the source of a quotation.",
    "保留原句，抽出的引文附带出处。",
  ),
  how: text(
    "Preserve the original while revealing the source of a quotation.",
    "保留原句，抽出的引文附带出处。",
  ),
  scenes: ldScenes,
  duration: 415,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Browsing related items in a small space",
    "在固定空间浏览关联内容",
  ),
  avoid: text("Editing multiple documents at once", "需要同时编辑的多份文稿"),
});
export const quoteQuestionFlipCase = study({
  id: "CRAFT-197",
  slug: "quote-question-flip",
  category: "media",
  title: text("Quote Flip", "引文反问"),
  hint: text("Turn a quote into a question", "从摘录翻到追问"),
  task: text(
    "Keep the excerpt and its question on opposite sides.",
    "原句和追问放在同一张卡的两面。",
  ),
  how: text(
    "Keep the excerpt and its question on opposite sides.",
    "原句和追问放在同一张卡的两面。",
  ),
  scenes: ldScenes,
  duration: 465,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Two closely related pieces of content", "上下文紧密的两段内容"),
  avoid: text(
    "Proofreading two versions side by side",
    "需要并排校对原文和修改稿",
  ),
});
export const readingDepthTrackCase = study({
  id: "CRAFT-198",
  slug: "reading-depth-track",
  category: "feedback",
  title: text("Depth Track", "阅读深度"),
  hint: text("Jump between sections", "读到不同章节，看看进度"),
  task: text(
    "Progress follows the selected section along the reading direction.",
    "章节切换时，进度条沿阅读方向移动。",
  ),
  how: text(
    "Progress follows the selected section along the reading direction.",
    "章节切换时，进度条沿阅读方向移动。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const readingDeskSpreadCase = study({
  id: "CRAFT-199",
  slug: "reading-desk-spread",
  category: "media",
  title: text("Desk Spread", "案头双页"),
  hint: text("Open a facing spread", "展开为双页阅读"),
  task: text(
    "Move the first page left as its neighbor opens at the fold.",
    "左页移到左侧，右页围绕中缝打开。",
  ),
  how: text(
    "Move the first page left as its neighbor opens at the fold.",
    "左页移到左侧，右页围绕中缝打开。",
  ),
  scenes: ldScenes,
  duration: 540,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Browsing related items in a small space",
    "在固定空间浏览关联内容",
  ),
  avoid: text("Editing multiple documents at once", "需要同时编辑的多份文稿"),
});
export const readingVeilBarCase = study({
  id: "CRAFT-200",
  slug: "reading-veil-bar",
  category: "nav",
  title: text("Reading View", "沉浸阅读"),
  hint: text("Reveal reading tools", "呼出阅读工具"),
  task: text(
    "Progress and type controls rise from below the text.",
    "阅读进度和字号控件贴近正文下缘出现。",
  ),
  how: text(
    "Progress and type controls rise from below the text.",
    "阅读进度和字号控件贴近正文下缘出现。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Editing, context switches and reversible actions",
    "文档编辑、状态切换与可撤销操作",
  ),
  avoid: text("Destructive irreversible changes", "无法撤销且后果严重的变更"),
});
export const flashcardRecallFlipCase = study({
  id: "CRAFT-201",
  slug: "flashcard-recall-flip",
  category: "media",
  title: text("Recall Card", "复习揭晓"),
  hint: text("Recall a term", "翻卡自测术语"),
  task: text(
    "Flip from a term to its definition, then return to practice again.",
    "翻面显示定义，翻回即可再练习。",
  ),
  how: text(
    "Flip from a term to its definition, then return to practice again.",
    "翻面显示定义，翻回即可再练习。",
  ),
  scenes: ldScenes,
  duration: 465,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Two closely related pieces of content", "上下文紧密的两段内容"),
  avoid: text(
    "Proofreading two versions side by side",
    "需要并排校对原文和修改稿",
  ),
});
export const clozeRecallGapsCase = study({
  id: "CRAFT-202",
  slug: "cloze-recall-gaps",
  category: "feedback",
  title: text("Recall Gaps", "完形填空"),
  hint: text("Reveal each missing word", "逐个揭开空缺"),
  task: text(
    "Tap a gap to reveal a word and tap again to cover it.",
    "点按空白处揭晓原词，再点一次可重新遮住。",
  ),
  how: text(
    "Tap a gap to reveal a word and tap again to cover it.",
    "点按空白处揭晓原词，再点一次可重新遮住。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Reading, proofing and organising ordered items",
    "阅读、校对和整理有序条目",
  ),
  avoid: text("Single-record views", "只显示一条记录的视图"),
});
export const referenceCopyChipCase = study({
  id: "CRAFT-203",
  slug: "reference-copy-chip",
  category: "feedback",
  title: text("Citation", "BibTeX 引用"),
  hint: text("Copy a citation", "复制一条引用"),
  task: text(
    "Copy BibTeX or select the citation manually when clipboard access is denied.",
    "点击复制 BibTeX，若浏览器拒绝访问，可直接选择原文复制。",
  ),
  how: text(
    "Copy BibTeX or select the citation manually when clipboard access is denied.",
    "点击复制 BibTeX，若浏览器拒绝访问，可直接选择原文复制。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Inline feedback and reference checks", "就地反馈与核对引用"),
  avoid: text("Long jobs tracked across pages", "需要跨页追踪的长任务"),
});
export const refreshProofStampCase = study({
  id: "CRAFT-204",
  slug: "refresh-proof-stamp",
  category: "feedback",
  title: text("Text comparison", "内容核对"),
  hint: text("Check file contents", "核对文件内容"),
  task: text(
    "Compare text with a reference and check again after editing.",
    "与样本逐字对照，改动后可重新检查。",
  ),
  how: text(
    "Compare text with a reference and check again after editing.",
    "与样本逐字对照，改动后可重新检查。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Inline feedback and reference checks", "就地反馈与核对引用"),
  avoid: text("Long jobs tracked across pages", "需要跨页追踪的长任务"),
});
export const replyInlineAttachCase = study({
  id: "CRAFT-205",
  slug: "reply-inline-attach",
  category: "feedback",
  title: text("Comment · Anna", "评论 · @林知夏"),
  hint: text("Reply in place", "就地回复这条评论"),
  task: text(
    "Type under the original comment and add a local reply to the same thread.",
    "输入框从原评论下方展开，提交后回复留在同一条讨论里。",
  ),
  how: text(
    "Type under the original comment and add a local reply to the same thread.",
    "输入框从原评论下方展开，提交后回复留在同一条讨论里。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Short inline edits", "短文本的就地编辑"),
  avoid: text("Long articles or concurrent editing", "多段正文或多人同时编辑"),
});
export const reportRefreshPulseCase = study({
  id: "CRAFT-206",
  slug: "report-refresh-pulse",
  category: "feedback",
  title: text("Report Refresh", "报告刷新"),
  hint: text("Inspect three snapshots", "比较一天内的三次快照"),
  task: text(
    "Keep the number aligned as the series changes with the snapshot.",
    "切换时保留旧读数的位置，曲线和当前快照同时更新。",
  ),
  how: text(
    "Keep the number aligned as the series changes with the snapshot.",
    "切换时保留旧读数的位置，曲线和当前快照同时更新。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const reportRowRevealCase = study({
  id: "CRAFT-207",
  slug: "report-row-reveal",
  category: "nav",
  title: text("Report Summary", "季度汇总"),
  hint: text("Inspect this quarter", "展开季度数据"),
  task: text(
    "Keep the total in view while inspecting its three parts.",
    "总计保留在顶部，展开核对三项组成。",
  ),
  how: text(
    "Keep the total in view while inspecting its three parts.",
    "总计保留在顶部，展开核对三项组成。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Inspecting context inside a list",
    "列表内补充上下文，减少页面往返",
  ),
  avoid: text("Side-by-side reading of long documents", "必须同时比较多段长文"),
});
export const diffResolveMergeCase = study({
  id: "CRAFT-208",
  slug: "diff-resolve-merge",
  category: "feedback",
  title: text("Resolve Diff", "冲突合并"),
  hint: text("Resolve the conflicting edit", "选择保留哪一版修改"),
  task: text(
    "Preview the resulting text from one side or both.",
    "选择一侧或保留两侧内容，先看合并结果。",
  ),
  how: text(
    "Preview the resulting text from one side or both.",
    "选择一侧或保留两侧内容，先看合并结果。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const caretDraftRestoreCase = study({
  id: "CRAFT-209",
  slug: "caret-draft-restore",
  category: "feedback",
  title: text("Draft Recovery", "未发布草稿"),
  hint: text("Recover the draft and caret", "恢复草稿和光标"),
  task: text(
    "Resume where you left off. Closing the draft remembers its selection.",
    "恢复后接着上次的位置输入，收起时记住当前选区。",
  ),
  how: text(
    "Resume where you left off. Closing the draft remembers its selection.",
    "恢复后接着上次的位置输入，收起时记住当前选区。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Short inline edits", "短文本的就地编辑"),
  avoid: text("Long articles or concurrent editing", "多段正文或多人同时编辑"),
});
export const restoreLockSealCase = study({
  id: "CRAFT-210",
  slug: "restore-lock-seal",
  category: "feedback",
  title: text("Locked Snapshot", "锁定快照"),
  hint: text("Unlock a snapshot", "解锁历史快照"),
  task: text(
    "The shackle lifts before restore becomes available.",
    "锁扣向上弹开后恢复操作才能使用。",
  ),
  how: text(
    "The shackle lifts before restore becomes available.",
    "锁扣向上弹开后恢复操作才能使用。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Editing, context switches and reversible actions",
    "文档编辑、状态切换与可撤销操作",
  ),
  avoid: text("Destructive irreversible changes", "无法撤销且后果严重的变更"),
});
export const resultReturnBackCase = study({
  id: "CRAFT-211",
  slug: "result-return-back",
  category: "nav",
  title: text("Result Return", "返回定位"),
  hint: text("Return to the same result", "返回时找回刚看的结果"),
  task: text(
    "Going back briefly highlights the original search result.",
    "详情退回后，原条目短暂提亮。",
  ),
  how: text(
    "Going back briefly highlights the original search result.",
    "详情退回后，原条目短暂提亮。",
  ),
  scenes: ldScenes,
  duration: 465,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Two closely related pieces of content", "上下文紧密的两段内容"),
  avoid: text(
    "Proofreading two versions side by side",
    "需要并排校对原文和修改稿",
  ),
});
export const returnMarkAnchorCase = study({
  id: "CRAFT-212",
  slug: "return-mark-anchor",
  category: "nav",
  title: text("Essay View", "长文阅读"),
  hint: text("Mark and return", "标记阅读位置，跳转再返回"),
  task: text(
    "The page changes while the original bookmark stays in view.",
    "页码随跳转改变，标记始终指向原页。",
  ),
  how: text(
    "The page changes while the original bookmark stays in view.",
    "页码随跳转改变，标记始终指向原页。",
  ),
  scenes: ldScenes,
  duration: 465,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Two closely related pieces of content", "上下文紧密的两段内容"),
  avoid: text(
    "Proofreading two versions side by side",
    "需要并排校对原文和修改稿",
  ),
});
export const reviewReturnCardCase = study({
  id: "CRAFT-213",
  slug: "review-return-card",
  category: "feedback",
  title: text("Review Mode", "校对视图"),
  hint: text("Finish a review", "校对后返回清单"),
  task: text(
    "The passage returns to its list position with its new status.",
    "当前文段缩回清单，原位显示校对结果。",
  ),
  how: text(
    "The passage returns to its list position with its new status.",
    "当前文段缩回清单，原位显示校对结果。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Editing, context switches and reversible actions",
    "文档编辑、状态切换与可撤销操作",
  ),
  avoid: text("Destructive irreversible changes", "无法撤销且后果严重的变更"),
});
export const revisionTrackBarCase = study({
  id: "CRAFT-214",
  slug: "revision-track-bar",
  category: "nav",
  title: text("Revision Track", "版本轨迹"),
  hint: text("Inspect the revision history", "沿时间线查看修订"),
  task: text(
    "Move along the revision axis to reveal each change.",
    "时间游标沿版本轴移动，下方展示对应变更。",
  ),
  how: text(
    "Move along the revision axis to reveal each change.",
    "时间游标沿版本轴移动，下方展示对应变更。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const sentencePairAlignCase = study({
  id: "CRAFT-215",
  slug: "sentence-pair-align",
  category: "nav",
  title: text("Sentence Pair", "双语对齐"),
  hint: text("Pair the translations", "切换双语对照"),
  task: text(
    "Translations come into alignment while the originals stay fixed.",
    "原句保持不动，对应译文移到同一行。",
  ),
  how: text(
    "Translations come into alignment while the originals stay fixed.",
    "原句保持不动，对应译文移到同一行。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Reading, proofing and organising ordered items",
    "阅读、校对和整理有序条目",
  ),
  avoid: text("Single-record views", "只显示一条记录的视图"),
});
export const serialReadChapterCase = study({
  id: "CRAFT-216",
  slug: "serial-read-chapter",
  category: "nav",
  title: text("Serial Read", "连载章节"),
  hint: text("Switch between chapters", "切换章节，保留各自的进度"),
  task: text(
    "Returning to a chapter restores that chapter’s position.",
    "重新打开章节会显示该章自己的阅读进度。",
  ),
  how: text(
    "Returning to a chapter restores that chapter’s position.",
    "重新打开章节会显示该章自己的阅读进度。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const shelfFlowRowCase = study({
  id: "CRAFT-217",
  slug: "shelf-flow-row",
  category: "media",
  title: text("Shelf Flow", "书脊流动"),
  hint: text("Browse adjacent volumes", "浏览相邻卷册"),
  task: text(
    "Narrow spines expand into readable titles in order.",
    "窄条展开成可读标题，原顺序保持不变。",
  ),
  how: text(
    "Narrow spines expand into readable titles in order.",
    "窄条展开成可读标题，原顺序保持不变。",
  ),
  scenes: ldScenes,
  duration: 415,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Browsing related items in a small space",
    "在固定空间浏览关联内容",
  ),
  avoid: text("Editing multiple documents at once", "需要同时编辑的多份文稿"),
});
export const snapshotRollFilmCase = study({
  id: "CRAFT-218",
  slug: "snapshot-roll-film",
  category: "media",
  title: text("Snapshot Roll", "快照胶片"),
  hint: text("Arrange snapshots by time", "把修订快照铺成时间线"),
  task: text(
    "Spread revision snapshots in time order, newest last.",
    "从最近的一版展开，按时间顺序核对先后。",
  ),
  how: text(
    "Spread revision snapshots in time order, newest last.",
    "从最近的一版展开，按时间顺序核对先后。",
  ),
  scenes: ldScenes,
  duration: 415,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Browsing related items in a small space",
    "在固定空间浏览关联内容",
  ),
  avoid: text("Editing multiple documents at once", "需要同时编辑的多份文稿"),
});
export const sortExitGlideCase = study({
  id: "CRAFT-219",
  slug: "sort-exit-glide",
  category: "feedback",
  title: text("Completed Exit", "待办归位"),
  hint: text("Hide completed tasks", "隐藏已完成的任务"),
  task: text(
    "Completed tasks collapse while unfinished work retains its order.",
    "已完成行退出后，剩余任务合拢，恢复时保留顺序。",
  ),
  how: text(
    "Completed tasks collapse while unfinished work retains its order.",
    "已完成行退出后，剩余任务合拢，恢复时保留顺序。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Inspecting context inside a list",
    "列表内补充上下文，减少页面往返",
  ),
  avoid: text("Side-by-side reading of long documents", "必须同时比较多段长文"),
});
export const sourceStitchJoinCase = study({
  id: "CRAFT-220",
  slug: "source-stitch-join",
  category: "media",
  title: text("Source Stitch", "摘录拼合"),
  hint: text("Join the two excerpts", "把两段摘录连在一起"),
  task: text(
    "Fragments settle into a single line in reading order.",
    "并排的原句合并后保留阅读顺序。",
  ),
  how: text(
    "Fragments settle into a single line in reading order.",
    "并排的原句合并后保留阅读顺序。",
  ),
  scenes: ldScenes,
  duration: 490,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Directional graphs and file relationships",
    "有方向的关系图与条目归属",
  ),
  avoid: text(
    "Dense diagrams that require all links to stay visible",
    "关系很多且需要同时核对全部连线",
  ),
});
export const splitSpineHingeCase = study({
  id: "CRAFT-221",
  slug: "split-spine-hinge",
  category: "media",
  title: text("Split Spine", "中缝开合"),
  hint: text("Open at the spine", "沿中缝打开封面"),
  task: text(
    "Rotate around the hinge and reveal the inside past halfway.",
    "封面沿固定中缝旋转，越过中点后露出内页。",
  ),
  how: text(
    "Rotate around the hinge and reveal the inside past halfway.",
    "封面沿固定中缝旋转，越过中点后露出内页。",
  ),
  scenes: ldScenes,
  duration: 540,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Browsing related items in a small space",
    "在固定空间浏览关联内容",
  ),
  avoid: text("Editing multiple documents at once", "需要同时编辑的多份文稿"),
});
export const suggestJoinPillCase = study({
  id: "CRAFT-222",
  slug: "suggest-join-pill",
  category: "control",
  title: text("Suggested · #calm", "推荐标签 · #极简"),
  hint: text("Adopt a suggested tag", "采纳一条推荐标签"),
  task: text(
    "The suggestion moves into the chosen set and can be undone.",
    "建议标签离开候选区，在已选标签末尾落位。",
  ),
  how: text(
    "The suggestion moves into the chosen set and can be undone.",
    "建议标签离开候选区，在已选标签末尾落位。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Editing, context switches and reversible actions",
    "文档编辑、状态切换与可撤销操作",
  ),
  avoid: text("Destructive irreversible changes", "无法撤销且后果严重的变更"),
});
export const summaryCancelStopCase = study({
  id: "CRAFT-223",
  slug: "summary-cancel-stop",
  category: "feedback",
  title: text("Summary Stop", "摘要中止"),
  hint: text("Stop a summary", "中止摘要生成"),
  task: text(
    "Stopping preserves progress until you start over.",
    "中止会保留当前进度，重新生成时从头开始。",
  ),
  how: text(
    "Stopping preserves progress until you start over.",
    "中止会保留当前进度，重新生成时从头开始。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Local progress that can pause or stop", "可暂停或中止的本地进度"),
  avoid: text("Before a worker acknowledges a stop", "实际任务尚未确认中止时"),
});
export const tabContourGlideCase = study({
  id: "CRAFT-224",
  slug: "tab-contour-glide",
  category: "nav",
  title: text("Tab Contour", "轮廓标签栏"),
  hint: text("Slide across the tabs", "沿着标签滑动选中块"),
  task: text(
    "The highlight travels to the selected tab before the new view settles.",
    "切换视图时选中块连续滑动，内容随后到位。",
  ),
  how: text(
    "The highlight travels to the selected tab before the new view settles.",
    "切换视图时选中块连续滑动，内容随后到位。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const tagRemainderPillCase = study({
  id: "CRAFT-225",
  slug: "tag-remainder-pill",
  category: "nav",
  title: text("Fluid Tags", "自适应标签"),
  hint: text("Reveal the remaining tags", "展开剩余标签"),
  task: text(
    "Keep one line at rest. Expand to reveal the remaining tags in order.",
    "紧凑时只显示一行，展开后保留原有顺序。",
  ),
  how: text(
    "Keep one line at rest. Expand to reveal the remaining tags in order.",
    "紧凑时只显示一行，展开后保留原有顺序。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Editing, context switches and reversible actions",
    "文档编辑、状态切换与可撤销操作",
  ),
  avoid: text("Destructive irreversible changes", "无法撤销且后果严重的变更"),
});
export const taskDockMinimizeCase = study({
  id: "CRAFT-226",
  slug: "task-dock-minimize",
  category: "feedback",
  title: text("Export Bundle", "导出 359 个组件"),
  hint: text("Dock the task", "把任务停靠到角落"),
  task: text(
    "The task carries its progress to the lower corner and expands in place.",
    "进度与任务一同缩到右下角，展开时回到原位置。",
  ),
  how: text(
    "The task carries its progress to the lower corner and expands in place.",
    "进度与任务一同缩到右下角，展开时回到原位置。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Editing, context switches and reversible actions",
    "文档编辑、状态切换与可撤销操作",
  ),
  avoid: text("Destructive irreversible changes", "无法撤销且后果严重的变更"),
});
export const thenNowToggleCase = study({
  id: "CRAFT-227",
  slug: "then-now-toggle",
  category: "media",
  title: text("Then & Now", "今昔对比"),
  hint: text("Compare three annual layouts", "回看三个年份的版式"),
  task: text(
    "Use a fixed baseline to compare scale and spacing across years.",
    "年份切换时沿同一条基线比较字号与留白。",
  ),
  how: text(
    "Use a fixed baseline to compare scale and spacing across years.",
    "年份切换时沿同一条基线比较字号与留白。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const thoughtCardRiseCase = study({
  id: "CRAFT-228",
  slug: "thought-card-rise",
  category: "feedback",
  title: text("Thought Card", "灵感浮卡"),
  hint: text("Save a thought and undo", "收起一条灵感，随后撤回"),
  task: text(
    "The draft shrinks into the inbox and can be retrieved.",
    "原文缩到收件箱一角，撤回可取回原句。",
  ),
  how: text(
    "The draft shrinks into the inbox and can be retrieved.",
    "原文缩到收件箱一角，撤回可取回原句。",
  ),
  scenes: ldScenes,
  duration: 465,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Two closely related pieces of content", "上下文紧密的两段内容"),
  avoid: text(
    "Proofreading two versions side by side",
    "需要并排校对原文和修改稿",
  ),
});
export const threadSwitchSlideCase = study({
  id: "CRAFT-229",
  slug: "thread-switch-slide",
  category: "nav",
  title: text("Thread Switch", "会话切换"),
  hint: text("Switch conversations", "左右切换会话"),
  task: text(
    "Messages enter in tab order with a separate unread count per thread.",
    "会话内容沿切换方向移动，并保留每个会话的未读数。",
  ),
  how: text(
    "Messages enter in tab order with a separate unread count per thread.",
    "会话内容沿切换方向移动，并保留每个会话的未读数。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const tocAnchorRailCase = study({
  id: "CRAFT-230",
  slug: "toc-anchor-rail",
  category: "nav",
  title: text("TOC Anchor", "目录落点"),
  hint: text("Follow a section link", "沿目录跳转到正文位置"),
  task: text(
    "The anchor marker and page number advance together.",
    "左侧锚点和页码同时更新。",
  ),
  how: text(
    "The anchor marker and page number advance together.",
    "左侧锚点和页码同时更新。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const tocDedupeCollapseCase = study({
  id: "CRAFT-231",
  slug: "toc-dedupe-collapse",
  category: "feedback",
  title: text("Unique Headings", "章节去重"),
  hint: text("Collapse duplicate entries", "合并目录中的重复条目"),
  task: text(
    "Collapse equal titles into a count and expand to inspect page numbers.",
    "相同标题合并成一行并显示数量，展开可查看各自页码。",
  ),
  how: text(
    "Collapse equal titles into a count and expand to inspect page numbers.",
    "相同标题合并成一行并显示数量，展开可查看各自页码。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Inspecting context inside a list",
    "列表内补充上下文，减少页面往返",
  ),
  avoid: text("Side-by-side reading of long documents", "必须同时比较多段长文"),
});
export const topicLandingCardCase = study({
  id: "CRAFT-232",
  slug: "topic-landing-card",
  category: "media",
  title: text("Topic Landing", "专题落位"),
  hint: text("Open the topic index", "从专题标题进入目录"),
  task: text(
    "Open chapter titles beside the topic without losing the title.",
    "在原位展开专题章节，收起后保留专题名称。",
  ),
  how: text(
    "Open chapter titles beside the topic without losing the title.",
    "在原位展开专题章节，收起后保留专题名称。",
  ),
  scenes: ldScenes,
  duration: 415,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Browsing related items in a small space",
    "在固定空间浏览关联内容",
  ),
  avoid: text("Editing multiple documents at once", "需要同时编辑的多份文稿"),
});
export const tracePathDrawCase = study({
  id: "CRAFT-233",
  slug: "trace-path-draw",
  category: "media",
  title: text("Trace Path", "路径勾勒"),
  hint: text("Trace the route", "从起点描到终点"),
  task: text(
    "Draw a curved path and reverse it with a second click.",
    "沿曲线描出路径，途中再次点击即可反向。",
  ),
  how: text(
    "Draw a curved path and reverse it with a second click.",
    "沿曲线描出路径，途中再次点击即可反向。",
  ),
  scenes: ldScenes,
  duration: 490,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Directional graphs and file relationships",
    "有方向的关系图与条目归属",
  ),
  avoid: text(
    "Dense diagrams that require all links to stay visible",
    "关系很多且需要同时核对全部连线",
  ),
});
export const typeHistoryUndoCase = study({
  id: "CRAFT-234",
  slug: "type-history-undo",
  category: "control",
  title: text("Type History", "排版历史"),
  hint: text("Step backward through edits", "撤回两次字号修改"),
  task: text(
    "Compare two earlier sizes and return to the latest edit.",
    "回看每次修改后的字号，最后可返回最新结果。",
  ),
  how: text(
    "Compare two earlier sizes and return to the latest edit.",
    "回看每次修改后的字号，最后可返回最新结果。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const typeResetSpringCase = study({
  id: "CRAFT-235",
  slug: "type-reset-spring",
  category: "control",
  title: text("Type Reset", "一键复位"),
  hint: text("Restore the default spacing", "还原默认排版"),
  task: text(
    "Reset tracking and line spacing together in a live type sample.",
    "字距和行距同时恢复，正文仍然可读。",
  ),
  how: text(
    "Reset tracking and line spacing together in a live type sample.",
    "字距和行距同时恢复，正文仍然可读。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const versionRestoreScrubCase = study({
  id: "CRAFT-236",
  slug: "version-restore-scrub",
  category: "feedback",
  title: text("Snapshot · #08", "历史快照 · #08"),
  hint: text("Restore a revision", "恢复一个历史版本"),
  task: text(
    "Restore the old title and keep a path back to the latest version.",
    "恢复时替换当前标题，保留可撤销的上一版。",
  ),
  how: text(
    "Restore the old title and keep a path back to the latest version.",
    "恢复时替换当前标题，保留可撤销的上一版。",
  ),
  scenes: ldScenes,
  duration: 420,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Editing, context switches and reversible actions",
    "文档编辑、状态切换与可撤销操作",
  ),
  avoid: text("Destructive irreversible changes", "无法撤销且后果严重的变更"),
});
export const weekRecapCardCase = study({
  id: "CRAFT-237",
  slug: "week-recap-card",
  category: "media",
  title: text("Weekly Recap", "本周回顾"),
  hint: text("Inspect a week", "展开一周的记录"),
  task: text(
    "The weekly total opens into seven daily counts.",
    "周总量与每天的分布共用同一组数据。",
  ),
  how: text(
    "The weekly total opens into seven daily counts.",
    "周总量与每天的分布共用同一组数据。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Comparisons and progress on one scale", "同一量纲下的对比和进展"),
  avoid: text("Uncertain totals", "无法给出可靠分母的估算"),
});
export const wordWrapBreatheCase = study({
  id: "CRAFT-238",
  slug: "word-wrap-breathe",
  category: "control",
  title: text("Word Wrap", "换行呼吸"),
  hint: text("Adjust the text column", "改变栏宽，观察换行"),
  task: text(
    "Adjust column width and watch the same paragraph reflow.",
    "连续改变栏宽，让同一段文字重新折行。",
  ),
  how: text(
    "Adjust column width and watch the same paragraph reflow.",
    "连续改变栏宽，让同一段文字重新折行。",
  ),
  scenes: ldScenes,
  duration: 370,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text(
    "Comparing mutually exclusive settings",
    "可预览的互斥选项与分组比较",
  ),
  avoid: text(
    "Filters that allow simultaneous selections",
    "需要同时选择多个条件的筛选",
  ),
});
export const yearBridgeSpanCase = study({
  id: "CRAFT-239",
  slug: "year-bridge-span",
  category: "nav",
  title: text("Year Bridge", "跨年桥接"),
  hint: text("Step across New Year", "跨过十二月的最后一天"),
  task: text(
    "The date strip advances one day as the year changes.",
    "日期带向前滑一天，年份在跨过午夜时更新。",
  ),
  how: text(
    "The date strip advances one day as the year changes.",
    "日期带向前滑一天，年份在跨过午夜时更新。",
  ),
  scenes: ldScenes,
  duration: 470,
  second: ["speed", "Playback rate", "过渡速度", "%", 65, 145, 100],
  use: text("Paging and date navigation", "跨页查找和时间导航"),
  avoid: text("Entering a long exact identifier", "需要精确键入很长编号的场景"),
});

export const spiralNotebookFlipCase = study({
  id: "CRAFT-240",
  slug: "spiral-notebook-flip",
  category: "media",
  title: text("Spiral Notebook Flip", "活页线圈本"),
  hint: text("Drag left to turn a page", "向左拖动翻页"),
  task: text(
    "The rings stay still. Going back seats the previous sheet on the same hinge.",
    "翻页时线圈留在原位，往回翻时上一页沿同一条折线落回。",
  ),
  how: text(
    "The rings stay still. Going back seats the previous sheet on the same hinge.",
    "翻页时线圈留在原位，往回翻时上一页沿同一条折线落回。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["night", "Night", "暗色"],
  ],
  duration: 560,
  second: ["depth", "Perspective depth", "翻页景深", "", 10, 32, 18],
  use: text("Multi-page stories and guides.", "分步阅读与手册翻页。"),
  avoid: text("Long continuous documents.", "长篇连续滚动文档。"),
});
export const waxSealPressCase = study({
  id: "CRAFT-241",
  slug: "wax-seal-press",
  category: "feedback",
  title: text("Wax Seal Press", "火漆印章"),
  hint: text("Press the stamp, then unseal", "按下印柄，再揭开封印"),
  task: text(
    "Wax spreads on contact and stays behind as the handle rises.",
    "印柄碰到纸面时火漆才铺开，抬起时印记留在纸上。",
  ),
  how: text(
    "Drop the brass stamp onto the seal guide, bloom the wax radially with spring overshoot, then lift the handle away.",
    "黄铜印章落下触发火漆径向扩散与弹性定格，随后抬起印柄。",
  ),
  scenes: [
    ["crimson", "Crimson", "朱红"],
    ["obsidian", "Obsidian", "墨黑"],
  ],
  duration: 520,
  second: ["scale", "Seal scale", "印章放大", "%", 96, 128, 112],
  use: text("Signing and milestone confirmations.", "签约确认与里程碑封缄。"),
  avoid: text("Frequent bulk toggles.", "高频批量开关。"),
});
export const polaroidDevelopCase = study({
  id: "CRAFT-242",
  slug: "polaroid-develop",
  category: "media",
  title: text("Polaroid Develop", "拍立得显影"),
  hint: text("Press the shutter and wait", "按快门，等照片显影"),
  task: text(
    "The print clears the slot before the image comes into focus.",
    "照片先滑出狭缝，再从模糊的暗面里慢慢露出细节。",
  ),
  how: text(
    "Slide the print out with mechanical ease, then animate opacity, blur, contrast, and saturation to simulate film developing.",
    "相纸先按机械阻尼滑出，再过渡透明度与模糊模拟显影。",
  ),
  scenes: [
    ["alpine", "Alpine", "晨雾"],
    ["dusk", "Dusk", "暮色"],
  ],
  duration: 620,
  second: ["speed", "Develop speed", "显影速度", "%", 50, 180, 100],
  use: text(
    "Revealing generated images or captured memories.",
    "图像生成出片与纪念快照。",
  ),
  avoid: text("Critical real-time thumbnails.", "需要瞬时可见的缩略图。"),
});
export const stickyNoteCurlCase = study({
  id: "CRAFT-243",
  slug: "sticky-note-curl",
  category: "control",
  title: text("Sticky Note Curl", "折角便签"),
  hint: text("Peel the corner upward", "向左上方掀起纸角"),
  task: text(
    "The corner lifts first. A short tug releases the sheet.",
    "右下角跟着手指抬起，拉过一小段距离才揭走整张纸。",
  ),
  how: text(
    "Expand the curled corner on hover, then swing the note off along the top-left pin origin.",
    "悬停放大右下折角提示，点击以左上为轴掀飞退场。",
  ),
  scenes: [
    ["butter", "Butter", "淡黄"],
    ["mint", "Mint", "薄荷"],
  ],
  duration: 460,
  second: ["angle", "Peel angle", "掀角幅度", "°", 12, 42, 26],
  use: text("Lightweight memo and reminder stacks.", "轻便备忘与提醒卡片栈。"),
  avoid: text("Dense data tables.", "高密度数据表格。"),
});
export const folderTabDrawerCase = study({
  id: "CRAFT-244",
  slug: "folder-tab-drawer",
  category: "nav",
  title: text("Folder Tab Drawer", "档案抽屉"),
  hint: text("Pick a file, then close the drawer", "点选文件夹，再合上抽屉"),
  task: text(
    "The chosen folder lifts without covering its neighbors. Closed tabs leave the tab order.",
    "选中的夹页略微抬高，其余标题留在原处。收起后，键盘会跳过夹页。",
  ),
  how: text(
    "Slide the cabinet front and stacked folders smoothly in perspective; elevate the selected folder tab.",
    "抽屉前板与文件夹叠层同步前移，选中的档案夹上提。",
  ),
  scenes: [
    ["manila", "Manila", "牛皮纸"],
    ["graphite", "Graphite", "石墨"],
  ],
  duration: 460,
  second: ["pull", "Pull distance", "拉开行程", "", 8, 26, 16],
  use: text("Compact document category pickers.", "少量文档分类的抽屉导航。"),
  avoid: text("Deep nested trees.", "多层嵌套树形目录。"),
});
export const clipBinderClampCase = study({
  id: "CRAFT-245",
  slug: "clip-binder-clamp",
  category: "control",
  title: text("Binder Clip Clamp", "长尾夹"),
  hint: text("Release and close the clip", "捏开夹子，再夹紧"),
  task: text(
    "The handles move together to release the jaws. Closing them gathers the sheets.",
    "两只金属臂先向中间靠拢，夹口打开，松开后纸张重新贴合。",
  ),
  how: text(
    "Rotate the two wire handles symmetrically with spring recoil as the jaw opens and clamps the stack.",
    "双侧金属臂对称旋转并带动夹口弹性开合。",
  ),
  scenes: [
    ["steel", "Steel", "哑黑"],
    ["vermilion", "Vermilion", "朱红"],
  ],
  duration: 380,
  second: ["angle", "Arm angle", "张开角度", "°", 18, 46, 32],
  use: text(
    "Attachment pinning and lock controls.",
    "附件固定与锁定状态反馈。",
  ),
  avoid: text("Standard form checkboxes.", "常规表单多选。"),
});
export const rubberStampInkCase = study({
  id: "CRAFT-246",
  slug: "rubber-stamp-ink",
  category: "control",
  title: text("Rubber Date Stamp", "日期滚轮章"),
  hint: text("Set a date and stamp it", "拨动月日，再盖章"),
  task: text(
    "Short months clamp the day. The previous impression keeps its original date.",
    "换月时日期会收在当月最后一天，已经盖下的日期不会跟着变。",
  ),
  how: text(
    "Cycle tabular wheel buttons with spring detent, then compress the paper briefly and spring-reveal the ink mark.",
    "滚轮按键按弹性回馈切换，盖章时纸面微沉并弹出印记。",
  ),
  scenes: [
    ["date", "Date", "日期"],
    ["status", "Status", "状态"],
  ],
  duration: 420,
  second: ["lift", "Press travel", "下压行程", "", 8, 22, 14],
  use: text("Approval dates and audit logging.", "审批日期与归档日志盖章。"),
  avoid: text("Rapid keyboard date entry.", "高速纯键盘日期录入。"),
});
export const origamiCardUnfoldCase = study({
  id: "CRAFT-247",
  slug: "origami-card-unfold",
  category: "nav",
  title: text("Origami Card Unfold", "折纸卡片"),
  hint: text("Unfold the invitation", "沿两道折痕打开邀请函"),
  task: text(
    "The right leaf opens first, then the bottom leaf. Folding reverses that sequence.",
    "右半页绕竖折痕打开，下面一页再沿横折痕落下。合起时顺序反过来。",
  ),
  how: text(
    "Apply staged rotateY and rotateX transforms along opposing hinge origins with brightness shading.",
    "分别绕左边缘与上边缘分两段执行 3D 折痕展开。",
  ),
  scenes: [
    ["invite", "Invite", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 520,
  second: ["fold", "Fold angle", "折角深度", "°", 45, 88, 76],
  use: text("Progressive disclosure cards.", "渐进式披露的折叠详情卡。"),
  avoid: text("Inline text accordions.", "纯文字长列表折叠。"),
});
export const paperShredderConfirmCase = study({
  id: "CRAFT-248",
  slug: "paper-shredder-confirm",
  category: "feedback",
  title: text("Paper Shredder", "碎纸机确认"),
  hint: text("Shred and restore a draft", "把纸送入碎纸口，再恢复"),
  task: text(
    "The type keeps its size as it crosses the cutter. Strips emerge below in sequence.",
    "纸上的字保持原有大小，越过刀口的部分消失，纸条从下方依次露出。",
  ),
  how: text(
    "The type keeps its size as it crosses the cutter. Strips emerge below in sequence.",
    "纸上的字保持原有大小，越过刀口的部分消失，纸条从下方依次露出。",
  ),
  scenes: [
    ["draft", "Draft", "草稿"],
    ["secret", "Token", "密钥"],
  ],
  duration: 640,
  second: ["speed", "Shred speed", "碎纸速度", "%", 60, 160, 100],
  use: text(
    "Memorable destructive confirmations with undo.",
    "带撤销保护的销毁确认。",
  ),
  avoid: text("Deleting dozens of items rapidly.", "批量连续快速删除。"),
});
export const bookmarkRibbonPullCase = study({
  id: "CRAFT-249",
  slug: "bookmark-ribbon-pull",
  category: "feedback",
  title: text("Ribbon Bookmark", "丝带书签"),
  hint: text("Pull down to bookmark", "下拉丝带标记这一页"),
  task: text(
    "Pull past the release point to latch the ribbon, or tap to toggle it.",
    "拉到足够远再松开，丝带留在新位置。轻碰也可以切换书签。",
  ),
  how: text(
    "Stretch and translate the clipped ribbon downward with spring overshoot from its top attachment edge.",
    "以书页底缘为支点拉伸下落并带轻微弹性回弹。",
  ),
  scenes: [
    ["vermilion", "Vermilion", "朱红"],
    ["ink", "Ink", "墨黑"],
  ],
  duration: 440,
  second: ["pull", "Ribbon drop", "拉下长度", "", 12, 34, 22],
  use: text("Reading progress and favorite toggles.", "阅读书签与收藏状态。"),
  avoid: text("Complex multi-tag bookmarking.", "多标签分类收藏。"),
});
export const vernierCaliperMeasureCase = study({
  id: "CRAFT-250",
  slug: "vernier-caliper-measure",
  category: "control",
  title: text("Vernier Caliper", "游标卡尺"),
  hint: text("Drag the sliding jaw", "拖动卡尺读取间距"),
  task: text(
    "The jaw and the readout share one scale. Drag for distance and use arrows to fine-tune.",
    "活动钳口和读数共用一个刻度。拖动时钳口紧跟指针，方向键可微调。",
  ),
  how: text(
    "Bind slider position directly to caliper gap width and movable jaw offset with smooth transition.",
    "滑块数值实时驱动卡口间隙与活动钳口位移。",
  ),
  scenes: [
    ["mm", "Metric", "毫米"],
    ["in", "Imperial", "英寸"],
  ],
  duration: 320,
  second: ["width", "Initial width", "初始开口", "mm", 10, 80, 42],
  use: text("Precision width and spacing controls.", "精密尺寸与间距调节。"),
  avoid: text("Coarse binary options.", "简单开关选项。"),
});
export const metronomePendulumCase = study({
  id: "CRAFT-251",
  slug: "metronome-pendulum",
  category: "media",
  title: text("Metronome Pendulum", "机械节拍器"),
  hint: text("Start, then change the tempo", "启动后拖动下方滑杆"),
  task: text(
    "The control ties the weight to the swing period. Pause holds the arm in place.",
    "滑杆同时控制配重位置和摆动周期，暂停时摆臂留在原来的角度。",
  ),
  how: text(
    "Invert BPM into swing interval and translate the crimson counterweight along the arm.",
    "根据 BPM 动态计算摆动周期，并同步移动摆臂配重位置。",
  ),
  scenes: [
    ["classic", "Classic", "浅色"],
    ["night", "Night", "暗色"],
  ],
  duration: 500,
  second: ["angle", "Swing angle", "摆幅角度", "°", 16, 36, 26],
  use: text(
    "Tempo pickers and rhythmic visualizers.",
    "节奏设置与节拍可视化。",
  ),
  avoid: text("Static status badges.", "静态状态标签。"),
});
export const combinationLockDialCase = study({
  id: "CRAFT-252",
  slug: "combination-lock-dial",
  category: "control",
  title: text("Combination Lock", "密码拨轮锁"),
  hint: text("Dial 2, 4, 8", "拨到 2、4、8 开锁"),
  task: text(
    "Each wheel turns separately. The shackle releases only when all three digits match.",
    "单独拨动任意一轮，第三位对准后锁梁才向上弹开。",
  ),
  how: text(
    "Apply click press detent to wheels and spring-overshoot upward translation to the shackle when matched.",
    "拨轮点击产生按压阻尼，匹配后锁梁带过冲向上弹出。",
  ),
  scenes: [
    ["brass", "Silver", "银色"],
    ["dark", "Dark", "暗钢"],
  ],
  duration: 420,
  second: ["detent", "Click detent", "按压回弹", "", 6, 24, 14],
  use: text("Passcode or playful unlock flows.", "密码核验与解锁交互。"),
  avoid: text("Long alphanumeric passwords.", "长文本密码输入。"),
});
export const cameraApertureIrisCase = study({
  id: "CRAFT-253",
  slug: "camera-aperture-iris",
  category: "media",
  title: text("Aperture Iris", "光学光圈"),
  hint: text("Change the aperture", "切换光圈，观察进光孔"),
  task: text(
    "Nine blades close against a fixed rim. Higher f-numbers leave a smaller opening.",
    "九片叶片一起收拢，外圈不动。光圈数字越大，中间露出的面积越小。",
  ),
  how: text(
    "Nine blades close against a fixed rim. Higher f-numbers leave a smaller opening.",
    "九片叶片一起收拢，外圈不动。光圈数字越大，中间露出的面积越小。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗房"],
  ],
  duration: 420,
  second: ["aperture", "Max opening", "最大孔径", "%", 34, 64, 52],
  use: text("Camera settings and exposure controls.", "相机参数与光学控制。"),
  avoid: text("Generic dropdown lists.", "普通下拉选项。"),
});
export const chronographStopwatchCase = study({
  id: "CRAFT-254",
  slug: "chronograph-stopwatch",
  category: "media",
  title: text("Chronograph", "飞返计时表"),
  hint: text("Start, pause and reset", "开始计时，再飞返归零"),
  task: text(
    "Pause holds elapsed time. Reset sends the hand back to twelve.",
    "暂停会保留已经走过的时间，归零时秒针才快速回到十二点。",
  ),
  how: text(
    "Use linear ticking while running and spring-bezier sweep on flyback reset.",
    "走时阶段使用匀速转动，归零阶段切换弹性曲线飞返。",
  ),
  scenes: [
    ["silver", "Silver", "白盘"],
    ["black", "Black", "黑盘"],
  ],
  duration: 340,
  second: ["recoil", "Reset recoil", "归零回弹", "", 8, 28, 18],
  use: text("Timers and benchmark stopwatches.", "秒表计时与任务耗时。"),
  avoid: text("Background silent timers.", "无视觉反馈的后台定时。"),
});
export const spiritLevelBubbleCase = study({
  id: "CRAFT-255",
  slug: "spirit-level-bubble",
  category: "feedback",
  title: text("Spirit Level", "气泡水平仪"),
  hint: text("Drag to find level", "拖动滑杆找水平"),
  task: text(
    "The bubble travels uphill and meets the two center marks at zero.",
    "气泡滑向较高的一端，回到零度时恰好停在两条标线中间。",
  ),
  how: text(
    "Counter-translate the bubble inversely to the vial rotation with viscous easing.",
    "气泡随管体旋转反向阻尼滑移，归零误差在 1° 内高亮提示。",
  ),
  scenes: [
    ["lime", "Lime", "翠绿"],
    ["amber", "Amber", "琥珀"],
  ],
  duration: 560,
  second: ["tilt", "Initial tilt", "初始倾角", "°", -12, 12, 0],
  use: text("Alignment and calibration tools.", "对齐校准与平衡反馈。"),
  avoid: text("Unrelated form fields.", "无关表单输入。"),
});
export const compassNeedleOrientCase = study({
  id: "CRAFT-256",
  slug: "compass-needle-orient",
  category: "media",
  title: text("Magnetic Compass", "磁针罗盘"),
  hint: text("Trace around the dial", "绕表盘移动指针"),
  task: text(
    "Crossing north from 359° takes one degree. Shift and an arrow move a single degree.",
    "从 359° 跨过正北只转一度。按住 Shift 再用方向键可以逐度微调。",
  ),
  how: text(
    "Compute pointer atan2 angle and animate needle rotation with underdamped spring bezier.",
    "实时计算指针极角，使用欠阻尼弹簧旋转磁针。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 560,
  second: ["overshoot", "Spring bounce", "阻尼过冲", "", 8, 30, 18],
  use: text(
    "Direction indicators and playful spatial cursors.",
    "方向指引与空间感交互。",
  ),
  avoid: text("Text-heavy reading views.", "纯文字阅读视图。"),
});
export const springScaleWeighCase = study({
  id: "CRAFT-257",
  slug: "spring-scale-weigh",
  category: "feedback",
  title: text("Spring Scale", "弹簧秤"),
  hint: text("Change the weight", "换砝码，看弹簧伸缩"),
  task: text(
    "The hook stays fixed as the load stretches the coil without thickening its wire.",
    "挂钩保持固定，弹簧和砝码一起移动，线圈的粗细始终相同。",
  ),
  how: text(
    "Scale coil container height proportionally to selected mass using spring-overshoot easing.",
    "弹簧容器高度随克重比例拉伸，配合过冲曲线落定。",
  ),
  scenes: [
    ["brass", "Brass", "黄铜"],
    ["steel", "Steel", "精钢"],
  ],
  duration: 560,
  second: ["stretch", "Coil stretch", "拉伸行程", "", 8, 22, 14],
  use: text(
    "Payload, storage, and quota weight feedback.",
    "文件体积、配额重量感知。",
  ),
  avoid: text("Precise numeric tables.", "精密财务表格。"),
});
export const slideRuleCalcCase = study({
  id: "CRAFT-258",
  slug: "slide-rule-calc",
  category: "control",
  title: text("Slide Rule", "计算滑尺"),
  hint: text("Slide to compare products", "拖动游标对照乘积"),
  task: text(
    "One cursor connects a factor with its triple on two aligned scales.",
    "两行数字固定在同一列上，游标同时框住乘数和它的三倍。",
  ),
  how: text(
    "One cursor connects a factor with its triple on two aligned scales.",
    "两行数字固定在同一列上，游标同时框住乘数和它的三倍。",
  ),
  scenes: [
    ["classic", "Classic", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 300,
  second: ["travel", "Initial factor", "初始位置", "", 20, 100, 50],
  use: text(
    "Ratio calculators and multiplier controls.",
    "比例换算与倍率调节。",
  ),
  avoid: text("Complex scientific expressions.", "复杂科学公式输入。"),
});
export const barometerNeedleTapCase = study({
  id: "CRAFT-259",
  slug: "barometer-needle-tap",
  category: "feedback",
  title: text("Barometer Tap", "轻敲气压表"),
  hint: text("Set pressure and tap the glass", "换个气压，再轻敲表镜"),
  task: text(
    "Changing pressure leaves a small gap. A tap brings the needle to the reference.",
    "换档后先留下一个读数差，轻敲表镜，红针才追上参考位置。",
  ),
  how: text(
    "Move the dashed reference hand immediately and lag the main needle until tap triggers spring catch-up.",
    "虚线参考针先动，点击表镜后主针带弹性追平。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 560,
  second: ["overshoot", "Lag gap", "滞后偏差", "°", 8, 28, 18],
  use: text(
    "Sync confirmations and manual refresh cues.",
    "数据同步确认与手动校准。",
  ),
  avoid: text("Instant zero-latency meters.", "要求零延迟的实时仪表。"),
});
export const cassetteTapeDeckCase = study({
  id: "CRAFT-260",
  slug: "cassette-tape-deck",
  category: "media",
  title: text("Cassette Tape Deck", "磁带机"),
  hint: text("Play, fast-forward and stop", "播放、快进，再暂停"),
  task: text(
    "Fast-forward changes speed. Both reels resume at the angles where they stopped.",
    "快进只改变转速。停止再播放时，两只卷盘从停下的位置继续转。",
  ),
  how: text(
    "Fast-forward changes speed. Both reels resume at the angles where they stopped.",
    "快进只改变转速。停止再播放时，两只卷盘从停下的位置继续转。",
  ),
  scenes: [
    ["clear", "Clear", "透明"],
    ["smoke", "Smoke", "烟灰"],
  ],
  duration: 400,
  second: ["speed", "Tape speed", "走带速度", "%", 60, 180, 100],
  use: text(
    "Audio players and retro transport bars.",
    "音频播放器与拟物播放控制。",
  ),
  avoid: text("Minimal text links.", "纯文字链接。"),
});
export const mixerFaderBankCase = study({
  id: "CRAFT-261",
  slug: "mixer-fader-bank",
  category: "control",
  title: text("Mixer Fader Bank", "电动推子台"),
  hint: text("Drag a fader or load a preset", "拖动单个推子或切换预设"),
  task: text(
    "Dragging isolates a channel. Loading a preset sends each fader to its own height.",
    "手推时只动一个通道，调用预设时四只推子各自滑到目标高度。",
  ),
  how: text(
    "Animate filled level height and fader cap bottom offset together on preset recall.",
    "预设切换时同步过渡填充条高度与推子帽位置。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 420,
  second: ["lift", "Cap height", "推子高度", "", 6, 16, 10],
  use: text(
    "Audio mixers and multi-slider dashboards.",
    "多通道音量与参数预设面板。",
  ),
  avoid: text("Single numeric inputs.", "单个数值输入。"),
});
export const synthPatchCablesCase = study({
  id: "CRAFT-262",
  slug: "synth-patch-cables",
  category: "media",
  title: text("Synth Patch Cable", "合成器跳线"),
  hint: text("Drag to a different socket", "把线头拖到另一个插孔"),
  task: text(
    "The source stays fixed as the cable bends toward the nearest destination.",
    "上方插头保持不动，线头靠近下一个插孔时，弧线跟着换向。",
  ),
  how: text(
    "Update cubic Bezier endpoints and sag control point between output and destination jacks.",
    "更新三次贝塞尔曲线终点与垂坠控制点。",
  ),
  scenes: [
    ["modular", "Modular", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 420,
  second: ["pull", "Cable sag", "线缆垂坠", "", 10, 44, 28],
  use: text(
    "Node wiring and audio routing diagrams.",
    "节点连线与信号路由演示。",
  ),
  avoid: text("Static flowcharts.", "静态流程图。"),
});
export const filmStripAdvanceCase = study({
  id: "CRAFT-263",
  slug: "film-strip-advance",
  category: "media",
  title: text("Film Strip Advance", "胶片过片"),
  hint: text("Drag the film in either direction", "左右拖动胶片过片"),
  task: text(
    "Each pull moves one frame, including the step from the last frame back to the first.",
    "每次只过一格。末帧接回首帧时，胶片仍然沿着原来的方向前进。",
  ),
  how: text(
    "Each pull moves one frame, including the step from the last frame back to the first.",
    "每次只过一格。末帧接回首帧时，胶片仍然沿着原来的方向前进。",
  ),
  scenes: [
    ["bw", "Mono", "黑白"],
    ["color", "Color", "彩色"],
  ],
  duration: 420,
  second: ["travel", "Step travel", "步进幅度", "%", 80, 120, 100],
  use: text("Photo galleries and sequential frames.", "照片序列与分镜浏览。"),
  avoid: text("Unordered tag clouds.", "无序标签云。"),
});
export const eqCurveSculptCase = study({
  id: "CRAFT-264",
  slug: "eq-curve-sculpt",
  category: "control",
  title: text("EQ Curve Sculpt", "均衡器曲线"),
  hint: text("Drag a frequency band", "上下拖动三个频段"),
  task: text(
    "The curve follows the point under your finger. Presets move all three points together.",
    "拖动一个节点时，曲线始终穿过它。换预设时三个节点一起移动。",
  ),
  how: text(
    "Transition SVG cubic-Bezier path coordinates smoothly across Low/Mid/High gain values.",
    "过渡 SVG 曲线路径与三频段圆点坐标。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 420,
  second: ["amp", "Boost range", "增益幅度", "", 12, 36, 24],
  use: text("Audio EQ and tone shaping panels.", "音效均衡与曲线调节。"),
  avoid: text("Tabular numeric spreadsheets.", "数据报表。"),
});
export const projectorSlideCarouselCase = study({
  id: "CRAFT-265",
  slug: "projector-slide-carousel",
  category: "media",
  title: text("Slide Projector", "幻灯机换片"),
  hint: text("Advance the slide", "换一张幻灯片"),
  task: text(
    "The old slide softens and lifts out before the next one sharpens in place.",
    "旧画面先失焦并移开，新画面在同一个取景框里恢复清晰。",
  ),
  how: text(
    "Combine vertical translation, opacity dip, and blur focus-in transition.",
    "组合上移退场、透明度闪暗与模糊对焦。",
  ),
  scenes: [
    ["studio", "Studio", "标准"],
    ["night", "Night", "暗室"],
  ],
  duration: 460,
  second: ["blur", "Focus blur", "失焦模糊", "px", 2, 16, 8],
  use: text("Featured showcase carousels.", "精选作品轮播展示。"),
  avoid: text("Rapid dense tab switching.", "高频密集表格切换。"),
});
export const turntableTonearmCase = study({
  id: "CRAFT-266",
  slug: "turntable-tonearm",
  category: "media",
  title: text("Turntable Tonearm", "唱机唱臂"),
  hint: text("Drop and lift the needle", "落针播放，再抬起唱臂"),
  task: text(
    "The arm swings from a fixed pivot. A mark on the label makes rotation easy to follow.",
    "唱臂从固定支点摆向唱片，唱片上的短标记可以看出起转和停转。",
  ),
  how: text(
    "Rotate the tonearm from its top pivot as the vinyl disc spins continuously.",
    "唱臂绕支点平滑旋入旋出并联动唱片旋转。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 560,
  second: ["angle", "Drop angle", "落针角度", "°", 18, 34, 26],
  use: text("Music players and tactile play/pause.", "音乐播放与状态联动。"),
  avoid: text("System mute checkboxes.", "系统静音选项。"),
});
export const dimmerLampPullCase = study({
  id: "CRAFT-267",
  slug: "dimmer-lamp-pull",
  category: "control",
  title: text("Lamp Pull Cord", "拉绳台灯"),
  hint: text("Pull to switch the light", "下拉灯绳切换色温"),
  task: text(
    "The bead follows the pull and springs back on release, cycling warm, cool and off.",
    "绳珠跟着手指下移，松开后弹回。暖光、日光和关灯依次切换。",
  ),
  how: text(
    "Bounce the pull cord downward with spring return while cross-fading room tone and light cone.",
    "拉绳带回弹拉伸，背景与光锥色温平滑渐变。",
  ),
  scenes: [
    ["studio", "Studio", "标准"],
    ["cozy", "Cozy", "柔和"],
  ],
  duration: 400,
  second: ["pull", "Cord pull", "下拉幅度", "", 10, 26, 16],
  use: text("Theme toggles and ambiance controls.", "主题切换与氛围灯控制。"),
  avoid: text("Dense toolbar icons.", "紧凑工具栏图标。"),
});
export const loupeRgbSubpixelCase = study({
  id: "CRAFT-268",
  slug: "loupe-rgb-subpixel",
  category: "media",
  title: text("RGB Prism Loupe", "色散棱镜"),
  hint: text("Move the lens across a letter", "把透镜移到字母边缘"),
  task: text(
    "Only the strokes inside the lens magnify. Arrows move the same red and cyan fringe.",
    "只有镜内的笔画被放大，红青边缘随取景位置移动。也可以用方向键。",
  ),
  how: text(
    "Only the strokes inside the lens magnify. Arrows move the same red and cyan fringe.",
    "只有镜内的笔画被放大，红青边缘随取景位置移动。也可以用方向键。",
  ),
  scenes: [
    ["studio", "Studio", "标准"],
    ["mono", "Mono", "黑白"],
  ],
  duration: 240,
  second: ["zoom", "Lens scale", "放大倍率", "", 10, 24, 16],
  use: text(
    "Design inspection and print detail previews.",
    "像素检查与设计细节预览。",
  ),
  avoid: text("Touch-only compact buttons.", "纯触控小按钮。"),
});
export const cinemaClapboardSnapCase = study({
  id: "CRAFT-269",
  slug: "cinema-clapboard-snap",
  category: "media",
  title: text("Cinema Clapboard", "场记打板"),
  hint: text("Clap to mark a take", "合上场记板，观察次数"),
  task: text(
    "The take number changes on contact, after the top bar falls.",
    "上板抬起时数字不动，等两块板合上，拍摄次数才增加。",
  ),
  how: text(
    "Rotate the hinged clapper stick open then snap back to 0° with spring settle.",
    "斜纹打板绕左铰链抬起再干脆合拢递增计数。",
  ),
  scenes: [
    ["studio", "Studio", "标准"],
    ["night", "Night", "片场"],
  ],
  duration: 320,
  second: ["angle", "Open angle", "抬板角度", "°", 16, 40, 26],
  use: text(
    "Recording start cues and step counters.",
    "录制开拍提示与场次计数。",
  ),
  avoid: text("Quiet legal disclaimers.", "严肃法律声明。"),
});
export const creditCardFlip3dCase = study({
  id: "CRAFT-270",
  slug: "credit-card-flip-3d",
  category: "control",
  title: text("3D Card Flip", "银行卡翻面"),
  hint: text("Flip to the reverse", "翻到卡片背面"),
  task: text(
    "Digits are grouped in fours. The reverse becomes visible only past the edge.",
    "卡号每四位分组。翻过侧面才露出背面的示例安全码。",
  ),
  how: text(
    "Use preserve-3d and backface-visibility on two faces driven by a 180deg Y-axis rotation.",
    "双面卡片使用 preserve-3d 绕 Y 轴执行 180° 翻转。",
  ),
  scenes: [
    ["obsidian", "Obsidian", "墨黑"],
    ["frost", "Frost", "冰霜"],
  ],
  duration: 560,
  second: ["angle", "Flip angle", "翻转角度", "°", 160, 180, 180],
  use: text("Payment forms and membership cards.", "支付表单与会员卡预览。"),
  avoid: text("Static table rows.", "普通静态表格。"),
});
export const otpMagneticSlotsCase = study({
  id: "CRAFT-271",
  slug: "otp-magnetic-slots",
  category: "control",
  title: text("OTP Magnetic Slots", "验证码槽位"),
  hint: text("Type or paste six digits", "输入或粘贴六位示例数字"),
  task: text(
    "One field handles all six slots, including paste and backspace. The example lands digit by digit.",
    "六格共用一个输入位置，支持连续退格和整段粘贴。填入示例时数字依次落下。",
  ),
  how: text(
    "One field handles all six slots, including paste and backspace. The example lands digit by digit.",
    "六格共用一个输入位置，支持连续退格和整段粘贴。填入示例时数字依次落下。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["stagger", "Slot stagger", "错峰间隔", "ms", 16, 90, 45],
  use: text("2FA and SMS verification screens.", "双因素验证与短信验证码。"),
  avoid: text("Long freeform text areas.", "长文本输入框。"),
});
export const rangePriceHistogramCase = study({
  id: "CRAFT-272",
  slug: "range-price-histogram",
  category: "control",
  title: text("Price Histogram", "价格直方图"),
  hint: text("Drag either end of the range", "拖动两端调整价格区间"),
  task: text(
    "The handles keep one interval between them. Bars change emphasis without moving bins.",
    "两枚手柄各自控制一端，最窄也会保留一个区间。柱形只改变强调程度。",
  ),
  how: text(
    "The handles keep one interval between them. Bars change emphasis without moving bins.",
    "两枚手柄各自控制一端，最窄也会保留一个区间。柱形只改变强调程度。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["gap", "Span step", "区间跨度", "", 10, 40, 20],
  use: text(
    "Search filters and booking price ranges.",
    "筛选器与预订价格范围。",
  ),
  avoid: text("Single binary toggles.", "单值开关。"),
});
export const timeWheelDrumCase = study({
  id: "CRAFT-273",
  slug: "time-wheel-drum",
  category: "control",
  title: text("Time Wheel Drum", "时间滚筒"),
  hint: text("Roll hours and minutes", "上下拨动小时和分钟"),
  task: text(
    "The center stays fixed. Hours wrap from 23 to 00 and minutes move in quarters.",
    "中线不动，数字从上下滚过。23 点再拨一格回到 00 点，分钟每格 15 分钟。",
  ),
  how: text(
    "The center stays fixed. Hours wrap from 23 to 00 and minutes move in quarters.",
    "中线不动，数字从上下滚过。23 点再拨一格回到 00 点，分钟每格 15 分钟。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["depth", "Fade depth", "遮罩景深", "", 8, 28, 16],
  use: text("Mobile alarms and appointment pickers.", "闹钟与预约时间选择。"),
  avoid: text("Wide desktop spreadsheets.", "宽表批量日期录入。"),
});
export const colorWheelLoupeCase = study({
  id: "CRAFT-274",
  slug: "color-wheel-loupe",
  category: "control",
  title: text("Color Drop Loupe", "取色水滴"),
  hint: text("Pick a color", "选颜色，看水滴落点"),
  task: text(
    "The droplet points to the selected swatch and the value changes beneath it.",
    "水滴滑到对应色块上方，尖端指向选中项，下方同时显示色值。",
  ),
  how: text(
    "The droplet points to the selected swatch and the value changes beneath it.",
    "水滴滑到对应色块上方，尖端指向选中项，下方同时显示色值。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["lift", "Swatch lift", "色点抬起", "", 6, 22, 14],
  use: text("Theme and brand accent pickers.", "主题色与品牌强调色选择。"),
  avoid: text("Full spectrum canvas editors.", "专业全色谱编辑器。"),
});
export const starRatingBurstCase = study({
  id: "CRAFT-275",
  slug: "star-rating-burst",
  category: "control",
  title: text("Star Rating Pop", "星级评分"),
  hint: text("Preview, then rate", "悬停预览，点按评分"),
  task: text(
    "Leaving restores the saved score. Only the chosen star springs on selection.",
    "移开指针会恢复上次评分。点按后只有落点那颗星轻弹一下。",
  ),
  how: text(
    "Scale and tilt stars on hover and commit fill color with spring easing.",
    "悬停微倾放大，点击切换填充色与弹性缩放。",
  ),
  scenes: [
    ["vermilion", "Vermilion", "朱红"],
    ["amber", "Amber", "琥珀"],
  ],
  duration: 320,
  second: ["overshoot", "Pop bounce", "弹性幅度", "", 10, 36, 22],
  use: text("Reviews, feedback, and bookmarks.", "评价打分与满意度反馈。"),
  avoid: text("Complex multi-axis rubrics.", "复杂多维度评分表。"),
});
export const emojiReactionDockCase = study({
  id: "CRAFT-276",
  slug: "emoji-reaction-dock",
  category: "feedback",
  title: text("Reaction Dock", "快捷回应"),
  hint: text("Tap a reaction twice", "连续点按同一个回应"),
  task: text(
    "Counts advance in place, keeping adjacent reactions still across repeated taps.",
    "数字在原位换入，旁边的回应保持不动。连续点击会逐次累加。",
  ),
  how: text(
    "Elevate hovered pill with spring scale and invert active pill contrast.",
    "悬停徽章弹性放大上浮，激活项反转高对比底色。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 280,
  second: ["scale", "Hover scale", "放大倍率", "%", 110, 145, 128],
  use: text("Comments and collaborative docs.", "评论互动与文档回应。"),
  avoid: text("Primary form submits.", "主表单提交按钮。"),
});
export const tagComposerChipsCase = study({
  id: "CRAFT-277",
  slug: "tag-composer-chips",
  category: "control",
  title: text("Tag Overflow +N", "标签折叠 +N"),
  hint: text("Expand and remove tags", "展开剩余标签，试着移除"),
  task: text(
    "Three tags stay visible. Removing one keeps keyboard focus beside the gap.",
    "收起时保留前三个标签，余下的合为一项。移除标签后焦点留在附近。",
  ),
  how: text(
    "Three tags stay visible. Removing one keeps keyboard focus beside the gap.",
    "收起时保留前三个标签，余下的合为一项。移除标签后焦点留在附近。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 280,
  second: ["stagger", "Chip ease", "过渡间隔", "ms", 10, 50, 24],
  use: text("Filters and multi-select metadata.", "筛选器与多选标签栏。"),
  avoid: text("Single exclusive radio choices.", "互斥单选场景。"),
});
export const voiceMemoHoldCase = study({
  id: "CRAFT-278",
  slug: "voice-memo-hold",
  category: "feedback",
  title: text("Voice Memo Pill", "模拟录音"),
  hint: text("Hold and release, or tap twice", "长按松开，或点按两次"),
  task: text(
    "Release a hold to stop. A tap latches the timer. The waveform uses no microphone.",
    "长按松开即结束，短按则保持计时。波形只做演示，不读取麦克风。",
  ),
  how: text(
    "Release a hold to stop. A tap latches the timer. The waveform uses no microphone.",
    "长按松开即结束，短按则保持计时。波形只做演示，不读取麦克风。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["amp", "Wave height", "波幅高度", "", 14, 34, 24],
  use: text(
    "Voice input and quick memo recording.",
    "语音输入与快捷备忘录音。",
  ),
  avoid: text("Silent text-only forms.", "纯文本表单。"),
});
export const signatureInkPadCase = study({
  id: "CRAFT-279",
  slug: "signature-ink-pad",
  category: "control",
  title: text("Signature Ink Pad", "笔迹签名板"),
  hint: text("Draw and replay", "写几笔，再回放"),
  task: text(
    "The first stroke replaces the sample. Replay traces your strokes in drawing order.",
    "第一次落笔会替换示例，回放按落笔次序逐条描出刚画的线。",
  ),
  how: text(
    "The first stroke replaces the sample. Replay traces your strokes in drawing order.",
    "第一次落笔会替换示例，回放按落笔次序逐条描出刚画的线。",
  ),
  scenes: [
    ["ink", "Ink", "墨黑"],
    ["vermilion", "Vermilion", "朱红"],
  ],
  duration: 920,
  second: ["speed", "Stroke speed", "书写速度", "%", 60, 180, 100],
  use: text("Contracts, receipts, and approval slips.", "电子签收与确认单据。"),
  avoid: text("Checkbox consents.", "简单勾选协议。"),
});
export const dynamicIslandMorphCase = study({
  id: "CRAFT-280",
  slug: "dynamic-island-morph",
  category: "feedback",
  title: text("Dynamic Capsule", "灵动胶囊"),
  hint: text("Switch the live activity", "切换计时和播放状态"),
  task: text(
    "The capsule grows from its center. Tabular digits and fixed buttons prevent jumps.",
    "胶囊沿中轴伸展。计时数字等宽，切换内容时下方按钮保持原位。",
  ),
  how: text(
    "Animate width, height, and border-radius with spring overshoot bezier.",
    "同步过渡宽高与圆角并切换内部精简内容。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 460,
  second: ["overshoot", "Morph bounce", "变形弹性", "", 10, 36, 22],
  use: text(
    "Live activities and background timers.",
    "后台计时与实时活动胶囊。",
  ),
  avoid: text("Large modal forms.", "大型复杂表单弹窗。"),
});
export const radialPieMenuCase = study({
  id: "CRAFT-281",
  slug: "radial-pie-menu",
  category: "nav",
  title: text("Radial Action Ring", "环形菜单"),
  hint: text("Open and navigate with arrows", "展开后用方向键选择"),
  task: text(
    "Six actions spread out in sequence. Selecting one or pressing Escape restores focus to the center.",
    "六项依次从中心展开。选择或按 Escape 收起，键盘焦点回到中心。",
  ),
  how: text(
    "Six actions spread out in sequence. Selecting one or pressing Escape restores focus to the center.",
    "六项依次从中心展开。选择或按 Escape 收起，键盘焦点回到中心。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 340,
  second: ["radius", "Ring radius", "展开半径", "", 16, 28, 22],
  use: text("Quick canvas actions around cursor.", "光标周围的快捷操作环。"),
  avoid: text("Long text menus.", "长文本层级菜单。"),
});
export const bentoTileExpandCase = study({
  id: "CRAFT-282",
  slug: "bento-tile-expand",
  category: "nav",
  title: text("Bento Tile Expand", "伸缩分栏"),
  hint: text("Choose a column to expand", "选一列展开，观察相邻列"),
  task: text(
    "One column expands into its neighbors while the numbers and labels stay aligned.",
    "展开的一列借用相邻列的空间，编号和标题始终对齐在上下两端。",
  ),
  how: text(
    "Animate CSS flex-grow factor across all tiles inside a fixed-height row.",
    "同步过渡固定容器内四个模块的 flex 比例。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 420,
  second: ["gap", "Tile gap", "模块间距", "", 1, 5, 2],
  use: text(
    "Feature highlights and showcase panels.",
    "特性展示与多栏手风琴。",
  ),
  avoid: text("Dense data rows.", "高密度数据列表。"),
});
export const floatingCompassTocCase = study({
  id: "CRAFT-283",
  slug: "floating-compass-toc",
  category: "nav",
  title: text("Compass Ruler TOC", "标尺目录"),
  hint: text("Preview and select a section", "沿目录移动，再选一节"),
  task: text(
    "Nearby ticks grow on approach. The chapter number changes only on selection.",
    "靠近某一节时，附近刻度逐渐变长。选定之后，右边的章节编号才更新。",
  ),
  how: text(
    "Map distance from active index directly to tick bar width with smooth easing.",
    "根据与当前项的距离渐变映射刻度线宽度。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 280,
  second: ["spread", "Fan spread", "展开斜率", "", 8, 24, 16],
  use: text("Long-form article side navigation.", "长文阅读侧边目录导航。"),
  avoid: text("Flat 2-item tabs.", "仅有两项的简单切换。"),
});
export const kanbanCardLiftCase = study({
  id: "CRAFT-284",
  slug: "kanban-card-lift",
  category: "nav",
  title: text("Kanban Card Lift", "看板移卡"),
  hint: text("Drag the task between columns", "把任务拖到另一列"),
  task: text(
    "The card tilts while held, changes lanes after a short threshold and settles upright.",
    "抓起时卡片轻微倾斜，拖过阈值才换列。放下后重新摆正。",
  ),
  how: text(
    "The card tilts while held, changes lanes after a short threshold and settles upright.",
    "抓起时卡片轻微倾斜，拖过阈值才换列。放下后重新摆正。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 380,
  second: ["tilt", "Card tilt", "飞移倾角", "°", 0, 10, 4],
  use: text("Task boards and workflow status moves.", "任务看板与状态流转。"),
  avoid: text("Static read-only logs.", "静态只读日志。"),
});
export const splitFlapBoardCase = study({
  id: "CRAFT-285",
  slug: "split-flap-board",
  category: "media",
  title: text("Split-Flap Board", "机场翻牌屏"),
  hint: text("Change the destination", "换一个目的地"),
  task: text(
    "The top half falls before the lower half opens. Unchanged letters stay still.",
    "上半片先绕中线落下，下半片接着翻出。相同的字母留在原位。",
  ),
  how: text(
    "The top half falls before the lower half opens. Unchanged letters stay still.",
    "上半片先绕中线落下，下半片接着翻出。相同的字母留在原位。",
  ),
  scenes: [
    ["dark", "Night", "黑屏"],
    ["light", "Light", "浅色"],
  ],
  duration: 380,
  second: ["speed", "Flip speed", "翻牌速度", "%", 60, 180, 100],
  use: text("Status boards and editorial headlines.", "航班状态牌与标题翻牌。"),
  avoid: text("Body paragraphs.", "大段正文排版。"),
});
export const hourglassSandTimerCase = study({
  id: "CRAFT-286",
  slug: "hourglass-sand-timer",
  category: "feedback",
  title: text("Hourglass Timer", "沙漏计时"),
  hint: text("Turn the five-second timer", "翻转沙漏，等五秒"),
  task: text(
    "The five seconds start after the turn. Sand drains through the neck and collects below.",
    "翻转结束才开始计时。颈口上方的沙面逐渐下降，下方同步积起。",
  ),
  how: text(
    "The five seconds start after the turn. Sand drains through the neck and collects below.",
    "翻转结束才开始计时。颈口上方的沙面逐渐下降，下方同步积起。",
  ),
  scenes: [
    ["amber", "Amber", "琥珀"],
    ["vermilion", "Vermilion", "朱红"],
  ],
  duration: 620,
  second: ["speed", "Flip speed", "翻转速度", "%", 60, 180, 100],
  use: text("Loading pauses and break timers.", "等待倒计时与番茄休息。"),
  avoid: text("Instant API callbacks.", "毫秒级瞬时反馈。"),
});
export const batteryChargeLiquidCase = study({
  id: "CRAFT-287",
  slug: "battery-charge-liquid",
  category: "feedback",
  title: text("Battery Charge Fill", "电池电量"),
  hint: text("Drag the charge past the digits", "拖动电量，经过百分比文字"),
  task: text(
    "Digits change to white only where the fill passes beneath them.",
    "液面经过数字时，已填充区域的字转为白色，剩下的部分保持原色。",
  ),
  how: text(
    "Digits change to white only where the fill passes beneath them.",
    "液面经过数字时，已填充区域的字转为白色，剩下的部分保持原色。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 520,
  second: ["amp", "Glow depth", "高光强度", "", 10, 32, 20],
  use: text(
    "Quota, storage, and charge indicators.",
    "电量、配额与存储进度条。",
  ),
  avoid: text("Unbounded spinners.", "无明确进度的加载圈。"),
});
export const weatherSkyWindowCase = study({
  id: "CRAFT-288",
  slug: "weather-sky-window",
  category: "media",
  title: text("Sky Window", "拱窗天气"),
  hint: text("Switch between sun, rain and night", "切换晴天、阵雨与夜晚"),
  task: text(
    "The frame stays put while skies blend. Sun and moon enter from opposite directions.",
    "窗框不动，天空交叠换色。日月从不同方向进出，雨线沿同一方向落下。",
  ),
  how: text(
    "Cross-fade sky gradients and vertically glide celestial elements inside an arch mask.",
    "过渡天空渐变并在拱窗内垂直移入移出日月。",
  ),
  scenes: [
    ["studio", "Studio", "标准"],
    ["night", "Night", "夜间"],
  ],
  duration: 560,
  second: ["speed", "Shift speed", "切换速度", "%", 60, 160, 100],
  use: text(
    "Weather cards and ambient hero visuals.",
    "天气卡片与氛围场景切换。",
  ),
  avoid: text("Dense financial tables.", "高密度财务表格。"),
});
export const checkoutBagSealCase = study({
  id: "CRAFT-289",
  slug: "checkout-bag-seal",
  category: "feedback",
  title: text("Bag Seal Checkout", "购物袋封口"),
  hint: text("Pack the item and reopen", "把商品装袋，再打开"),
  task: text(
    "The item clears the rim, the bag settles and the seal lands last.",
    "商品先越过袋口，纸袋受力回弹，最后封口和勾号才出现。",
  ),
  how: text(
    "The item clears the rim, the bag settles and the seal lands last.",
    "商品先越过袋口，纸袋受力回弹，最后封口和勾号才出现。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 520,
  second: ["overshoot", "Seal bounce", "封口弹性", "", 10, 36, 22],
  use: text(
    "Checkout, upload, and archive completions.",
    "下单结算与打包归档反馈。",
  ),
  avoid: text("High-frequency row toggles.", "高频列表项开关。"),
});
export const architectBlueprintFoldCase = study({
  id: "CRAFT-290",
  slug: "architect-blueprint-fold",
  category: "media",
  title: text("Blueprint Fold", "三折工程蓝图"),
  hint: text("Fold the plan to the left", "向左拖动折起图纸"),
  task: text(
    "Each leaf pivots on its own crease. The walls meet across both seams.",
    "两翼先后绕各自的内折痕转动。打开时，同一条墙线跨过三张纸。",
  ),
  how: text(
    "Transition transform from rotateY(0deg) to rotateY(171deg) around 100% 50%.",
    "让 transform 从 rotateY(0deg) 过渡到 rotateY(171deg)，以 100% 50% 为支点。",
  ),
  scenes: [
    ["blue", "Blueprint", "蓝图"],
    ["mono", "Mono", "墨黑"],
  ],
  duration: 520,
  second: ["fold", "Fold angle", "折叠角度", "°", 40, 86, 72],
  use: text("Foldout guides", "分段导览"),
  avoid: text("Continuous text", "连续正文"),
});
export const letterpressBlockPressCase = study({
  id: "CRAFT-291",
  slug: "letterpress-block-press",
  category: "feedback",
  title: text("Letterpress Type", "凸版压印"),
  hint: text("Press the type", "按下字模，观察字边"),
  task: text(
    "Shadows trade places along the edge of the letter as it sinks into the paper.",
    "字形留在原位。上缘和下缘交换明暗，让凸字看起来陷进了纸面。",
  ),
  how: text(
    "Transition text-shadow from 0 4px 8px #45382965, -1px -1px 1px #fff to 0 -2px 2px #42362077, 0 2px 1px #fff.",
    "让 text-shadow 从 0 4px 8px #45382965, -1px -1px 1px #fff 过渡到 0 -2px 2px #42362077, 0 2px 1px #fff。",
  ),
  scenes: [
    ["paper", "Paper", "纸色"],
    ["cream", "Cream", "米白"],
  ],
  duration: 420,
  second: ["lift", "Press depth", "凹印深度", "", 6, 20, 12],
  use: text("Letterpress proofs", "压印样张"),
  avoid: text("Status messages", "状态提示文字"),
});
export const pantoneFanSpreadCase = study({
  id: "CRAFT-292",
  slug: "pantone-fan-spread",
  category: "control",
  title: text("Pantone Swatch Fan", "色卡扇展"),
  hint: text("Pick a swatch and close the fan", "点选扇面，再合拢"),
  task: text(
    "Swatches share a pivot. The selected color stays on top as the fan closes.",
    "色卡绕共同的底端旋转，选中的一张会升到最上层，收起时保留色号。",
  ),
  how: text(
    "Transition transform from rotate(0deg) to rotate(-28deg) around 50% 96%.",
    "让 transform 从 rotate(0deg) 过渡到 rotate(-28deg)，以 50% 96% 为支点。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 420,
  second: ["angle", "Fan angle", "扇展角度", "°", 8, 22, 14],
  use: text("Tonal palettes", "同色阶选样"),
  avoid: text("Exact color entry", "精确输入色值"),
});
export const draftingCompassArcCase = study({
  id: "CRAFT-293",
  slug: "drafting-compass-arc",
  category: "media",
  title: text("Drafting Compass Arc", "圆规画弧"),
  hint: text("Trace around the center", "绕圆心拖动笔尖"),
  task: text(
    "A fixed pivot and one shared angle keep the pencil on the end of the arc.",
    "针脚固定，笔尖与圆弧终点共用同一角度，换方向时也贴在一起。",
  ),
  how: text(
    "Transition stroke-dashoffset from 1 to 0. Normalize the path length to 1.",
    "让 stroke-dashoffset 从 1 过渡到 0。 将路径长度归一到 1。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 620,
  second: ["angle", "Arc angle", "圆弧角度", "°", 120, 360, 240],
  use: text("Angle previews", "角度与进度演示"),
  avoid: text("Survey instruments", "高精度测绘"),
});
export const paperGuillotineTrimCase = study({
  id: "CRAFT-294",
  slug: "paper-guillotine-trim",
  category: "feedback",
  title: text("Paper Guillotine", "裁纸刀裁切"),
  hint: text("Lower the blade", "下压裁刀，再恢复纸张"),
  task: text(
    "The page holds its width. The offcut drops only after the blade reaches the trim line.",
    "纸张保持原宽，刀刃经过裁切线后，边料才向下掉落。",
  ),
  how: text(
    "Transition transform from rotate(-21deg) to rotate(0deg) around 50% 0.",
    "让 transform 从 rotate(-21deg) 过渡到 rotate(0deg)，以 50% 0 为支点。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 420,
  second: ["travel", "Cut travel", "裁切幅度", "", 8, 30, 18],
  use: text("Trim previews", "裁切预览"),
  avoid: text("Permanent deletion", "不可撤销的删除"),
});
export const registrationMarkAlignCase = study({
  id: "CRAFT-295",
  slug: "registration-mark-align",
  category: "feedback",
  title: text("Registration Marks", "四色套准"),
  hint: text("Separate and register the plates", "拖开色版，再对齐"),
  task: text(
    "Four colored crosses converge on a single registration mark.",
    "四色十字线向同一中心靠拢。完全重合时只剩一个套准标记。",
  ),
  how: text(
    "Transition transform from translate(12px,-4px) to translate(0,0).",
    "让 transform 从 translate(12px,-4px) 过渡到 translate(0,0)。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 420,
  second: ["spread", "Initial offset", "初始偏差", "", 6, 24, 12],
  use: text("Print proofing", "印前校对"),
  avoid: text("Color-only alerts", "只靠颜色告警"),
});
export const bookSpineShelfCase = study({
  id: "CRAFT-296",
  slug: "book-spine-shelf",
  category: "nav",
  title: text("Book Spine Shelf", "书脊书架"),
  hint: text("Pull out a volume", "点书脊，抽出再放回"),
  task: text(
    "A volume lifts without shifting its neighbors. A second press returns it.",
    "书架和相邻书脊都不动，选中的一本抬高，再点一次放回。",
  ),
  how: text(
    "Transition transform from translateY(0) to translateY(-5.88cqw).",
    "让 transform 从 translateY(0) 过渡到 translateY(-5.88cqw)。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 360,
  second: ["pull", "Lift height", "抽出高度", "", 8, 24, 14],
  use: text("Short reading lists", "小型书单"),
  avoid: text("Long-title search", "长标题检索"),
});
export const louvreBlindsTiltCase = study({
  id: "CRAFT-297",
  slug: "louvre-blinds-tilt",
  category: "control",
  title: text("Louvre Blinds", "百叶窗调光"),
  hint: text("Drag the blinds or the slider", "上下拉动窗帘或拖动滑杆"),
  task: text(
    "Each slat rotates along its long edge to let more light through.",
    "叶片绕长边转动，片间透出的光随角度连续变化。",
  ),
  how: text(
    "Transition transform from rotateX(0deg) to rotateX(72deg).",
    "让 transform 从 rotateX(0deg) 过渡到 rotateX(72deg)。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 380,
  second: ["angle", "Default tilt", "初始倾角", "°", 10, 75, 48],
  use: text("Lighting previews", "明暗预览"),
  avoid: text("Exact brightness entry", "输入精确亮度"),
});
export const draftingScaleZoomCase = study({
  id: "CRAFT-298",
  slug: "drafting-scale-zoom",
  category: "control",
  title: text("Scale Ruler Zoom", "比例尺缩放"),
  hint: text("Zoom around the center mark", "切换比例，观察中心刻度"),
  task: text(
    "The center stays fixed while tick spacing expands or contracts around it.",
    "中间的刻度留在原处，两侧刻线按距离向外展开或向内收回。",
  ),
  how: text(
    "Transition left from calc(50% + 3.2cqw) to calc(50% + 8cqw).",
    "让 left 从 calc(50% + 3.2cqw) 过渡到 calc(50% + 8cqw)。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 360,
  second: ["zoom", "Scale step", "缩放级", "", 10, 24, 16],
  use: text("Canvas scale", "画布比例切换"),
  avoid: text("Unanchored comparisons", "无基准的数值对比"),
});
export const stampPerforationSheetCase = study({
  id: "CRAFT-299",
  slug: "stamp-perforation-sheet",
  category: "control",
  title: text("Stamp Sheet", "齿孔邮票版"),
  hint: text("Peel and restore stamps", "撕下一枚，再补齐整版"),
  task: text(
    "Each stamp peels away independently. Tap its empty space to restore it.",
    "每枚邮票独立离开，原位留空。点空位可以单独补回。",
  ),
  how: text(
    "Transition transform from none to translateY(-12cqw) rotateX(45deg) rotate(-9deg) around top left.",
    "让 transform 从 none 过渡到 translateY(-12cqw) rotateX(45deg) rotate(-9deg)，以 top left 为支点。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 360,
  second: ["lift", "Tear lift", "撕起高度", "", 6, 20, 12],
  use: text("Collectible sheets", "限量领取"),
  avoid: text("Bulk selection", "大批量选择"),
});
export const toggleRockerSwitchCase = study({
  id: "CRAFT-300",
  slug: "toggle-rocker-switch",
  category: "control",
  title: text("Rocker Switch", "跷板开关"),
  hint: text("Press or swipe the rocker", "按下或横拨开关"),
  task: text(
    "The rocker pivots through its center and casts a shadow on the raised side.",
    "开关绕中轴翘起，阴影移到抬高的一侧，文字同步显示通断。",
  ),
  how: text(
    "Transition transform from rotateY(12deg) to rotateY(-12deg).",
    "让 transform 从 rotateY(12deg) 过渡到 rotateY(-12deg)。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["tilt", "Rocker tilt", "倾角", "°", 6, 18, 12],
  use: text("Power controls", "电源状态"),
  avoid: text("Multiple choices", "多个互斥选项"),
});
export const dipSwitchBankCase = study({
  id: "CRAFT-301",
  slug: "dip-switch-bank",
  category: "control",
  title: text("DIP Switch Bank", "拨码开关"),
  hint: text("Flip one bit", "拨动一位，核对编码"),
  task: text(
    "Each switch changes one bit. Binary and decimal values update together.",
    "每只拨杆只改变一位，下方同时显示二进制编码和十进制结果。",
  ),
  how: text(
    "Transition transform from translateY(10cqw) to translateY(0).",
    "让 transform 从 translateY(10cqw) 过渡到 translateY(0)。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["snap", "Snap speed", "拨动弹性", "", 6, 24, 14],
  use: text("Bit flags", "组合开关"),
  avoid: text("Exclusive modes", "互斥模式"),
});
export const detentGearWheelCase = study({
  id: "CRAFT-302",
  slug: "detent-gear-wheel",
  category: "control",
  title: text("Detent Gear Wheel", "棘轮刻度盘"),
  hint: text("Turn one notch at a time", "左右拨动棘轮"),
  task: text(
    "Each step advances one tooth, even when the angle wraps through zero.",
    "每步恰好移动一个齿距。跨过零度时仍沿原方向转动。",
  ),
  how: text(
    "Transition transform from rotate(90deg) to rotate(135deg).",
    "让 transform 从 rotate(90deg) 过渡到 rotate(135deg)。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["angle", "Step angle", "步进角度", "°", 15, 60, 45],
  use: text("Stepped controls", "离散档位"),
  avoid: text("Continuous values", "连续调节"),
});
export const pushButtonLatchCase = study({
  id: "CRAFT-303",
  slug: "push-button-latch",
  category: "control",
  title: text("Latched Push Button", "自锁按钮"),
  hint: text("Press to latch or release", "按下锁定，再按释放"),
  task: text(
    "The cap stays down after release until the next press unlatches it.",
    "松手后按钮仍停在低位，第二次按下才重新弹起。",
  ),
  how: text(
    "Transition translate from 0 -2.4cqw to 0 0.",
    "让 translate 从 0 -2.4cqw 过渡到 0 0。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["lift", "Travel depth", "键程深度", "", 6, 18, 12],
  use: text("Latching controls", "保持型开关"),
  avoid: text("One-off submission", "一次性提交"),
});
export const analogVuNeedleCase = study({
  id: "CRAFT-304",
  slug: "analog-vu-needle",
  category: "media",
  title: text("Analog VU Meter", "模拟电平表"),
  hint: text("Drag across the meter", "拖过表盘改变读数"),
  task: text(
    "The needle tracks a drag directly. A preset lets it overshoot and settle.",
    "拖动时指针跟手，切换预设时指针略微越过目标再回落。",
  ),
  how: text(
    "Transition transform from rotate(-64deg) to rotate(47.3deg) around 72px 68px.",
    "让 transform 从 rotate(-64deg) 过渡到 rotate(47.3deg)，以 72px 68px 为支点。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["overshoot", "Needle bounce", "表针过冲", "", 8, 30, 18],
  use: text("Level previews", "电平预览"),
  avoid: text("Calibrated measurements", "校准读数"),
});
export const precisionJogShuttleCase = study({
  id: "CRAFT-305",
  slug: "precision-jog-shuttle",
  category: "control",
  title: text("Jog Shuttle Ring", "飞梭旋钮"),
  hint: text("Scrub and step by frame", "左右拖动，再逐帧微调"),
  task: text(
    "Drag to seek, then step a frame at a time. Both ends have a hard stop.",
    "大幅拖动快速定位，松手后可以逐帧修正，首尾两端会停住。",
  ),
  how: text(
    "Transition transform from rotate(0deg) to rotate(24deg).",
    "让 transform 从 rotate(0deg) 过渡到 rotate(24deg)。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["angle", "Wheel step", "旋转步进", "°", 10, 45, 24],
  use: text("Frame inspection", "逐帧检查"),
  avoid: text("Unbounded loops", "无限循环参数"),
});
export const microJoystickPadCase = study({
  id: "CRAFT-306",
  slug: "micro-joystick-pad",
  category: "control",
  title: text("Micro Joystick", "回中摇杆"),
  hint: text("Push and release", "推向边缘，松手回中"),
  task: text(
    "Travel is limited to a circle. Release or cancel to return to center.",
    "摇杆只能在圆形底座内移动。松手或取消拖动都会回到中心。",
  ),
  how: text(
    "Transition transform from translate(12cqw,0) to translate(0,0).",
    "让 transform 从 translate(12cqw,0) 过渡到 translate(0,0)。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["radius", "Stick throw", "推杆行程", "", 8, 24, 16],
  use: text("Momentary direction", "短时方向输入"),
  avoid: text("Persistent positions", "位置锁定"),
});
export const pianoKeyChordCase = study({
  id: "CRAFT-307",
  slug: "piano-key-chord",
  category: "media",
  title: text("Piano Key Chord", "琴键按压"),
  hint: text("Press individual keys", "点按琴键，观察键程"),
  task: text(
    "Pressed keys sink. Shared notes stay down as the preset changes. This demo is silent.",
    "按下的键向下沉。切换预设时，共用的键保持原位。这里只演示键程。",
  ),
  how: text(
    "Transition transform from none to translateY(1.25cqw) rotateX(9deg) around top.",
    "让 transform 从 none 过渡到 translateY(1.25cqw) rotateX(9deg)，以 top 为支点。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["lift", "Key dip", "琴键下沉", "", 4, 16, 10],
  use: text("Key position guides", "键位示意"),
  avoid: text("Audio playback", "音频试听"),
});
export const thermostatRingDialCase = study({
  id: "CRAFT-308",
  slug: "thermostat-ring-dial",
  category: "control",
  title: text("Thermostat Dial", "温控旋环"),
  hint: text("Drag around the thermostat", "沿温控环拖动设定温度"),
  task: text(
    "The arc and marker follow the temperature. Step buttons disable at the limits.",
    "温度、弧长和指示点同步变化，到达上下限后对应按钮停用。",
  ),
  how: text(
    "Transition transform from rotate(-128deg) to rotate(128deg) around center.",
    "让 transform 从 rotate(-128deg) 过渡到 rotate(128deg)，以 center 为支点。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["angle", "Step arc", "转动弧度", "°", 8, 28, 16],
  use: text("Temperature controls", "温度调节"),
  avoid: text("Large precise ranges", "大跨度精密数值"),
});
export const safetyCoverSwitchCase = study({
  id: "CRAFT-309",
  slug: "safety-cover-switch",
  category: "feedback",
  title: text("Safety Flip Switch", "防误触翻盖开关"),
  hint: text("Open, activate and close", "掀盖、按下，再合盖"),
  task: text(
    "The closed lid blocks activation. Closing it or pressing Escape disarms the switch.",
    "盖下的按钮不能触发。合盖或按 Escape 会同时解除当前状态。",
  ),
  how: text(
    "Transition transform from rotateX(0deg) to rotateX(108deg) around 50% 0.",
    "让 transform 从 rotateX(0deg) 过渡到 rotateX(108deg)，以 50% 0 为支点。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["angle", "Guard lift", "翻盖角度", "°", 40, 85, 68],
  use: text("Guarded actions", "防误触演示"),
  avoid: text("Hardware safety interlocks", "真实设备安全联锁"),
});
export const copyCodeMorphCase = study({
  id: "CRAFT-310",
  slug: "copy-code-morph",
  category: "feedback",
  title: text("Copy Icon Morph", "复制代码"),
  hint: text("Copy a line of CSS", "复制一行代码"),
  task: text(
    "A check follows a successful write. Denial selects the text. Preview mode never writes.",
    "复制成功后图标才变成勾。权限被拒时选中原文，自动演示不写入剪贴板。",
  ),
  how: text(
    "Transition stroke-dashoffset from 1 to 0. Normalize the path length to 1.",
    "让 stroke-dashoffset 从 1 过渡到 0。 将路径长度归一到 1。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["scale", "Pop scale", "弹跳放大", "%", 105, 135, 118],
  use: text("Code snippets", "代码片段"),
  avoid: text("Secret credentials", "敏感凭证"),
});
export const likeHeartOrbitCase = study({
  id: "CRAFT-311",
  slug: "like-heart-orbit",
  category: "feedback",
  title: text("Like Heart Orbit", "点赞回弹"),
  hint: text("Like and undo", "点按喜欢，再取消"),
  task: text(
    "A small burst marks a like. Undo restores the count without repeating the burst.",
    "只有确认喜欢时，短光线才从图标边缘向外散开。取消后数量还原。",
  ),
  how: text(
    "Transition transform from translateY(-6cqw) to translateY(-19cqw) scaleY(.3).",
    "让 transform 从 translateY(-6cqw) 过渡到 translateY(-19cqw) scaleY(.3)。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["overshoot", "Pop bounce", "弹跳幅度", "", 10, 36, 22],
  use: text("Reactions", "轻量回应"),
  avoid: text("Batch actions", "批量操作"),
});
export const pillCounterBadgeCase = study({
  id: "CRAFT-312",
  slug: "pill-counter-badge",
  category: "feedback",
  title: text("Counter Badge Pop", "未读角标"),
  hint: text("Add messages and mark read", "增加消息，再全部已读"),
  task: text(
    "The corner count caps at 99+ and disappears at zero without moving the inbox.",
    "角标贴着收件箱右上角更新，超过两位折成 99+，归零后隐藏。",
  ),
  how: text(
    "Transition translate from 0 -4.6cqw to 0 0.",
    "让 translate 从 0 -4.6cqw 过渡到 0 0。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["lift", "Badge pop", "弹出幅度", "", 6, 22, 14],
  use: text("Unread counts", "未读提醒"),
  avoid: text("Exact stock levels", "精确库存"),
});
export const searchShortcutBarCase = study({
  id: "CRAFT-313",
  slug: "search-shortcut-bar",
  category: "nav",
  title: text("⌘K Search Expand", "快捷搜索"),
  hint: text("Search for motion", "展开搜索，输入“动效”"),
  task: text(
    "Arrows navigate results. Enter selects. Escape returns focus to the trigger.",
    "输入时可以用方向键选候选项，回车确认，Escape 收起并把焦点还给入口。",
  ),
  how: text(
    "Transition width from 44cqw to 72cqw.",
    "让 width 从 44cqw 过渡到 72cqw。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["width", "Open width", "展开宽度", "%", 56, 82, 72],
  use: text("Local filtering", "短列表筛选"),
  avoid: text("Full search pages", "大型搜索结果页"),
});
export const avatarPresenceRingCase = study({
  id: "CRAFT-314",
  slug: "avatar-presence-ring",
  category: "feedback",
  title: text("Stacked Avatars", "叠加头像组"),
  hint: text("Reveal member names", "点开头像看成员姓名"),
  task: text(
    "Avatars spread around their center and reveal labels without changing order.",
    "头像从同一中心向两侧分开，名字在头像下方出现，收起时顺序不变。",
  ),
  how: text(
    "Transition transform from translateX(5.5cqw) to translateX(9.5cqw) scale(1.12).",
    "让 transform 从 translateX(5.5cqw) 过渡到 translateX(9.5cqw) scale(1.12)。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["scale", "Active zoom", "选中放大", "%", 104, 124, 112],
  use: text("Collaborators", "协作成员"),
  avoid: text("Editable rosters", "需要逐项操作的名单"),
});
export const fileUploadRingCase = study({
  id: "CRAFT-315",
  slug: "file-upload-ring",
  category: "feedback",
  title: text("Upload Progress Ring", "上传进度"),
  hint: text("Pause and resume a demo upload", "启动模拟上传，暂停再继续"),
  task: text(
    "Pause preserves progress and cancel resets it. No file is selected or sent.",
    "暂停时圆环保留当前位置，取消后归零。演示不选择或上传本地文件。",
  ),
  how: text(
    "Transition stroke-dashoffset from 1 to 0. Normalize the path length to 1.",
    "让 stroke-dashoffset 从 1 过渡到 0。 将路径长度归一到 1。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["speed", "Upload speed", "上传速度", "%", 60, 180, 100],
  use: text("Pausable jobs", "可暂停任务"),
  avoid: text("Indeterminate waits", "没有可测进度的等待"),
});
export const pricingCycleFlipCase = study({
  id: "CRAFT-316",
  slug: "pricing-cycle-flip",
  category: "control",
  title: text("Pricing Cycle Toggle", "月付年付切换"),
  hint: text("Compare billing periods", "切换月付和年付"),
  task: text(
    "The monthly equivalent moves against a fixed unit. Annual billing also shows the total.",
    "月付与年付都按每月单价展示，年付同时列出全年金额，单位保持不动。",
  ),
  how: text(
    "Transition transform from translateY(95%) rotateX(14deg) to none.",
    "让 transform 从 translateY(95%) rotateX(14deg) 过渡到 none。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["depth", "Card flip", "切换幅度", "", 6, 24, 14],
  use: text("Subscription pricing", "订阅报价"),
  avoid: text("Unrelated billing units", "不同计价单位"),
});
export const themeSunMoonMorphCase = study({
  id: "CRAFT-317",
  slug: "theme-sun-moon-morph",
  category: "control",
  title: text("Sun Moon Switch", "昼夜主题开关"),
  hint: text("Switch from sun to moon", "切换昼夜，观察月相"),
  task: text(
    "A moving mask cuts a crescent out of the disk. The surrounding page keeps its theme.",
    "圆形滑块横移时，遮罩从侧面切出月牙。只改变示例内部的状态。",
  ),
  how: text(
    "Transition transform from translateX(0) to translateX(25cqw) rotate(180deg).",
    "让 transform 从 translateX(0) 过渡到 translateX(25cqw) rotate(180deg)。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["angle", "Spin angle", "旋转角度", "°", 90, 360, 180],
  use: text("Theme switches", "主题选择"),
  avoid: text("Multiple selection", "多选设置"),
});
export const notificationBellRingCase = study({
  id: "CRAFT-318",
  slug: "notification-bell-ring",
  category: "feedback",
  title: text("Bell Swing Alert", "铃铛轻摇提醒"),
  hint: text("Trigger two notifications", "连续触发两次通知"),
  task: text(
    "The clapper trails the bell. A fresh alert restarts the swing and updates the count.",
    "铃身绕顶部摆动，铃舌稍后跟上。再次触发会重新起摆，次数逐次累加。",
  ),
  how: text(
    "The clapper trails the bell. A fresh alert restarts the swing and updates the count. Transition transform from rotate(-12deg) to rotate(18deg) around 50% 12%.",
    "铃身绕顶部摆动，铃舌稍后跟上。再次触发会重新起摆，次数逐次累加。 让 transform 从 rotate(-12deg) 过渡到 rotate(18deg)，以 50% 12% 为支点。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["angle", "Swing angle", "摇摆角度", "°", 10, 32, 20],
  use: text("Incoming messages", "新消息到达"),
  avoid: text("Rapid feeds", "高频数据流"),
});
export const downloadArrowTrayCase = study({
  id: "CRAFT-319",
  slug: "download-arrow-tray",
  category: "feedback",
  title: text("Download Tray Drop", "文件下载"),
  hint: text("Download a text sample", "点按下载示例文本"),
  task: text(
    "A direct press starts a text download as the arrow drops. Tours show motion only.",
    "手动点按会请求下载一个文本文件，箭头随之落入托盘。自动演示只播放动作。",
  ),
  how: text(
    "Transition translate from 0 -2cqw to 0 16cqw.",
    "让 translate 从 0 -2cqw 过渡到 0 16cqw。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["travel", "Drop distance", "下落行程", "", 8, 24, 16],
  use: text("Small downloads", "小文件下载"),
  avoid: text("Server-side conversion", "服务器转换进度"),
});
export const cardPeekFanCase = study({
  id: "CRAFT-320",
  slug: "card-peek-fan",
  category: "nav",
  title: text("Card Peek Fan", "扇形卡组"),
  hint: text("Fan or stack the cards", "左右拖动卡组"),
  task: text(
    "The lower edges fan apart. A small offset keeps the stack legible when closed.",
    "三张卡片绕下缘转开，收起时留出少量错位，仍能看出叠放关系。",
  ),
  how: text(
    "Transition transform from none to translateX(18cqw) rotate(10deg) around center bottom.",
    "让 transform 从 none 过渡到 translateX(18cqw) rotate(10deg)，以 center bottom 为支点。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["spread", "Fan spread", "扇展间距", "", 10, 30, 18],
  use: text("Stack previews", "分组预览"),
  avoid: text("Reading every item", "逐项阅读"),
});
export const drawerSheetDetentCase = study({
  id: "CRAFT-321",
  slug: "drawer-sheet-detent",
  category: "nav",
  title: text("Sheet Detent Snap", "三档抽屉"),
  hint: text("Drag to three stops", "拖动把手切换三档"),
  task: text(
    "The sheet follows the grip and settles at one of three stops above a fixed map.",
    "底部抽屉跟手移动，松开后停在低、中、高三档，地图位置不变。",
  ),
  how: text("Transition top from 82% to 14%.", "让 top 从 82% 过渡到 14%。"),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["pull", "Sheet lift", "抬升幅度", "", 20, 80, 50],
  use: text("Map details", "地图详情"),
  avoid: text("Full-screen forms", "必须全屏的表单"),
});
export const sparklineHoverDotCase = study({
  id: "CRAFT-322",
  slug: "sparkline-hover-dot",
  category: "feedback",
  title: text("Sparkline Cursor", "折线图探点"),
  hint: text("Trace daily readings", "沿曲线移动看每日读数"),
  task: text(
    "The probe snaps to a day and updates its guide without changing the line.",
    "探点吸附到最近的一天，标线与日期一起移动，折线本身保持不变。",
  ),
  how: text(
    "Transition transform from translateX(8px) to translateX(80px).",
    "让 transform 从 translateX(8px) 过渡到 translateX(80px)。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["radius", "Dot size", "圆点大小", "", 3, 10, 5],
  use: text("Trend inspection", "趋势查看"),
  avoid: text("Exact data tables", "需要展示全部精确值"),
});
export const donutSegmentFocusCase = study({
  id: "CRAFT-323",
  slug: "donut-segment-focus",
  category: "feedback",
  title: text("Donut Ring Focus", "环形图选区"),
  hint: text("Select a slice or a label", "点弧段或旁边的图例"),
  task: text(
    "The selected arc lifts radially. Its share updates in the center without resizing other arcs.",
    "选中弧段沿半径向外移，圆心读数原位更新，其他弧段保持长度。",
  ),
  how: text(
    "Transition transform from translate(0,0) rotate(-90deg) to translate(5.8px,-1.5px) rotate(-90deg) around 0 0.",
    "让 transform 从 translate(0,0) rotate(-90deg) 过渡到 translate(5.8px,-1.5px) rotate(-90deg)，以 0 0 为支点。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["lift", "Stroke boost", "加粗幅度", "", 2, 10, 6],
  use: text("Share breakdowns", "占比分析"),
  avoid: text("Unrelated measures", "非整体占比"),
});
export const heatmapCellWaveCase = study({
  id: "CRAFT-324",
  slug: "heatmap-cell-wave",
  category: "media",
  title: text("Heatmap Wave", "日历热力图"),
  hint: text("Start a wave on any day", "从任意一天发起波纹"),
  task: text(
    "Cells nearest the selection lift first. Arrows move by day or week.",
    "离落点越近的单元格越先抬起。方向键可按日或按周移动。",
  ),
  how: text(
    "Cells nearest the selection lift first. Arrows move by day or week. Transition transform from none to translateY(-2cqw) scale(.83).",
    "离落点越近的单元格越先抬起。方向键可按日或按周移动。 让 transform 从 none 过渡到 translateY(-2cqw) scale(.83)。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["stagger", "Cell stagger", "错峰间隔", "ms", 12, 60, 28],
  use: text("Activity calendars", "活动日历"),
  avoid: text("Constant refreshes", "连续自动刷新"),
});
export const timelineMilestoneRailCase = study({
  id: "CRAFT-325",
  slug: "timeline-milestone-rail",
  category: "nav",
  title: text("Milestone Rail", "里程碑轨道"),
  hint: text("Choose a milestone", "选择另一里程碑"),
  task: text(
    "The rail extends or retreats to the selected milestone as its marker settles.",
    "两点之间的进度线向目标延伸或收回，当前节点抬起后落定。",
  ),
  how: text(
    "Transition width from 21cqw to 63cqw.",
    "让 width 从 21cqw 过渡到 63cqw。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["travel", "Step span", "步进跨度", "", 10, 30, 20],
  use: text("Stepped flows", "多步流程"),
  avoid: text("Unordered choices", "无序选项"),
});
export const splitCompareBarsCase = study({
  id: "CRAFT-326",
  slug: "split-compare-bars",
  category: "feedback",
  title: text("Split Compare Bar", "双向对比条"),
  hint: text("Drag the split", "拖动分界调节占比"),
  task: text(
    "One share grows by the exact amount the other gives up. The total remains 100%.",
    "一侧增长时另一侧等量缩短，两个读数的和始终为 100%。",
  ),
  how: text(
    "Transition width from 30% to 74%.",
    "让 width 从 30% 过渡到 74%。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["width", "Initial split", "初始占比", "%", 20, 80, 62],
  use: text("Two-way allocations", "两项分配"),
  avoid: text("Independent values", "独立数值比较"),
});
export const masonryFilterReflowCase = study({
  id: "CRAFT-327",
  slug: "masonry-filter-reflow",
  category: "nav",
  title: text("Bento Filter Reflow", "瀑布筛选重排"),
  hint: text("Filter by orientation", "筛选横版和竖版"),
  task: text(
    "Remaining items move into the shorter column. Clearing the filter restores their original positions.",
    "保留的项目从原位置移动到较短的一列，清除筛选时按原编号归位。",
  ),
  how: text(
    "Transition transform from translate(44cqw,0) to translate(22cqw,15cqw).",
    "让 transform 从 translate(44cqw,0) 过渡到 translate(22cqw,15cqw)。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["gap", "Grid gap", "格子间距", "", 1, 6, 2],
  use: text("Asset galleries", "素材浏览"),
  avoid: text("Strict reading order", "顺序固定的列表"),
});
export const carouselDotMorphCase = study({
  id: "CRAFT-328",
  slug: "carousel-dot-morph",
  category: "nav",
  title: text("Carousel Pill Dots", "轮播指示器"),
  hint: text("Swipe between shapes", "滑动切换图形"),
  task: text(
    "The shape follows the swipe direction and the active indicator widens. Arrow keys also work.",
    "图形沿手势方向进出，下面的指示条随当前页伸长。也可用左右键翻页。",
  ),
  how: text(
    "Transition width from 9cqw to 22cqw.",
    "让 width 从 9cqw 过渡到 22cqw。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["width", "Pill width", "胶囊宽度", "", 10, 24, 16],
  use: text("Small carousels", "短轮播"),
  avoid: text("Continuous reading", "长篇连续阅读"),
});
export const tooltipArrowSlideCase = study({
  id: "CRAFT-329",
  slug: "tooltip-arrow-slide",
  category: "feedback",
  title: text("Sliding Tooltip", "跟随提示"),
  hint: text("Hover or tab across actions", "指针滑过，或按 Tab 切换"),
  task: text(
    "One tooltip glides between targets. Its arrow stays aligned and Escape dismisses it.",
    "同一个提示框在按钮上方滑动，箭头始终对准目标，按 Escape 可收起。",
  ),
  how: text(
    "Transition left from 11.5cqw to 57.5cqw.",
    "让 left 从 11.5cqw 过渡到 57.5cqw。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 320,
  second: ["travel", "Slide gap", "滑移距离", "", 12, 32, 20],
  use: text("Toolbar hints", "工具栏提示"),
  avoid: text("Essential instructions", "只能藏在悬停中的重要信息"),
});
export const pendulumCradleBallsCase = study({
  id: "CRAFT-330",
  slug: "pendulum-cradle-balls",
  category: "media",
  title: text("Newton Cradle", "牛顿摆"),
  hint: text("Release the outer ball", "松开最外侧的摆球"),
  task: text(
    "The incoming ball stops at contact as the opposite one swings out. Each pass loses amplitude.",
    "落下的一端在碰撞点停住，另一端才向外摆起。每次往返幅度逐渐减小。",
  ),
  how: text(
    "The incoming ball stops at contact as the opposite one swings out. Each pass loses amplitude. Transition transform from rotate(28deg) to rotate(0deg) around 50% 0%.",
    "落下的一端在碰撞点停住，另一端才向外摆起。每次往返幅度逐渐减小。 让 transform 从 rotate(28deg) 过渡到 rotate(0deg)，以 50% 0% 为支点。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 360,
  second: ["angle", "Swing angle", "摆角", "°", 12, 42, 28],
  use: text("Momentum illustration", "动量传递示意"),
  avoid: text("Physics measurements", "精密物理测量"),
});
export const waterRippleRingCase = study({
  id: "CRAFT-331",
  slug: "water-ripple-ring",
  category: "feedback",
  title: text("Water Ripple Rings", "水面涟漪"),
  hint: text("Tap different points", "在水面不同位置点按"),
  task: text(
    "Ripples spread from the point of contact. Keyboard activation starts in the center.",
    "波纹从实际落点一圈圈扩散。键盘触发时，波源回到中心。",
  ),
  how: text(
    "Transition transform from scale(.1) to scale(2.8).",
    "让 transform 从 scale(.1) 过渡到 scale(2.8)。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 360,
  second: ["scale", "Ripple reach", "扩散范围", "%", 120, 240, 180],
  use: text("Point feedback", "落点反馈"),
  avoid: text("Looping backgrounds", "持续循环背景"),
});
export const elevatorFloorRollCase = study({
  id: "CRAFT-332",
  slug: "elevator-floor-roll",
  category: "nav",
  title: text("Elevator Floor Roll", "电梯楼层滚牌"),
  hint: text("Change floors mid-trip", "选楼层，途中改选"),
  task: text(
    "The display advances one floor at a time. A new destination reroutes from the current floor.",
    "显示窗一次只滚动一层，途中改选会从正在经过的楼层重新判断方向。",
  ),
  how: text(
    "Transition transform from translateY(-42cqw) to translateY(-28cqw).",
    "让 transform 从 translateY(-42cqw) 过渡到 translateY(-28cqw)。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 360,
  second: ["lift", "Roll speed", "滚动行程", "", 6, 24, 14],
  use: text("Sequential values", "顺序读数"),
  avoid: text("Large random jumps", "大跨度随机跳转"),
});
export const trafficSignalCycleCase = study({
  id: "CRAFT-333",
  slug: "traffic-signal-cycle",
  category: "feedback",
  title: text("Signal Lamp Cycle", "信号灯切换"),
  hint: text("Change the signal", "切换红、黄、绿灯"),
  task: text(
    "The old lamp fades as the new one lights. The label states the same change.",
    "新灯亮起时旧灯逐渐熄灭，文字同时给出当前状态。",
  ),
  how: text(
    "Transition box-shadow from 0 0 0 transparent to 0 0 4.5cqw #31bd7588.",
    "让 box-shadow 从 0 0 0 transparent 过渡到 0 0 4.5cqw #31bd7588。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 360,
  second: ["blur", "Glow radius", "光晕半径", "px", 8, 28, 18],
  use: text("Status examples", "状态示意"),
  avoid: text("Traffic control", "真实交通控制"),
});
export const compassRoseTiltCase = study({
  id: "CRAFT-334",
  slug: "compass-rose-tilt",
  category: "media",
  title: text("3D Compass Rose", "倾斜罗盘"),
  hint: text("Tilt and release the dial", "移动指针，移开回正"),
  task: text(
    "The whole dial tilts from the center and levels on exit. Arrows control it too.",
    "盘面绕中心倾斜，指针离开后恢复水平，方向键也能控制倾斜。",
  ),
  how: text(
    "Transition transform from rotateY(18deg) rotateX(-9deg) to none.",
    "让 transform 从 rotateY(18deg) rotateX(-9deg) 过渡到 none。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 360,
  second: ["tilt", "Max tilt", "最大倾角", "°", 8, 28, 18],
  use: text("Spatial previews", "空间方向预览"),
  avoid: text("Device orientation", "设备方向测量"),
});
export const magnetPaperclipsPullCase = study({
  id: "CRAFT-335",
  slug: "magnet-paperclips-pull",
  category: "feedback",
  title: text("Magnet Snap Pull", "磁铁与回形针"),
  hint: text("Bring the magnet closer", "将磁铁推近回形针"),
  task: text(
    "The magnet approaches first. Clips follow in sequence and regain their angles on release.",
    "磁铁先接近，中间和两侧的回形针稍后贴合，分开时恢复各自朝向。",
  ),
  how: text(
    "Transition transform from translateX(3cqw) rotate(12deg) to translateX(-5cqw) around 0 50%.",
    "让 transform 从 translateX(3cqw) rotate(12deg) 过渡到 translateX(-5cqw)，以 0 50% 为支点。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 360,
  second: ["pull", "Magnet pull", "吸引距离", "", 10, 30, 18],
  use: text("Magnetic snapping", "吸附与对齐"),
  avoid: text("Exact positioning", "精确定位"),
});
export const dominoChainFallCase = study({
  id: "CRAFT-336",
  slug: "domino-chain-fall",
  category: "media",
  title: text("Domino Cascade", "多米诺骨牌"),
  hint: text("Tip the first domino", "推倒第一块，再扶起"),
  task: text(
    "Each tile pivots at its foot. The last tile lies flat and reset travels backward.",
    "每块骨牌绕底角倒向下一块，最后一块躺平。扶起时顺序反过来。",
  ),
  how: text(
    "Each tile pivots at its foot. The last tile lies flat and reset travels backward. Transition transform from rotate(0deg) to rotate(60deg) around bottom right.",
    "每块骨牌绕底角倒向下一块，最后一块躺平。扶起时顺序反过来。 让 transform 从 rotate(0deg) 过渡到 rotate(60deg)，以 bottom right 为支点。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 360,
  second: ["stagger", "Fall stagger", "错峰间隔", "ms", 30, 120, 65],
  use: text("Cascading steps", "连续步骤"),
  avoid: text("Simultaneous events", "同时发生的事件"),
});
export const abacusBeadSlideCase = study({
  id: "CRAFT-337",
  slug: "abacus-bead-slide",
  category: "control",
  title: text("Abacus Bead Slide", "算盘拨珠"),
  hint: text("Slide or tap a bead", "拖动或轻点拨珠"),
  task: text(
    "One bead crosses the gap per step. Count the beads on the right to read the value.",
    "一次拨动只让一颗珠子越过中间的间隙，右边珠子的数量就是读数。",
  ),
  how: text(
    "Transition transform from translateX(0) to translateX(14cqw).",
    "让 transform 从 translateX(0) 过渡到 translateX(14cqw)。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 360,
  second: ["travel", "Slide distance", "拨动距离", "", 8, 24, 14],
  use: text("Small counts", "小范围计数"),
  avoid: text("Large number entry", "大数输入"),
});
export const prismBeamSplitCase = study({
  id: "CRAFT-338",
  slug: "prism-beam-split",
  category: "media",
  title: text("Prism Beam Split", "棱镜分光"),
  hint: text("Split and combine the beam", "点棱镜切换光束"),
  task: text(
    "The incident beam stays still as six rays spread from a single point and reunite.",
    "入射光保持固定，六条色光从同一点依次展开，合拢时回到一条白线。",
  ),
  how: text(
    "Transition transform from rotate(0deg) to rotate(20deg) around 94px 42px.",
    "让 transform 从 rotate(0deg) 过渡到 rotate(20deg)，以 94px 42px 为支点。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 360,
  second: ["spread", "Beam spread", "光谱张角", "°", 10, 30, 18],
  use: text("Optical illustration", "光学示意"),
  avoid: text("Spectral measurement", "分光精度分析"),
});
export const paperPlaneLaunchCase = study({
  id: "CRAFT-339",
  slug: "paper-plane-launch",
  category: "feedback",
  title: text("Paper Plane Send", "纸飞机"),
  hint: text("Launch a paper plane", "放飞纸飞机"),
  task: text(
    "The nose follows the tangent of the arc. Repeated presses wait until landing.",
    "机头跟随弧线方向转动，飞行中再次点击不会重复起飞。",
  ),
  how: text(
    "The nose follows the tangent of the arc. Repeated presses wait until landing. Transition transform from translate(0,0) rotate(-26deg) to translate(64cqw,-22cqw) rotate(47deg).",
    "机头跟随弧线方向转动，飞行中再次点击不会重复起飞。 让 transform 从 translate(0,0) rotate(-26deg) 过渡到 translate(64cqw,-22cqw) rotate(47deg)。",
  ),
  scenes: [
    ["studio", "Studio", "浅色"],
    ["dark", "Dark", "暗色"],
  ],
  duration: 360,
  second: ["travel", "Flight arc", "飞行距离", "", 16, 44, 28],
  use: text("Send previews", "发送动效预览"),
  avoid: text("Delivery receipts", "送达凭证"),
});
export const metroMapPinCase = study({
  id: "CRAFT-340",
  slug: "metro-map-pin",
  category: "nav",
  title: text("Metro Transfer Pin", "地铁换乘站点"),
  hint: text("Tap a station to glide the train", "点击站名，列车沿线滑行抵达"),
  task: text(
    "A vermilion train dot glides between Swiss metro stations with crisp arrival rings.",
    "朱红列车标记在站点间平滑滑行，抵达后展开换乘指示。",
  ),
  how: text(
    "Translate marker along fixed SVG coordinates with ease-out transition.",
    "按预设坐标平滑平移标记并联动站点高亮。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 420,
  second: ["travel", "Arrival ring", "抵达光圈", "px", 4, 16, 10],
  use: text("Step trackers and transit maps.", "路线进度与步骤指示。"),
  avoid: text("Dense unlabeled charts.", "高密度无标签图表。"),
});
export const apertureStopRingCase = study({
  id: "CRAFT-341",
  slug: "aperture-stop-ring",
  category: "media",
  title: text("Aperture Stop Ring", "光圈刻度拨环"),
  hint: text("Switch f-stops to close the iris", "切换光圈值观察孔径收拢"),
  task: text(
    "A clean Swiss iris contracts smoothly across four classic photography f-stops.",
    "极简圆环光圈在四档经典值间平滑缩放并同步景深数字。",
  ),
  how: text(
    "Scale concentric aperture disc and animate ring stroke width.",
    "缩放孔径圆片并过渡刻度高亮。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 360,
  second: ["blur", "Iris ease", "收拢弹性", "%", 0, 24, 12],
  use: text("Camera and optical parameter pickers.", "摄影与光学参数切换。"),
  avoid: text("Text-only option menus.", "纯文字设置菜单。"),
});
export const typeSpecimenPairCase = study({
  id: "CRAFT-342",
  slug: "type-specimen-pair",
  category: "control",
  title: text("Type Specimen Pair", "字号对比试纸"),
  hint: text("Cycle editorial size presets", "切换三组字阶观察基线变化"),
  task: text(
    "Swiss headline specimen smoothly shifts scale and tracking across three editorial presets.",
    "海报样张在三组字号与字距间平滑切换，直观感受呼吸感。",
  ),
  how: text(
    "Transition font-size and letter-spacing together on one baseline.",
    "同步过渡字号、字距与行高。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 340,
  second: ["ratio", "Tracking", "字距步长", "px", 0, 8, 3],
  use: text("Typography pickers and theme switchers.", "字体与排版预设切换。"),
  avoid: text("Dense tables.", "密集数据表。"),
});
export const envelopeWaxLiftCase = study({
  id: "CRAFT-343",
  slug: "envelope-wax-lift",
  category: "media",
  title: text("Envelope Wax Lift", "信封启封抽信"),
  hint: text("Tap the seal to open the envelope", "点击朱红封口掀开信封"),
  task: text(
    "A minimalist envelope flap lifts smoothly as an editorial letter rises from inside.",
    "点击火漆封口后三角信盖上掀，内部信纸随之轻盈抽出。",
  ),
  how: text(
    "Combine flap rotateX transform with staggered letter translateY.",
    "信盖透视翻折配合信纸错峰上移。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 480,
  second: ["lift", "Letter lift", "信纸抽出", "px", 10, 42, 26],
  use: text(
    "Welcome notes, invitations, and confirmation reveals.",
    "邀请函、贺卡与仪式感确认。",
  ),
  avoid: text("High-frequency utility forms.", "高频后台表单。"),
});
export const compassRoseNorthCase = study({
  id: "CRAFT-344",
  slug: "compass-rose-north",
  category: "control",
  title: text("Compass Needle", "罗盘指针寻北"),
  hint: text("Pick a heading to swing the needle", "切换方位角感受阻尼寻北"),
  task: text(
    "A dual-tone Swiss compass needle rotates smoothly with gentle overshoot to cardinal bearings.",
    "红白双色菱形磁针带轻度阻尼过冲指向四个主方位。",
  ),
  how: text(
    "Rotate needle group around center with spring cubic-bezier.",
    "绕圆心使用弹性曲线旋转磁针。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 520,
  second: ["overshoot", "Needle spring", "磁针过冲", "%", 0, 30, 15],
  use: text("Orientation widgets and map headers.", "地图朝向与指南针组件。"),
  avoid: text("Linear progress bars.", "线性进度条。"),
});
export const gridModuleSnapCase = study({
  id: "CRAFT-345",
  slug: "grid-module-snap",
  category: "nav",
  title: text("Grid Quadrant Snap", "网格象限吸附"),
  hint: text(
    "Click any quadrant to snap the block",
    "点击任意象限吸附红色色块",
  ),
  task: text(
    "A vermilion Swiss module glides cleanly across four dotted reference quadrants.",
    "朱红模块在四个虚线参考象限间精准吸附飞跃。",
  ),
  how: text(
    "Map quadrant index to translate(x%, y%) inside a 2×2 CSS grid.",
    "将象限索引映射为二维百分比平移。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 360,
  second: ["pad", "Gap", "格间距", "px", 2, 16, 8],
  use: text("Layout pickers and PIP dock controls.", "布局与角落停靠选择。"),
  avoid: text("Long vertical lists.", "长纵向列表。"),
});
export const receiptPrintTearCase = study({
  id: "CRAFT-346",
  slug: "receipt-print-tear",
  category: "feedback",
  title: text("Thermal Receipt Feed", "热敏小票吐出"),
  hint: text("Tap to feed or tear the receipt", "点击打印吐出或撕下小票"),
  task: text(
    "A crisp paper receipt feeds smoothly downward out of a minimalist black slot.",
    "白色热敏小票从黑色出纸口平滑向下吐出，再次点击撕下复位。",
  ),
  how: text(
    "Reveal receipt height and translateY inside an overflow-hidden slot.",
    "裁剪出纸口下方区域并平滑位移。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 460,
  second: ["feed", "Paper feed", "出纸行程", "px", 10, 36, 24],
  use: text(
    "Order receipts and export confirmations.",
    "订单凭证与导出完成提示。",
  ),
  avoid: text("Inline form errors.", "表单行内错误。"),
});
export const loupeZoomSlideCase = study({
  id: "CRAFT-347",
  slug: "loupe-zoom-slide",
  category: "media",
  title: text("Proof Zoom Steps", "校样比例推杆"),
  hint: text(
    "Switch between 100%, 150% and 200%",
    "点击倍率在取景框内无损放大",
  ),
  task: text(
    "Grid-backed Swiss specimen zooms smoothly inside a fixed inspection frame.",
    "带坐标网格的排版样张在固定检查框内平滑切换三档倍率。",
  ),
  how: text(
    "Scale inner specimen container smoothly inside overflow-hidden viewport.",
    "裁剪视口内平滑过渡 transform: scale。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 360,
  second: ["scale", "Max zoom", "最大倍率", "%", 140, 240, 200],
  use: text("Image viewers and PDF proof tools.", "图片查看与设计校样。"),
  avoid: text("Full-page navigation.", "整页导航。"),
});
export const binderClipClampCase = study({
  id: "CRAFT-348",
  slug: "binder-clip-clamp",
  category: "control",
  title: text("Binder Clip Clamp", "长尾夹合拢"),
  hint: text("Tap to clamp or release the clip", "点击夹紧或松开长尾夹"),
  task: text(
    "Twin wire handles fold flat against a black binder clip as the stack locks tight.",
    "点击后黑色金属长尾夹双翼平滑合拢，纸堆边缘同步压实。",
  ),
  how: text(
    "Rotate left/right handle divs around inner hinge origins.",
    "围绕铰链原点对称旋转双侧线框手柄。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 340,
  second: ["angle", "Clamp angle", "开合角度", "deg", 12, 48, 30],
  use: text("Lock/unlock toggles and draft pinning.", "锁定开关与文档固定。"),
  avoid: text("Silent background sync.", "静默后台同步。"),
});
export const colorChipFanCase = study({
  id: "CRAFT-349",
  slug: "color-chip-fan",
  category: "media",
  title: text("Swiss Swatch Fan", "色卡扇形展开"),
  hint: text(
    "Click to fan out five Swiss swatches",
    "点击展开或合拢五张瑞士色卡",
  ),
  task: text(
    "Five authentic Swiss print swatches smoothly fan out from a shared bottom pivot.",
    "五张瑞士印刷色票围绕底部铆钉平滑扇形张开，点选突出色号。",
  ),
  how: text(
    "Rotate each swatch strip by centered index offset around bottom origin.",
    "按中心偏移角度绕底部原点旋转展开。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 420,
  second: ["spread", "Fan spread", "展开角度", "deg", 8, 22, 15],
  use: text("Theme and palette selectors.", "色板与主题预览选择器。"),
  avoid: text("Dense multi-row pickers.", "密集多行色盘。"),
});
export const vernierZeroSlideCase = study({
  id: "CRAFT-350",
  slug: "vernier-zero-slide",
  category: "control",
  title: text("Vernier Zero Slide", "游标零点对齐"),
  hint: text(
    "Step the vernier scale across ticks",
    "点击档位滑动红线游标精准读数",
  ),
  task: text(
    "A Swiss vernier hairline glides crisply across evenly spaced millimeter graduations.",
    "细红游标线在等距毫米刻度间平滑滑行并锁定精确读数。",
  ),
  how: text(
    "Translate cursor indicator along a fixed tick grid with ease-out.",
    "按刻度索引等距平移游标指针。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 360,
  second: ["step", "Tick gap", "刻度间距", "px", 8, 20, 12],
  use: text("Precision measurement and scrubber UI.", "精密测量与时间轴读数。"),
  avoid: text("Binary toggles.", "二元开关。"),
});
export const metronomeArmTickCase = study({
  id: "CRAFT-351",
  slug: "metronome-arm-tick",
  category: "media",
  title: text("Metronome Arm", "机械节拍摆臂"),
  hint: text("Tap to swing the pendulum arm", "点击切换左右节拍摆动"),
  task: text(
    "A minimalist brass-weight metronome arm swings symmetrically with a crisp red beat weight.",
    "极简节拍器摆臂围绕底部原点对称摆动，红色配重标识拍点。",
  ),
  how: text(
    "Rotate arm element around bottom pivot with cubic-bezier easing.",
    "绕底部轴心对称旋转摆臂。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 420,
  second: ["angle", "Swing angle", "摆幅角度", "deg", 12, 34, 24],
  use: text(
    "Tempo controls and rhythmic indicators.",
    "节奏控制与音频节拍指示。",
  ),
  avoid: text("Text paragraphs.", "长文本段落。"),
});
export const typeKerningPairCase = study({
  id: "CRAFT-352",
  slug: "type-kerning-pair",
  category: "control",
  title: text("Kerning Pair Tune", "字符字偶距微调"),
  hint: text(
    "Adjust optical spacing between A and V",
    "切换松紧三档观察 A V 光学间距",
  ),
  task: text(
    "Classic AV kerning pair smoothly slides horizontally with a live negative-tracking readout.",
    "经典 AV 字母对在三档字偶距间平滑微调并显示实时间距数值。",
  ),
  how: text(
    "Transition horizontal translateX on the trailing glyph.",
    "对右侧字符应用平滑水平位移。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 320,
  second: ["shift", "Kern shift", "字偶位移", "px", 0, 14, 6],
  use: text(
    "Font editors and type inspector panels.",
    "字体工具与排版检查器。",
  ),
  avoid: text("Long prose.", "长篇正文。"),
});
export const ledgerTabFlipCase = study({
  id: "CRAFT-353",
  slug: "ledger-tab-flip",
  category: "nav",
  title: text("Ledger Tab Flip", "账本索引翻页"),
  hint: text("Switch ledger tabs on the right edge", "点击右侧索引签切换账页"),
  task: text(
    "Three stepped Swiss ledger tabs reveal crisp page headers smoothly.",
    "三枚阶梯索引签切换对应页签，纸面内容平滑过渡。",
  ),
  how: text(
    "Swap active index tab state and animate inner content opacity/translateY.",
    "激活页签并平滑位移正文。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 320,
  second: ["rise", "Page rise", "页内位移", "px", 4, 18, 10],
  use: text("Archival notebooks and multi-tab cards.", "档案笔记本与标签页。"),
  avoid: text("Deeply nested settings.", "深层嵌套设置。"),
});
export const gaugePressureBarCase = study({
  id: "CRAFT-354",
  slug: "gauge-pressure-bar",
  category: "feedback",
  title: text("Pressure Gauge Bar", "气压红线仪表"),
  hint: text(
    "Tap levels to test the redline alert",
    "切换压力档位观察红线预警",
  ),
  task: text(
    "A clean horizontal bar meter shifts cleanly from neutral ink into vermilion past redline.",
    "极简水平气压表在安全档与红线预警档间平滑填充并切换警示色。",
  ),
  how: text(
    "Transition fill width and background color at threshold.",
    "按阈值过渡进度条宽度与警示色。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 360,
  second: ["limit", "Redline", "红线阈值", "%", 60, 90, 75],
  use: text("Quota meters and system health bars.", "配额仪表与系统负载条。"),
  avoid: text("Unbounded counters.", "无上限计数器。"),
});
export const slideProjectorTrayCase = study({
  id: "CRAFT-355",
  slug: "slide-projector-tray",
  category: "media",
  title: text("Projector Slide Tray", "幻灯片卡槽推进"),
  hint: text("Advance numbered slides smoothly", "点击推进下一张编号幻灯片"),
  task: text(
    "Three numbered Swiss projection slides translate horizontally inside a crisp carousel slot.",
    "三张编号胶片在固定投影窗内平滑横移切换。",
  ),
  how: text(
    "Translate slide strip by index * -100% inside overflow-hidden frame.",
    "裁剪视口内按索引百分比横移片轨。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 380,
  second: ["travel", "Slot edge", "框边留白", "px", 2, 12, 6],
  use: text("Story decks and photo carousels.", "图集轮播与幻灯片放映。"),
  avoid: text("Complex data tables.", "复杂数据表。"),
});
export const inkRollerCoatCase = study({
  id: "CRAFT-356",
  slug: "ink-roller-coat",
  category: "media",
  title: text("Ink Roller Reveal", "油墨滚筒显字"),
  hint: text(
    "Tap to roll vermilion ink across the plate",
    "点击滚筒平涂显出白色字样",
  ),
  task: text(
    "A horizontal vermilion ink pass sweeps smoothly across a white plate to reveal crisp typography.",
    "朱红油墨层从左向右平滑滚涂，显露出对比鲜明的白色字样。",
  ),
  how: text(
    "Animate clip-path inset(0 X% 0 0) on the overlaid red plate.",
    "对覆盖层执行水平 clip-path 裁切展开。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 500,
  second: ["sweep", "Roller ease", "滚涂阻尼", "%", 0, 30, 12],
  use: text("Banner reveals and headline emphasis.", "刊头揭示与强调动效。"),
  avoid: text("Inline reading body.", "长篇正文阅读。"),
});
export const dialSafeTumblerCase = study({
  id: "CRAFT-357",
  slug: "dial-safe-tumbler",
  category: "control",
  title: text("Safe Dial Tumbler", "密码拨盘刻度"),
  hint: text("Click to step the combination dial", "点击旋转拨盘对齐红色顶针"),
  task: text(
    "A dark machined combination dial clicks smoothly in 45° increments toward the red index.",
    "黑色金属感密码拨盘按 45° 步进顺滑旋转并与顶部红线对齐。",
  ),
  how: text(
    "Increment cumulative rotation angle so the dial never rewinds awkwardly.",
    "累加旋转角度防止跨圈倒转。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 340,
  second: ["deg", "Step angle", "步进角", "deg", 30, 90, 45],
  use: text("Combination locks and step dials.", "密码拨盘与档位旋钮。"),
  avoid: text("Text inputs.", "纯文本输入。"),
});
export const rulerCmInchFlipCase = study({
  id: "CRAFT-358",
  slug: "ruler-cm-inch-flip",
  category: "control",
  title: text("Metric / Imperial Ruler", "厘米英寸双面尺"),
  hint: text("Tap to flip between cm and inch", "点击在厘米与英寸刻度间切换"),
  task: text(
    "A clean Swiss ruler toggles smoothly between metric centimeters and imperial inches.",
    "双单位标尺在厘米与英寸间平滑切换，同步更新刻度密度与单位。",
  ),
  how: text(
    "Swap tick density and fade unit readout with subtle vertical shift.",
    "切换刻度密度并平滑过渡单位标识。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 340,
  second: ["ticks", "Density", "刻度密度", "px", 4, 12, 8],
  use: text(
    "Unit switchers in design and engineering apps.",
    "工程与设计软件单位切换。",
  ),
  avoid: text("Marketing headlines.", "营销大标题。"),
});
export const filmFrameCounterCase = study({
  id: "CRAFT-359",
  slug: "film-frame-counter",
  category: "feedback",
  title: text("Film Frame Counter", "胶卷过片计数器"),
  hint: text(
    "Click advance to roll to the next frame",
    "点击过片推进圆形计数窗",
  ),
  task: text(
    "A circular vintage camera frame counter advances cleanly from frame 01 through 36.",
    "仿旁轴相机圆形取景窗，点击过片逐帧平滑滚动计数。",
  ),
  how: text(
    "Translate stacked frame numbers inside a clipped circular window.",
    "在圆形裁剪窗内平滑位移帧号序列。",
  ),
  scenes: [["studio", "Studio", "工作台"]],
  duration: 280,
  second: ["max", "Roll size", "胶卷张数", "f", 12, 36, 36],
  use: text("Pagination counters and steppers.", "分页计数与步进器。"),
  avoid: text("Dense numeric tables.", "密集数字表格。"),
});
export const tasteVerdictStampCase = study({
  id: "CRAFT-360",
  slug: "taste-verdict-stamp",
  category: "feedback",
  title: text("Taste Verdict Stamp", "审美裁决印章"),
  hint: text("Stamp approve or reject with a reason", "点击喜欢或否掉，记入 taste.md"),
  task: text("Inspired by TasteTrainer: stamp a visual verdict and reason tag into a live taste.md rule ledger.", "源自 TasteTrainer：点击裁决与理由标签，实时盖章并写入底部 taste.md 规则栏。"),
  how: text("Reveal a rotated ink stamp and smoothly update the appended rule row.", "旋转盖下裁决印章并平滑更新底部规则记录。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 320,
  second: ["tilt","Stamp tilt","印章倾角","deg",4,18,10],
  use: text("Preference curation and design review flows.", "审美筛选与设计评审记录。"),
  avoid: text("Silent auto-saving forms.", "静默后台自动保存。"),
});
export const curioCabinetSortCase = study({
  id: "CRAFT-361",
  slug: "curio-cabinet-sort",
  category: "nav",
  title: text("Curio Cabinet Sort", "奇珍柜抽屉筛选"),
  hint: text("Filter cards across local drawers", "切换抽屉标签观察卡片收敛"),
  task: text("Inspired by Curio: filter local bookmark cards smoothly across topic drawers while keeping a focus pill visible.", "源自 Curio 奇珍柜：按主题抽屉流畅筛选本地收藏卡片并同步数量。"),
  how: text("Transition card opacity/scale when active drawer changes.", "随抽屉分类变化平滑过渡卡片显隐。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 300,
  second: ["pad","Card gap","卡片间距","px",4,16,8],
  use: text("Bookmark walls and curated feeds.", "收藏墙与策展看板。"),
  avoid: text("Linear chronological logs.", "纯时间线日志。"),
});
export const longformOutlineUnfoldCase = study({
  id: "CRAFT-362",
  slug: "longform-outline-unfold",
  category: "nav",
  title: text("Longform Outline Unfold", "长文大纲展开"),
  hint: text("Step through thesis to footnotes", "点击推进从命题到脚注的结构展开"),
  task: text("Inspired by LongformStudio: one thesis unfolds smoothly into summary, sections, and footnotes.", "源自长文工坊：单句命题逐层错峰展开为摘要、小节与脚注来源。"),
  how: text("Reveal stacked outline rows with crisp staggered opacity and height.", "按阶段索引错峰展开层级提纲。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 360,
  second: ["stagger","Step delay","层级错峰","ms",20,100,50],
  use: text("Outline builders and editorial workflows.", "写作大纲与内容生成流程。"),
  avoid: text("Single-line search bars.", "单行搜索输入框。"),
});
export const denghuoLampPullCase = study({
  id: "CRAFT-363",
  slug: "denghuo-lamp-pull",
  category: "media",
  title: text("Denghuo Reading Lamp", "灯火拉线书架"),
  hint: text("Pull the lamp cord to illuminate spines", "点击拉线开灯并轻抬书脊"),
  task: text("Inspired by Denghuo: pull the hanging lamp cord to bathe four numbered mystery book spines in warm light.", "源自「灯火」：拉动吊灯开关洒下暖光，点选书脊轻倾抬出而不挤走相邻书籍。"),
  how: text("Combine hanging cord bounce, radial light cone opacity, and individual spine lift.", "吊线回弹配合光锥淡入与单本斜抬。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 420,
  second: ["lift","Spine lift","书脊抬升","px",4,18,10],
  use: text("Bookstores, galleries, and late-night reading modes.", "书店展陈与深夜阅读模式。"),
  avoid: text("Bright enterprise dashboards.", "高密度亮色后台报表。"),
});
export const penpalInlinePolishCase = study({
  id: "CRAFT-364",
  slug: "penpal-inline-polish",
  category: "control",
  title: text("Penpal Inline Polish", "笔友行内润色"),
  hint: text("Switch between original, translation & polish", "切换原文、行间翻译与划线润色"),
  task: text("Inspired by Penpal: review English letters inline with translation and strike-through polish without modal walls.", "源自「英文笔友」：在信件原位切换翻译与划线润色，绝不弹窗遮住上下文。"),
  how: text("Keep sentence container stable while toggling inline annotations.", "固定信纸容器平滑显现行内译注与修订词。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 300,
  second: ["pad","Line space","行间留白","px",4,16,10],
  use: text("Language learning and editorial proof tools.", "语言学习与文本润色工具。"),
  avoid: text("Plain static footnotes.", "纯静态长脚注。"),
});
export const moyuBossVeilCase = study({
  id: "CRAFT-365",
  slug: "moyu-boss-veil",
  category: "feedback",
  title: text("Stealth Reading Veil", "隐身阅读老板键"),
  hint: text("Toggle boss key or hover off to veil text", "点击老板键柔化隐藏并保留阅读行"),
  task: text("Inspired by MoyuDesk: dissolve reading text into a calm minimal veil while keeping the exact active line anchored.", "源自 MoyuDesk：按下老板键柔化隐藏正文，切回时精准停留在刚才读到的那一行。"),
  how: text("Crossfade frosted veil overlay while maintaining highlighted line position.", "叠加柔和遮罩并记忆当前行高亮位置。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 280,
  second: ["blur","Veil blur","遮罩模糊","px",2,16,8],
  use: text("Focus overlays and privacy veils.", "隐私遮罩与专注阅读浮窗。"),
  avoid: text("Destructive content clearing.", "清空用户内容的破坏操作。"),
});
export const wordseedRootSproutCase = study({
  id: "CRAFT-366",
  slug: "wordseed-root-sprout",
  category: "media",
  title: text("Wordseed Root Sprout", "词种子词根拆分"),
  hint: text("Tap to split morphemes and sprout meaning", "点击拆分词根并展开词源故事"),
  task: text("Inspired by WordSeed: split a word into Latin roots while its concise story card blooms below.", "源自「词种子」：点击将单词拆解为词根胶囊，下方生长出简洁词源卡片。"),
  how: text("Spread morpheme pills horizontally while expanding story opacity.", "水平拉开词根间距并淡入释义。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 360,
  second: ["gap","Root gap","词根间距","px",4,24,14],
  use: text("Vocabulary cards and syntax breakdown UI.", "单词学习与语法拆解卡片。"),
  avoid: text("Dense dictionary dumps.", "密集纯文本词典。"),
});
export const ideaRadarFunnelCase = study({
  id: "CRAFT-367",
  slug: "idea-radar-funnel",
  category: "feedback",
  title: text("Idea Radar Cutoff", "机会雷达筛选阀"),
  hint: text("Raise cutoff to keep only high-conviction ideas", "提高通过阈值只保留高分机会卡"),
  task: text("Inspired by Idea Radar: adjust the strict pass-rate threshold so low-score ideas recede calmly.", "源自 Idea Radar：切换严苛通过阈值，低分场景卡柔和退隐，只留下高确定性机会。"),
  how: text("Dim and scale cards below threshold while highlighting qualified items.", "按阈值同步过渡卡片透明度与缩放。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 300,
  second: ["bar","Base score","默认阈值","pt",40,90,75],
  use: text("Triage queues and score filters.", "机会筛选与评分队列。"),
  avoid: text("Equal-priority checklists.", "等权重待办清单。"),
});
export const readingshelfEpubShelveCase = study({
  id: "CRAFT-368",
  slug: "readingshelf-epub-shelve",
  category: "media",
  title: text("EPUB Spine Shelve", "开卷新书上架"),
  hint: text("Drop EPUB into the waiting shelf slot", "点击上架将新书滑入书架空位"),
  task: text("Inspired by ReadingShelf: a freshly imported EPUB slides smoothly into its waiting shelf slot without bumping neighbors.", "源自「开卷」：新导入的 EPUB 平滑落入书架预留空位，不挤动原有书籍。"),
  how: text("Translate imported spine into an open dashed slot with spring settle.", "将新书脊平滑位移至虚线预留空位。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 420,
  second: ["drop","Drop height","落位高度","px",10,40,24],
  use: text("Library import and slot assignment flows.", "资源导入与书架归位交互。"),
  avoid: text("Immediate abrupt list replacement.", "整表瞬间闪换。"),
});
export const lineagePathTraceCase = study({
  id: "CRAFT-369",
  slug: "lineage-path-trace",
  category: "nav",
  title: text("Lineage Path Trace", "关系星图寻路"),
  hint: text("Pick a target figure to trace shortest path", "点选人物绘制最短关系路径"),
  task: text("Inspired by 千年人物关系图谱: trace the shortest path between historical figures with animated stroke lines.", "源自「千年人物关系图谱」：切换目标人物，沿 SVG 路径绘制最短关系连线并淡化无关节点。"),
  how: text("Animate stroke-dashoffset along the active relational edge.", "通过 stroke-dashoffset 平滑点亮关系边。"),
  scenes: [["studio","Studio","工作台"]],
  duration: 460,
  second: ["glow","Node size","节点直径","px",4,12,7],
  use: text("Knowledge graphs and citation paths.", "知识图谱与引文寻路。"),
  avoid: text("Linear breadcrumbs.", "单层线性面包屑。"),
});
export const chameleonInkSamplerCase = study({
  id: "CRAFT-370",
  slug: "chameleon-ink-sampler",
  category: "control",
  title: text("Chameleon Ink Sampler", "变色墨水采样"),
  hint: text("Drag reticle across host zones or dock left", "拖动准星采样宿主底色，或贴边潜伏"),
  task: text(
    "Distilled from moyu-desk ColorPanel.vue, colors.ts (20-step WCAG ink convergence), and AnchorBar.vue edge docking.",
    "源自「摸鱼工作台」ColorPanel.vue、colors.ts（20 步 WCAG 对比度线性收敛算法）与 AnchorBar.vue 左缘耳标潜伏。"
  ),
  how: text(
    "Sample host background with pointer drag, converge ink toward black/white in 20 steps until contrast >= floor, and dock card to a 5px edge ear.",
    "指针拖拽采样宿主底色，用 20 步线性插值收敛文字墨水至目标对比度，并支持收进左缘半圆耳标。"
  ),
  scenes: [["studio", "Studio", "工作台"], ["dark", "Dark", "暗面"]],
  duration: 360,
  second: ["contrastFloor", "Contrast floor", "对比度下限", ":1", 4.5, 12, 7],
  use: text("Floating readers, HUD overlays, and adaptive tooltips.", "悬浮阅读窗、桌面 HUD 与自适应气泡。"),
  avoid: text("Static fixed-color overlays on busy wallpapers.", "固定死色的半透明遮罩层。"),
});
export const primeLampWallCase = study({
  id: "CRAFT-371",
  slug: "prime-lamp-wall",
  category: "feedback",
  title: text("Prime Lamp Wall", "质数错相灯墙"),
  hint: text("Compare prime 37/53 phase vs sync flash, tap lamps", "对比质数错相与齐闪，点击点亮书灯"),
  task: text(
    "Distilled from denghuo tribute/wall.ts prime-modulo breathing cadence (dur 3.2+(i*37)%spread/10, delay -(i*53)%40/10) and city.ts caption link.",
    "源自「灯火」tribute/wall.ts 的质数取模错相呼吸算法（37/53 错开周期与负延迟相位）及 city.ts 夜窗题词联动。"
  ),
  how: text(
    "Toggle prime-modulo phase against synchronized flashing, light unlit lamps with a spreading ring ripple, and reveal book inscriptions.",
    "一键对比机械齐闪与质数错相呼吸；点亮未亮灯位释放扩散涟漪并联动底部夜窗题词。"
  ),
  scenes: [["dark", "Night", "夜窗"], ["studio", "Day", "纸面"]],
  duration: 380,
  second: ["spread", "Phase spread", "周期散布", "x", 1, 31, 23],
  use: text("Memorial walls, activity grids, and ambient presence boards.", "纪念灯墙、活跃矩阵与环境状态板。"),
  avoid: text("Synchronized blinking warning matrices.", "全屏同步闪烁的警告阵列。"),
});
export const darkroomLoupeCompareCase = study({
  id: "CRAFT-372",
  slug: "darkroom-loupe-compare",
  category: "media",
  title: text("Darkroom Loupe Compare", "暗房光学放大镜"),
  hint: text("Hover 200% loupe, drag slider, or hold original", "移动 200% 放大镜、拉帘对比或按住看原图"),
  task: text(
    "Distilled from Revive Canvas.tsx: 200% cursor-tracking optical loupe, slider clip-path compare, hold-to-original, and diagnostic fix toggles.",
    "源自「Revive」Canvas.tsx：200% 光标跟随光学放大镜、拉帘裁切对比、按住看原图与可勾选诊断修复标签。"
  ),
  how: text(
    "Toggle restoration fixes to update the fidelity bar live; inspect details with a pure-vector optical loupe or drag the split curtain.",
    "开关修复标签实时联动还原度条；用纯矢量同构放大镜或可拖动拉帘检视前后细节。"
  ),
  scenes: [["studio", "Studio", "暗房亮面"], ["dark", "Dark", "暗房深色"]],
  duration: 300,
  second: ["zoom", "Loupe zoom", "放大倍率", "×", 1.5, 3, 2],
  use: text("Photo restoration, design QA, and before/after print reviews.", "老照片修复、视觉走查与前后对比。"),
  avoid: text("Separate stacked thumbnails requiring eye-jumping.", "上下分离且来回跳眼的对比缩略图。"),
});
export const graphCameraFrameCase = study({
  id: "CRAFT-373",
  slug: "graph-camera-frame",
  category: "nav",
  title: text("Graph Camera Frame", "星图包围盒运镜"),
  hint: text("Pick a clue to frame, drag canvas to interrupt", "点击线索框选飞镜，拖拽平移可随时打断"),
  task: text(
    "Distilled from 千年人物关系图谱 view.ts (fitBox, frameIndices, cubic-out animateTo with animId cancellation) and clues.ts bounding-box framing.",
    "源自「千年人物关系图谱」view.ts（fitBox 包围盒缩放、440ms 三次缓出与 animId 竞态中断）及 clues.ts 线索运镜。"
  ),
  how: text(
    "Compute the bounding box of active clue nodes, animate camera {k, tx, ty} with cubic-out easing, and cancel rAF immediately on pointer pan.",
    "实时计算线索节点群包围盒并飞镜框选；拖拽画布瞬间自增 animId 中断旧动画。"
  ),
  scenes: [["studio", "Studio", "星图纸面"], ["dark", "Dark", "夜空图谱"]],
  duration: 440,
  second: ["pad", "Frame padding", "框选边距", "px", 14, 48, 28],
  use: text("Knowledge graphs, timeline maps, and multi-node storytelling.", "知识图谱、历史星图与多节点叙事。"),
  avoid: text("Hard viewport snaps when switching focus clusters.", "切换群组时生硬瞬移视口。"),
});
export const readingTemperatureBarCase = study({
  id: "CRAFT-374",
  slug: "reading-temperature-bar",
  category: "data",
  title: text("Reading Temperature Bar", "阅读温度计"),
  hint: text("Skim to 96% vs dwell to unlock level 4", "对比速览到底与久读满温（Lv.4）"),
  task: text(
    "Distilled from folio useReadingTemperature.js: scroll depth caps at tier 3; only staying past dwell threshold unlocks tier 4 warmth.",
    "源自「folio」useReadingTemperature.js：滚动进度最多贡献 0–3 档基础热度，停留满阈值才晋升第 4 档满温，离开即冷却。"
  ),
  how: text(
    "Combine Math.floor(progress * 3) (capped at 3 when >= 0.95) with a +1 dwell bonus into a 5-tier thermal scale.",
    "将进度打底档位与停留阈值加成相加，驱动五档温度刻度与连续阅读细线。"
  ),
  scenes: [["studio", "Studio", "纸面"], ["dark", "Dark", "暗面"]],
  duration: 360,
  second: ["dwellTarget", "Dwell threshold", "停留阈值", "s", 4, 20, 8],
  use: text("Long-form reading feedback and essay completion cues.", "长文精读反馈与深度阅读进度。"),
  avoid: text("Gamified streaks that punish fast skimming.", "强迫打卡的焦虑进度条。"),
});
export const proceduralRainSynthCase = study({
  id: "CRAFT-375",
  slug: "procedural-rain-synth",
  category: "media",
  title: text("Procedural Rain Synth", "纯算法雨声合成"),
  hint: text("Toggle Web Audio synth or drag cutoff line", "点击合成雨声，或左右拖低通截止频率"),
  task: text(
    "Distilled from moyu-desk audio/rain.ts: zero-asset Web Audio brown noise with HPF 260Hz, LPF 2200Hz (Q=0.6), 0.06Hz LFO, and exponential fade.",
    "源自「摸鱼工作台」audio/rain.ts：零音频文件，Web Audio 棕噪声经高/低通滤波与 0.06Hz LFO 阵雨调制，指数包络淡入淡出。"
  ),
  how: text(
    "Drag horizontally to sweep the lowpass cutoff across a live SVG spectrum while optional Web Audio synthesizes matching rain.",
    "水平拖拽扫过低通截止频率，实时重绘频响包络曲线并同步 Web Audio 滤波参数。"
  ),
  scenes: [["dark", "Night", "夜雨"], ["studio", "Day", "纸面"]],
  duration: 350,
  second: ["lfoDepth", "LFO depth", "阵雨调制", "Hz", 100, 800, 420],
  use: text("Ambient focus audio and procedural soundscapes.", "专注环境音与零资源程序化音效。"),
  avoid: text("Auto-playing audio without explicit gesture.", "未经用户点击自动出声。"),
});
export const focusCapsuleMorphCase = study({
  id: "CRAFT-376",
  slug: "focus-capsule-morph",
  category: "feedback",
  title: text("Focus Capsule Morph", "专注进度悬浮舱"),
  hint: text("Click articles while focusing, collapse or finish", "专注中点选条目实时计数，可折叠/结算"),
  task: text(
    "Distilled from Curio FocusDock.tsx (mini pill ↔ dock + visited tracking) and anatomy JobCapsule.tsx (non-blocking ETA + done state).",
    "源自「Curio」FocusDock.tsx（药丸折叠与已读追踪）及「anatomy」JobCapsule.tsx（不阻塞阅读的 ETA 估算与完成态）。"
  ),
  how: text(
    "Track opened items passively during focus, morph smoothly between pill/dock/done states, and compute live ETA from elapsed/done.",
    "阅读不中断地向悬浮舱累计已读条数，平滑切换药丸、计时舱与绿边完成态。"
  ),
  scenes: [["studio", "Studio", "工作台"], ["dark", "Dark", "暗面"]],
  duration: 320,
  second: ["targetItems", "Target items", "目标条数", "条", 2, 6, 4],
  use: text("Background jobs, reading sessions, and batch imports.", "后台任务、专注计时与批量导入。"),
  avoid: text("Full-screen blocking loading spinners.", "锁死全屏的模态加载框。"),
});
export const hardGateTriageCase = study({
  id: "CRAFT-377",
  slug: "hard-gate-triage",
  category: "control",
  title: text("Hard Gate Triage", "硬软判据审阅台"),
  hint: text("Toggle gates hard/soft & switch filters", "切换硬/软闸门释放卡片，筛选保持选中"),
  task: text(
    "Distilled from idea-radar triage.js: 5 hard/soft veto gates plus B3 switchFilter selection preservation across filter tabs.",
    "源自「Idea Radar」triage.js：五关硬/软否决闸门实时控制候选池生死，且 B3 switchFilter 在筛选切换时严格保活当前选中卡。"
  ),
  how: text(
    "Flip any gate between solid hard-veto and dashed soft-hint to live-release vetoed cards while preserving focus across filter changes.",
    "点击顶部关卡即时切换硬否决/软提示，动态重算存活与否决队列且不丢失选中焦点。"
  ),
  scenes: [["studio", "Studio", "审阅台"], ["dark", "Dark", "暗面"]],
  duration: 300,
  second: ["strictness", "Hard gates", "硬闸门数", "关", 1, 5, 3],
  use: text("Decision queues, candidate screening, and review desks.", "决策队列、筛选审阅台与门控流程。"),
  avoid: text("Resetting scroll and selection on every tab click.", "每次切筛选都粗暴跳回第一条。"),
});
export const regionCropAnalyzeCase = study({
  id: "CRAFT-378",
  slug: "region-crop-analyze",
  category: "edit",
  title: text("Region Crop Analyze", "归一化框选拆解"),
  hint: text("Drag any direction to crop, then analyze", "双向拖动海报框选区域，点击分析选区"),
  task: text(
    "Distilled from TasteTrainer RegionAnalysis.tsx: normalized 0..10000 bounding coordinates, bidirectional drag, and minimum size gating.",
    "源自「TasteTrainer」RegionAnalysis.tsx：0–10000 归一化坐标、支持任意方向反拉选区与最小面积防误触门槛。"
  ),
  how: text(
    "Capture pointer coordinates into a 0..10000 grid, dim outside with a 999px box-shadow veil, and disable submit when width or height < minSize.",
    "拖拽时实时换算归一化坐标，四周暗罩聚焦选区，低于阈值自动禁用分析提交。"
  ),
  scenes: [["studio", "Studio", "亮面"], ["dark", "Dark", "暗面"]],
  duration: 260,
  second: ["minSize", "Min region", "最小门槛", "", 50, 500, 100],
  use: text("Visual critique tools and cropped AI inspection.", "视觉走查、截图批注与局部 AI 拆解。"),
  avoid: text("Tiny accidental 2px clicks triggering API calls.", "误触 2px 小框就直接发起分析请求。"),
});
export const nearMissSpellGateCase = study({
  id: "CRAFT-379",
  slug: "near-miss-spell-gate",
  category: "feedback",
  title: text("Near-Miss Spell Gate", "近误拼手滑挽留"),
  hint: text("Test typo vs short word vs wrong first char", "对比长词容错、短词不放水与首字母硬拒"),
  task: text(
    "Distilled from wordseed logic.ts isNearMiss & ReviewCard.tsx: strict <=4 short-word rule, first-letter gate, and Levenshtein typo confirmation.",
    "源自「WordSeed」logic.ts 的 isNearMiss 规则：短词 ≤4 不放水、首字母不同硬拒、长词允许编辑距离确认手滑。"
  ),
  how: text(
    "Compute Levenshtein distance live and intercept plausible typos with a character-level diff confirmation card before grading.",
    "实时计算编辑距离，命中手滑区间时先展开逐字符差异挽留卡，避免把会背的词误判成错。"
  ),
  scenes: [["studio", "Studio", "纸面"], ["dark", "Dark", "暗面"]],
  duration: 280,
  second: ["maxDist", "Long tolerance", "长词容差", "", 1, 3, 2],
  use: text("Spaced-repetition recall and forgiving input checks.", "间隔复习拼写与容错型表单校验。"),
  avoid: text("Blindly forgiving short 3-4 letter words like cat/cot.", "对 cat/cot 之类短词也无脑放水。"),
});
export const evidenceCascadeWithdrawCase = study({
  id: "CRAFT-380",
  slug: "evidence-cascade-withdraw",
  category: "data",
  title: text("Evidence Cascade Withdraw", "证据家族级联撤回"),
  hint: text("Withdraw E1 with cascade on/off to see immunity", "撤回源证据 E1，对比级联失效与独立源免疫"),
  task: text(
    "Distilled from knowledge-organizer Reader.tsx submitWithdraw: cascading revocation across same-source lineage while independent sources stay valid.",
    "源自「knowledge-organizer」Reader.tsx 的 submitWithdraw：撤回源证据时仅沿同来源家族级联失效，独立证据链保持稳固。"
  ),
  how: text(
    "Propagate revocation along dependent SVG edges with configurable stagger while keeping Claim B green through independent anchor E4.",
    "沿依赖边按错峰节奏传导朱红撤回态；同时引用独立源 E4 的论点 B 仅划掉 E3 角标而不坍塌。"
  ),
  scenes: [["studio", "Studio", "纸面"], ["dark", "Dark", "暗面"]],
  duration: 340,
  second: ["stagger", "Cascade delay", "传导错峰", "ms", 40, 180, 90],
  use: text("Research handbooks, citation graphs, and audit trails.", "知识手册、引用依赖图谱与合规审计。"),
  avoid: text("Wiping unrelated claims without lineage tracking.", "不区分来源家族地一锅端标红。"),
});
export const frameStepFilmstripCase = study({
  id: "CRAFT-381",
  slug: "frame-step-filmstrip",
  category: "media",
  title: text("Frame Step Filmstrip", "逐帧检片胶片带"),
  hint: text("Step frame-by-frame, scrub strip, or bookmark key frame", "单步进退检视弹簧过冲，刷帧并收藏关键帧"),
  task: text(
    "Distilled from TasteTrainer MovieStage.tsx: 1/fps deterministic stepping, exact 0.001s timestamp bookmarking, and sampled filmstrip scrubbing.",
    "源自「TasteTrainer」MovieStage.tsx：按 1/fps 精确逐帧步进、0.001s 关键帧收藏书签与采样胶片带横滑刷帧。"
  ),
  how: text(
    "Pause on the overshoot peak by default (zero idle rAF); step or scrub across a 24-frame spring curve and pin timestamps to jump back instantly.",
    "默认静止停在过冲峰值（零后台空转）；支持播放、单步进退、胶片带刷帧与精确时间戳回跳。"
  ),
  scenes: [["dark", "Night", "检片台"], ["studio", "Day", "纸面"]],
  duration: 360,
  second: ["fps", "Frame rate", "标称帧率", "fps", 12, 60, 24],
  use: text("Motion QA inspection, video review, and curve debugging.", "动效逐帧评审、视频抽帧与缓动曲线调试。"),
  avoid: text("Coarse progress bars that cannot hit an exact frame.", "只能粗略拖动的普通进度条。"),
});
