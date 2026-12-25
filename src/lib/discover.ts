import { MOTION_CASES, categories, type MotionCase } from "./motion-registry";
import { isPublished, keywords } from "./motion-registry/edition";

const LAB_PROJECT_BY_SLUG: Record<string, string> = {
  // moyu-desk
  "moyu-boss-veil": "moyu-desk",
  "chameleon-ink-sampler": "moyu-desk",
  "procedural-rain-synth": "moyu-desk",
  "reading-veil-bar": "moyu-desk",
  // denghuo
  "denghuo-lamp-pull": "denghuo",
  "prime-lamp-wall": "denghuo",
  "dimmer-lamp-pull": "denghuo",
  // english-penpal
  "penpal-inline-polish": "english-penpal",
  "sentence-pair-align": "english-penpal",
  "paragraph-rewrite-diff": "english-penpal",
  // folio
  "reading-temperature-bar": "folio",
  "toc-anchor-rail": "folio",
  "reading-depth-track": "folio",
  // reading-notes
  "priority-filter-exit": "reading-notes",
  "readingshelf-epub-shelve": "reading-notes",
  "book-spine-shelf": "reading-notes",
  // knowledge-graph
  "inline-evidence-pop": "knowledge-graph",
  "evidence-cascade-withdraw": "knowledge-graph",
  "graph-camera-frame": "knowledge-graph",
  "lineage-path-trace": "knowledge-graph",
};

export const entries = MOTION_CASES.map((motion) => {
  const labProject = LAB_PROJECT_BY_SLUG[motion.slug] ?? null;
  return {
    id: motion.id.replace(/^CRAFT-/, ""),
    slug: motion.slug,
    route: motion.slug,
    motion,
    kind: motion.category,
    legacy: motion.title.zh,
    title: motion.title.zh,
    archived: !isPublished(motion.slug),
    idea: motion.homeTriggerHint.zh,
    labProject,
    state: labProject ? "已演示" : "组件演示",
  };
});
export const sorted = entries
  .slice()
  .sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
export const identity = (d: (typeof entries)[number]) =>
  d.slug + "/" + d.legacy;

const terms: Record<string, string> = {
  "region-crop-analyze": "框选 归一化 坐标 裁切 批注 tastetrainer region crop analyze",
  "near-miss-spell-gate": "近误拼 手滑 编辑距离 拼写 wordseed near miss spell gate",
  "evidence-cascade-withdraw": "证据 级联 撤回 依赖 免疫 knowledge organizer cascade withdraw",
  "frame-step-filmstrip": "逐帧 胶片带 检片 时间戳 过冲 tastetrainer frame step filmstrip",
  "reading-temperature-bar": "阅读 温度计 进度 停留 沉浸 folio reading temperature dwell",
  "procedural-rain-synth": "雨声 合成 棕噪声 滤波 白噪音 moyu desk procedural rain synth",
  "focus-capsule-morph": "专注 胶囊 进度 后台 任务 curio anatomy focus capsule eta",
  "hard-gate-triage": "硬软 判据 审阅台 筛选 保活 idea radar hard gate triage",
  "chameleon-ink-sampler": "变色 墨水 取色 对比度 潜伏 摸鱼 moyu desk wcag ink sampler anchor bar",
  "prime-lamp-wall": "质数 错相 灯墙 呼吸 涟漪 灯火 东野圭吾 denghuo prime lamp wall",
  "darkroom-loupe-compare": "暗房 放大镜 拉帘 原图 对比 修复 revive darkroom loupe slider compare",
  "graph-camera-frame": "星图 包围盒 运镜 飞镜 线索 千年 关系 图谱 graph camera frame fitbox",
  "taste-verdict-stamp": "审美 裁决 印章 taste trainer verdict stamp like dislike markdown",
  "curio-cabinet-sort": "奇珍柜 收藏 卡片 筛选 curio cabinet sort bookmark filter",
  "longform-outline-unfold": "长文 工坊 大纲 展开 longform studio outline unfold structure",
  "denghuo-lamp-pull": "灯火 拉线 台灯 书架 东野圭吾 denghuo lamp pull cord shelf",
  "penpal-inline-polish": "笔友 英文 润色 翻译 行内 penpal inline polish translate",
  "moyu-boss-veil": "摸鱼 老板键 隐身 浮窗 阅读 moyu desk boss key veil stealth",
  "wordseed-root-sprout": "词种子 词根 拆解 故事 wordseed root etymology sprout",
  "idea-radar-funnel": "机会 雷达 筛选 通过率 idea radar funnel cutoff score",
  "readingshelf-epub-shelve": "开卷 书架 epub 上架 装帧 reading shelf book spine",
  "lineage-path-trace": "千年 人物 关系 图谱 寻路 lineage path trace constellation graph",
  "vernier-zero-slide": "游标 零点 刻度 对齐 vernier zero slide caliper scale",
  "metronome-arm-tick": "节拍器 摆臂 节奏 机械 metronome arm tick tempo bpm",
  "type-kerning-pair": "字偶距 微调 排版 字母 kerning pair tracking typography",
  "ledger-tab-flip": "账本 索引签 翻页 档案 ledger tab index flip",
  "gauge-pressure-bar": "气压 表盘 预警 仪表 gauge pressure bar meter warning",
  "slide-projector-tray": "幻灯片 卡槽 推进 放映 slide projector tray carousel",
  "ink-roller-coat": "油墨 滚筒 平涂 显字 ink roller coat wipe reveal",
  "dial-safe-tumbler": "保险箱 密码 拨盘 旋转 dial safe tumbler knob",
  "ruler-cm-inch-flip": "直尺 厘米 英寸 换算 ruler cm inch flip unit",
  "film-frame-counter": "胶卷 过片 计数器 窗口 film frame counter camera roll",
  "metro-map-pin": "地铁 换乘 站点 路线 metro transit station map pin",
  "aperture-stop-ring": "光圈 刻度 摄影 焦距 aperture f-stop iris camera",
  "type-specimen-pair": "字号 试纸 排版 基线 type specimen font scale tracking",
  "envelope-wax-lift": "信封 火漆 启封 邀请函 envelope wax seal letter open",
  "compass-rose-north": "罗盘 指针 方位 寻北 compass rose needle heading north",
  "grid-module-snap": "网格 象限 吸附 布局 grid module quadrant snap layout",
  "receipt-print-tear": "热敏 小票 打印 撕纸 receipt thermal print tear feed",
  "loupe-zoom-slide": "校样 倍率 放大 推杆 loupe zoom proof scale",
  "binder-clip-clamp": "长尾夹 固定 锁定 夹子 binder clip clamp toggle",
  "color-chip-fan": "色卡 扇形 展开 色票 color chip swatch fan palette",
  "pendulum-cradle-balls": "牛顿摆 动量 物理 pendulum cradle",
  "water-ripple-ring": "水波 涟漪 扩散 water ripple",
  "elevator-floor-roll": "电梯 楼层 滚数字 elevator floor",
  "traffic-signal-cycle": "信号灯 红绿灯 状态 traffic signal",
  "compass-rose-tilt": "罗盘 倾斜 3d compass rose",
  "magnet-paperclips-pull": "磁铁 吸附 物理 magnet pull",
  "domino-chain-fall": "多米诺 骨牌 连锁 domino chain",
  "abacus-bead-slide": "算盘 算珠 计数 abacus beads",
  "prism-beam-split": "棱镜 光谱 折射 prism beam",
  "paper-plane-launch": "纸飞机 发送 提交 paper plane send",
  "card-peek-fan": "卡组 扇形 预览 card peek fan",
  "drawer-sheet-detent": "抽屉 停靠 吸附 sheet detent",
  "sparkline-hover-dot": "折线 探点 迷你图 sparkline",
  "donut-segment-focus": "环形图 占比 饼图 donut chart",
  "heatmap-cell-wave": "热力图 涟漪 打卡 heatmap",
  "timeline-milestone-rail": "里程碑 时间轴 进度 timeline",
  "split-compare-bars": "对比 条形图 占比 split bar",
  "masonry-filter-reflow": "瀑布 筛选 重排 bento filter",
  "carousel-dot-morph": "轮播 指示点 胶囊 carousel dots",
  "tooltip-arrow-slide": "提示 气泡 滑移 tooltip slide",
  "copy-code-morph": "复制 徽章 变形 copy morph check",
  "like-heart-orbit": "点赞 红心 粒子 like heart",
  "pill-counter-badge": "角标 计数 通知 badge counter",
  "search-shortcut-bar": "搜索 快捷键 command k search",
  "avatar-presence-ring": "头像 叠加 在线 avatar stack",
  "file-upload-ring": "上传 进度 圆环 upload ring",
  "pricing-cycle-flip": "定价 月付 年付 pricing toggle",
  "theme-sun-moon-morph": "昼夜 主题 深浅 theme sun moon",
  "notification-bell-ring": "铃铛 提醒 通知 bell ring",
  "download-arrow-tray": "下载 托盘 完成 download tray",
  "toggle-rocker-switch": "跷板 开关 电源 rocker switch",
  "dip-switch-bank": "拨码 开关 dip switch binary",
  "detent-gear-wheel": "棘轮 齿轮 刻度 gear wheel",
  "push-button-latch": "自锁 按钮 按键 latch button",
  "analog-vu-needle": "电平表 表针 vu meter audio",
  "precision-jog-shuttle": "飞梭 旋钮 剪辑 jog shuttle",
  "micro-joystick-pad": "摇杆 方向 控杆 joystick",
  "piano-key-chord": "钢琴 琴键 和弦 piano chord",
  "thermostat-ring-dial": "温控 空调 旋钮 thermostat dial",
  "safety-cover-switch": "防误触 翻盖 开关 safety switch",
  "architect-blueprint-fold": "蓝图 折页 建筑 blueprint fold",
  "letterpress-block-press": "凹印 凸版 印刷 letterpress",
  "pantone-fan-spread": "色卡 潘通 扇形 pantone swatch",
  "drafting-compass-arc": "圆规 绘圆 圆弧 drafting compass",
  "paper-guillotine-trim": "裁纸 裁剪 出血 guillotine trim",
  "registration-mark-align": "套准 校准 十字 registration align",
  "book-spine-shelf": "书脊 书架 导航 book spine shelf",
  "louvre-blinds-tilt": "百叶窗 调光 隐私 blinds tilt",
  "drafting-scale-zoom": "比例尺 缩放 刻度 ruler zoom",
  "stamp-perforation-sheet": "邮票 齿孔 集章 stamp sheet",
  "dynamic-island-morph": "灵动岛 胶囊 变形 dynamic island morph",
  "radial-pie-menu": "环形 菜单 快捷 radial menu",
  "bento-tile-expand": "便当盒 展开 手风琴 bento expand",
  "floating-compass-toc": "目录 标尺 导航 toc ruler",
  "kanban-card-lift": "看板 流转 卡片 kanban card",
  "split-flap-board": "翻牌屏 车站 机场 split flap board",
  "hourglass-sand-timer": "沙漏 计时 翻转 hourglass timer",
  "battery-charge-liquid": "电池 电量 进度 battery charge",
  "weather-sky-window": "天气 拱窗 昼夜 weather sky",
  "checkout-bag-seal": "结算 装袋 封口 checkout bag",
  "credit-card-flip-3d": "银行卡 翻转 支付 credit card flip cvv",
  "otp-magnetic-slots": "验证码 otp slot 2fa",
  "range-price-histogram": "价格 区间 直方图 histogram range",
  "time-wheel-drum": "时间 滚轮 滚筒 time picker wheel",
  "color-wheel-loupe": "取色 色盘 颜色 color picker",
  "star-rating-burst": "评分 星级 打分 star rating",
  "emoji-reaction-dock": "回应 点赞 反应 reaction dock",
  "tag-composer-chips": "标签 折叠 chip tag overflow",
  "voice-memo-hold": "录音 声波 语音 voice memo",
  "signature-ink-pad": "签名 笔迹 手写 signature ink",
  "cassette-tape-deck": "磁带 录音机 播放 cassette tape",
  "mixer-fader-bank": "调音台 推子 音量 mixer fader",
  "synth-patch-cables": "合成器 跳线 连线 patch cable",
  "film-strip-advance": "胶片 过片 相机 film strip",
  "eq-curve-sculpt": "均衡器 曲线 EQ audio curve",
  "projector-slide-carousel": "幻灯机 投影 轮播 projector slide",
  "turntable-tonearm": "唱机 黑胶 唱臂 turntable tonearm",
  "dimmer-lamp-pull": "台灯 拉绳 关灯 色温 lamp pull theme",
  "loupe-rgb-subpixel": "放大镜 棱镜 色散 子像素 loupe rgb",
  "cinema-clapboard-snap": "场记板 打板 电影 clapboard take",
  "vernier-caliper-measure": "游标卡尺 测量 标尺 caliper measure",
  "metronome-pendulum": "节拍器 摆锤 节奏 metronome bpm",
  "combination-lock-dial": "密码锁 拨轮 解锁 combination lock dial",
  "camera-aperture-iris": "光圈 相机 叶片 aperture iris",
  "chronograph-stopwatch": "秒表 计时器 飞返 chronograph stopwatch",
  "spirit-level-bubble": "水平仪 气泡 校准 spirit level",
  "compass-needle-orient": "罗盘 指南针 磁针 compass",
  "spring-scale-weigh": "弹簧秤 砝码 重量 spring scale weight",
  "slide-rule-calc": "滑尺 计算尺 倍率 slide rule calculator",
  "barometer-needle-tap": "气压表 轻敲 校准 barometer",
  "spiral-notebook-flip": "笔记本 线圈 翻页 notebook spiral flip",
  "wax-seal-press": "火漆 印章 封缄 确认 wax seal stamp",
  "polaroid-develop": "拍立得 相片 显影 出片 polaroid instant photo",
  "sticky-note-curl": "便签 撕纸 折角 sticky note peel",
  "folder-tab-drawer": "档案 抽屉 文件夹 folder drawer",
  "clip-binder-clamp": "长尾夹 夹子 固定 binder clip clamp",
  "rubber-stamp-ink": "日期章 印章 滚轮 rubber stamp date",
  "origami-card-unfold": "折纸 展开 卡片 origami unfold",
  "paper-shredder-confirm": "碎纸机 删除 销毁 确认 shredder delete",
  "bookmark-ribbon-pull": "丝带 书签 收藏 ribbon bookmark",
  "tactile-select":
    "select dropdown combobox 选择器 下拉选择 下拉菜单 下拉框 表单 下拉选择框",
  "option-filter-box":
    "searchable-dropdown searchable-combobox autocomplete 可搜索选择框 搜索选择器",
  "floating-confirm": "dialog modal alert 弹窗 对话框 模态框 确认框 提示框",
  "side-rail-sheet": "drawer sheet 侧边栏 抽屉",
  "action-undo-banner": "toast snackbar 消息 提示框 通知",
  "tooltip-spring": "tooltip 提示框 悬浮提示",
  "underline-tab-glide": "tab tabs 标签页 选项卡",
  "spatial-pill-tabs": "tab tabs segmented pill 标签页 分段控制",
  "clear-field-sweep": "input textbox 输入框 清空 表单",
  "password-shutter": "input password 输入框 密码 表单",
  "skeleton-to-article": "skeleton loading 加载",
  "radio-detent": "radio 单选 表单",
  "checkbox-stroke": "checkbox 复选 表单",
  "rubber-toggle": "switch toggle 开关",
  "yearbook-calendar": "date picker datepicker 日历 日期 表单",
  "month-roller-sheet": "date picker calendar 日历 月份",
  "command-cursor-glide": "search input 搜索框 输入框",
  "canvas-tidy-sort": "drag 拖动 拖拽 整理",
  "sort-order-reorder": "drag reorder 列表 重排 排序 拖拽排序 拖动排序",
  "priority-filter-exit": "筛选列表 列表补位 补位 退出",
  "undo-list-glide": "撤销删除 列表补位 undo",
  "contact-fan-deck": "摄影 照片 相册",
  "curtain-compare": "对比 摄影",
  "book-cover-open": "翻页 书本",
  "asset-drop-landing": "drop 拖拽 上传 上传图片",
  "split-pane-drag": "拖拽 拖动 分栏",
  "page-turn-nav": "pagination 分页",
  "code-snippet-fold": "markdown md 代码块 代码折叠",
  "footnote-jump-return": "markdown md 脚注 锚点",
  "reference-copy-chip": "markdown md 引用",
  "margin-link-beam": "markdown 批注",
  "faq-plus-morph": "accordion 折叠",
  "loop-lightbox": "carousel 轮播",
};
const norm = (s: string) => s.toLowerCase().normalize("NFKC").trim();
const index = new Map(
  entries.map((e) => {
    const c = e.motion;
    const exact = [
      c.slug,
      c.slug.replaceAll("-", " "),
      ...Object.values(c.title),
      ...(terms[c.slug] || "").split(" "),
      keywords(c.slug),
      e.legacy,
    ]
      .filter(Boolean)
      .map(norm);
    const text = norm(
      [
        ...exact,
        ...Object.values(c.summary),
        ...Object.values(c.homeTriggerHint),
        ...Object.values(categories[c.category]),
        ...c.scenes.flatMap((s) => Object.values(s.label)),
      ].join(" "),
    );
    return [c.slug, { id: e.id, exact, text, code: norm(c.id) }];
  }),
);
export function rank<T>(
  items: T[],
  query: string,
  resolve: (item: T) => MotionCase,
) {
  const q = norm(query);
  if (!q) return items;
  const tokens = q.split(/\s+/);
  return items
    .map((item) => {
      const m = index.get(resolve(item).slug)!;
      const no = q.match(/^#?(?:f|craft-)?(\d{1,3})$/)?.[1];
      const score = no
        ? Number(m.id) === Number(no)
          ? 100
          : 0
        : resolve(item).slug === "tactile-select" &&
            ["dropdown", "combobox", "select", "下拉", "下拉框"].includes(q)
          ? 95
          : m.exact.includes(q) || m.code === q
            ? 90
            : m.exact.some((t) => t.startsWith(q))
              ? 60
              : m.exact.some((t) => t.includes(q))
                ? 40
                : tokens.every((t) => m.text.includes(t))
                  ? 10
                  : 0;
      return { item, score };
    })
    .filter((x) => x.score)
    .sort(
      (a, b) =>
        b.score - a.score ||
        index
          .get(resolve(a.item).slug)!
          .id.localeCompare(index.get(resolve(b.item).slug)!.id),
    )
    .map((x) => x.item);
}
