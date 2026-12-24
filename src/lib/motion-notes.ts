// [What to watch, English, property, initial, final, transform origin]
const notes: Record<string, string[]> = {
  "simple-select": [
    "看高亮与勾选。方向键只移动高亮，回车才改值。展开先让出空间，选项逐行跟上。",
    "Arrows move the highlight. Enter commits the checkmark. The trigger makes room before the options settle.",
    "transform",
    "translateY(-.4em) scaleY(.96)",
    "none",
    "top",
  ],
  "confirm-dialog": [
    "弹窗从下方轻抬。取消时焦点回到原按钮，确认后等遮罩淡出，归档状态再补上。",
    "The backdrop softens first. The dialog rises and exits faster, returning focus to its trigger.",
    "transform",
    "translateY(12px) scale(.965)",
    "none",
    "50% 65%",
  ],
  "side-drawer": [
    "面板先沿右侧进入，章节依次出现。关闭时整列一起退回。",
    "The panel arrives from the right before the rows. The list exits as one.",
    "transform",
    "translateX(100%)",
    "none",
  ],
  "faq-panel": [
    "观察下一行的位置。内容撑开空间时，加号同时收成减号。",
    "The next row moves down as the plus becomes a minus.",
    "grid-template-rows",
    "0fr",
    "1fr",
  ],
  "accordion-rise": [
    "高度和正文分开过渡，快速换项时留意相邻行如何让位。",
    "Height and text move separately. Watch adjacent rows make room.",
    "grid-template-rows",
    "0fr",
    "1fr",
  ],
  "binary-switch": [
    "拇指稍微越过终点再停下，预览从一侧依次展开。反向切换时观察展开顺序。",
    "A slight overshoot marks the end. The preview wave reverses on toggle.",
    "transform",
    "translateX(0)",
    "translateX(112.5%)",
  ],
  "radio-group": [
    "实心标记先缩回，下一项从中心弹出。焦点和选择一起移动。",
    "The dot retracts and grows at the next center while focus follows.",
    "transform",
    "scale(0)",
    "scale(1)",
  ],
  "check-group": [
    "沿着勾的笔画方向观察选中反馈。取消时笔画反向收回。",
    "Watch the check draw along the path, then retract.",
    "stroke-dashoffset",
    "1",
    "0",
  ],
  "standard-tabs": [
    "指示条沿原轨道移动，标题从切换方向进入。快速来回点，观察指示条转向。",
    "Watch the indicator reverse from its visible position while labels enter directionally.",
    "transform",
    "translateX(0)",
    "translateX(100%)",
  ],
  breadcrumb: [
    "返回上一级时标题从左进入，深入目录时方向反过来。",
    "Titles enter from the left on return and the right on descent.",
    "transform",
    "translateX(1em)",
    "none",
  ],
  "page-nav": [
    "页码进入的方向跟着前进或后退改变，数字与分页栏同时更新。",
    "Number motion follows the direction of travel.",
    "transform",
    "translateX(1em)",
    "none",
  ],
  "help-tip": [
    "提示从触发器上方靠近，缩放原点落在下边缘。",
    "The tip grows from its bottom edge, close to the trigger.",
    "transform",
    "translateY(.4em) scale(.95)",
    "none",
    "bottom",
  ],
  "undo-toast": [
    "先看归档状态，再看下方出现的撤销入口。键盘焦点会随操作转移。",
    "The status changes first. The undo action rises into reach.",
    "transform",
    "translateY(1.2em) scale(.97)",
    "none",
  ],
  "undo-stack": [
    "删除中间一项，跟着最后一行看。撤销时它沿原路退回，给旧项让位。",
    "Remove the middle print and follow the last one. Undo restores the gap.",
    "grid-template-rows",
    "0fr",
    "1fr",
  ],
  "priority-exit": [
    "保存成功后才收起行。撤销紧急标记时，留意下方条目如何补位。",
    "The row collapses only after a successful save, letting the next row fill the gap.",
    "grid-template-rows",
    "0fr",
    "1fr",
  ],
  "vinyl-sleeve": [
    "悬停时只露出一截。点击后唱片与封套向两侧分开，重心留在舞台中央。",
    "Hover gives a short preview. Opposing motion keeps the sleeve and record centered.",
    "transform",
    "translateX(0)",
    "translateX(40%) rotate(42deg)",
  ],
  "photo-fan": [
    "选中的照片回正并抬起，两侧照片向外退让，始终保留相邻照片的位置线索。",
    "The chosen print straightens as its neighbors move aside.",
    "transform",
    "rotate(-12deg)",
    "translateY(-4%) rotate(0) scale(1.13)",
  ],
  "swiss-red-rail": [
    "留意每条曲线的连续性。切换预设时追踪同一条线。",
    "Follow one line across presets to see the continuity of the shapes.",
    "transform",
    "rotate(0)",
    "rotate(36deg)",
  ],
  "photo-curtain": [
    "拖动时两层照片始终对齐，只有裁切边缘变化。",
    "Both layers stay aligned. Only the clipping edge moves.",
    "clip-path",
    "inset(0 100% 0 0)",
    "inset(0)",
  ],
  "yearbook-calendar": [
    "注意两个动作的重量差：切年是整本年册滑出换入，切月才是单页纸绕装订环翻过。",
    "Notice the weight contrast: years swap entire volumes while months flip single ring-bound sheets.",
    "transform",
    "rotateX(0deg)",
    "rotateX(-168deg)",
    "50% 0%",
  ],
  "ticket-tear": [
    "未过阈值松手会弹性弹回；过阈值后副联飞离，主联同时压下验票章。",
    "Release before the threshold to snap back. Past it, the stub detaches and the ticket is stamped.",
    "transform",
    "translateX(0) rotate(0deg)",
    "translateX(26%) rotate(19deg)",
    "0% 0%",
  ],
  "index-cards": [
    "先悬停后排标签看轻探反馈，再点击感受前卡拉近与后卡逐层退缩的景深。",
    "Hover rear tabs to peek, then pull a card forward as neighbors recede in depth.",
    "transform",
    "translateY(-6%) scale(0.958)",
    "none",
    "50% 100%",
  ],
  "focus-ring": [
    "拖动底部滚花环时前景与远景虚化相反变化，合焦瞬间中央准星锁红。",
    "Drag the knurled ring to rack blur between planes; the reticle locks crimson on sharp focus.",
    "filter",
    "blur(7px)",
    "blur(0px)",
  ],
  "dog-ear-bookmark": [
    "悬停右上角轻掀预览，拖动过 42% 锁定折角，松手未满自动抚平。",
    "Hover to peek, drag past 42% to lock the dog-ear fold, or release early to smooth flat.",
    "clip-path",
    "polygon(0 0, 100% 0, 100% 0, 100% 100%, 0 100%)",
    "polygon(0 0, 65% 0, 100% 25%, 100% 100%, 0 100%)",
  ],
  "hold-to-seal": [
    "长按期间填充条与圆环同步推进，提前松手阻尼回退，满格触发扩散光环。",
    "Fill and ring advance together; early release unwinds smoothly while completion bursts a halo.",
    "transform",
    "scaleX(0)",
    "scaleX(1)",
    "0% 50%",
  ],
  "magnetic-dock": [
    "光标划过工具坞时周围图标按高斯钟形曲线同步放大抬升，移开柔和归位。",
    "Icons swell smoothly along a Gaussian curve around the cursor and settle softly on exit.",
    "transform",
    "translateY(0) scale(1)",
    "translateY(-3.8cqw) scale(1.46)",
    "50% 100%",
  ],
  "prism-dimmer": [
    "拖动超过 0% 或 100% 时整根调光柱产生橡皮筋拉伸形变，松手弹性归位。",
    "Pull past 0% or 100% to feel rubber-band stretch anchored to the opposite end.",
    "transform",
    "scale(1, 1)",
    "scale(0.96, 1.1)",
    "50% 100%",
  ],
  "flip-clock-tile": [
    "留意十位与个位之间的微错峰，旧上半瓣下落压暗后下半瓣才弹性扣合。",
    "Watch the slight column stagger as top drops and bottom snaps flat.",
    "transform",
    "rotateX(0deg)",
    "rotateX(-90deg)",
    "50% 100%",
  ],
  "pull-to-refresh": [
    "下拉距离越大阻尼越重，12 根棘轮刻度依次点亮直到触发刷新。",
    "Resistance builds toward the threshold while 12 spokes light up sequentially.",
    "transform",
    "translateY(0)",
    "translateY(10.5cqw)",
  ],
  "spatial-pill-tabs": [
    "胶囊滑行途中短暂横向拉长，落位瞬间回弹收敛。",
    "The floating pill elongates briefly mid-flight before settling with a spring.",
    "transform",
    "translateX(0) scale(1)",
    "translateX(100%) scale(1.14, 0.95)",
  ],
  "card-deck-swipe": [
    "拖拽顶层画片时留意底层卡片同步上浮放大，松手未过阈值会弹回。",
    "Watch the rear card rise synchronously as the top print pulls away.",
    "transform",
    "translate(0, 2.8cqw) scale(0.945)",
    "none",
  ],
  "rotary-knob": [
    "旋钮底座受光高光保持固定，仅盖帽红标旋转并逐格点亮外圈刻度。",
    "Overhead shading stays fixed while only the cap rotates and lights ticks.",
    "transform",
    "rotate(-135deg)",
    "rotate(135deg)",
  ],
  "peel-sticker": [
    "悬停扫光轻掀，向上拖拽实时揭开圆标露出隐藏印记。",
    "Hover to glint and lift; drag upward to peel back and reveal the mark underneath.",
    "clip-path",
    "inset(0 0 0% 0 round 50%)",
    "inset(0 0 100% 0 round 50%)",
  ],
  "rubber-toggle": [
    "按住滑块时注意横向蓄力拉伸，松手瞬间带阻尼过冲落定。",
    "Watch the knob widen on press and settle across with damped spring overshoot.",
    "transform",
    "translateX(2.6cqw)",
    "translateX(19.4cqw)",
  ],
  "morph-fab": [
    "圆形按钮原地横向展开成胶囊，内部加号旋转退场。",
    "The circle morphs horizontally into a pill while the plus icon rotates away.",
    "width",
    "14cqw",
    "66cqw",
  ],
  "scrubber-bar": [
    "拖动期间向下偏离轨道，观察顶部标签切换为 0.25× 精密微调。",
    "Pull vertically while scrubbing to shift into 0.25x fine control.",
    "width",
    "38%",
    "72%",
  ],
  "pin-pad": [
    "输入 2026 解锁；故意输错一位感受圆点横向阻尼摇晃。",
    "Enter 2026 to unlock, or enter a mismatch to trigger damped horizontal shake.",
    "transform",
    "translateX(-10px)",
    "translateX(10px)",
  ],
  "color-swatch-fan": [
    "所有色片绕底部铆钉对称展开，点击任一色片轻抬置顶。",
    "Blades pivot from the bottom pin and lift cleanly when selected.",
    "transform",
    "rotate(0deg)",
    "rotate(28deg)",
    "50% 92%",
  ],
  "magnetic-button": [
    "光标靠近时按钮与文字按不同倍率跟随吸附，离开后弹性归位。",
    "Button and label follow the cursor at distinct weights and rebound on exit.",
    "transform",
    "translate(0, 0)",
    "translate(14px, 8px)",
  ],
  "toast-stack": [
    "悬停或点击叠层，观察通知卡片从景深堆叠平滑摊开。",
    "Hover or tap the stack to fan depth-layered notices cleanly apart.",
    "transform",
    "translateY(-6.2cqw) scale(0.89)",
    "translateY(-29.8cqw) scale(1)",
  ],
  "stepper-roller": [
    "数字在裁剪窗内纵向滚动，到 0 或 9 边界时轻撞回弹。",
    "Digits scroll vertically inside the clipped window and bump at both bounds.",
    "transform",
    "translateY(-36cqw)",
    "translateY(-48cqw)",
  ],
  "accordion-sheets": [
    "展开项微抬浮起并加深投影，相邻条目顺畅让出空间。",
    "The active sheet lifts gently as neighbors glide smoothly aside.",
    "grid-template-rows",
    "0fr",
    "1fr",
  ],
  "spotlight-card": [
    "指针移动时径向柔光与小角度 3D 微倾同步跟随。",
    "Radial highlight and subtle 3D tilt track the cursor smoothly across the plane.",
    "transform",
    "rotateX(0deg) rotateY(0deg)",
    "rotateX(5deg) rotateY(6deg)",
  ],
  "slide-to-unlock": [
    "向右拖动圆钮逐步淡出提示文案，未过阈值松手会弹回。",
    "Drag across to fade the prompt; releasing early snaps elastically back.",
    "transform",
    "translateX(0cqw)",
    "translateX(50cqw)",
  ],
  "elastic-drawer": [
    "抽屉升起时底层视图同步缩退、圆角化并压暗。",
    "The backdrop scales down, rounds, and dims in sync with the rising sheet.",
    "transform",
    "translateY(104%)",
    "translateY(0)",
  ],
  "gauge-meter": [
    "指针与圆弧共用同一条弹簧曲线，切换档位观察过冲收敛。",
    "Needle and arc share one spring curve for unified physical overshoot.",
    "transform",
    "rotate(-54deg)",
    "rotate(75deg)",
    "100px 104px",
  ],
  "envelope-seal": [
    "先翻折三角盖板并淡出蜡封，随后内部信笺略延迟向上抽出。",
    "The flap rotates open first, then the invitation lifts out after a brief beat.",
    "transform",
    "rotateX(0deg)",
    "rotateX(176deg)",
    "50% 0%",
  ],
  "keycap-press": [
    "按下时键帽下沉与底部阴影压缩严格同步，还原机械手感。",
    "Key travel and bottom shadow compression move together for crisp tactility.",
    "transform",
    "translateY(0)",
    "translateY(1.23cqw)",
  ],
  "orbit-loader": [
    "点击核心或标签切换状态，完成时卫星缩隐并变为红底勾选。",
    "Toggle states to watch the satellite tuck in as the core locks to a check.",
    "transform",
    "rotate(0deg)",
    "rotate(360deg)",
  ],
  "tactile-select": [
    "留意共享高亮胶囊如何在选项之间连续追踪，展开时逐项错峰落位。",
    "Watch one shared highlight pill glide continuously across options as they stagger in.",
    "transform",
    "translateY(-1.8cqw) scale(.96)",
    "none",
    "50% 0%",
  ],
  "curtain-compare": [
    "左右拖动中线圆钮，两层图形严格对齐，仅裁切边缘实时移动。",
    "Both layers remain locked in alignment while only the clip edge moves.",
    "clip-path",
    "inset(0 80% 0 0)",
    "inset(0 20% 0 0)",
  ],
  "waveform-scrub": [
    "光标划过波形时周围音柱按高斯曲线柔和抬高，点击播放可连续推进。",
    "Bars swell along a Gaussian curve around the cursor while playback advances smoothly.",
    "transform",
    "scaleY(1)",
    "scaleY(1.26)",
  ],
  "avatar-fan": [
    "悬停任一白边头像，邻片自动向两侧让位并浮现当前成员名片。",
    "Hover any disc to part neighboring avatars smoothly and show the active member.",
    "transform",
    "translateX(0) scale(0.96)",
    "translateY(-2.4cqw) scale(1.12)",
  ],
  "book-cover-open": [
    "悬停轻掀预热，点击翻开书封时整本书向右微移保持跨页居中。",
    "Hover to peek; click to swing the cover open while shifting the spread to center.",
    "transform",
    "rotateY(0deg)",
    "rotateY(-156deg)",
    "0% 50%",
  ],
  "tag-overflow": [
    "点击红色 +4 徽章，容器高度顺滑撑开并错峰浮现剩余标签。",
    "Tap +4 to grow the container seamlessly and stagger in the folded tags.",
    "grid-template-rows",
    "0fr",
    "1fr",
  ],
  "password-shutter": [
    "切换显隐时 12 位分段字符逐位波浪切换，眼睛斜线同步收合。",
    "Visibility sweeps per character slot while the eyelid slash animates shut.",
    "transform",
    "translateY(.9cqw) scale(.7)",
    "none",
  ],
  "floating-confirm": [
    "打开弹窗时底层卡片微缩虚化，确认后状态更新并保留行内撤销。",
    "The base card recedes and blurs behind the dialog; confirming offers inline undo.",
    "transform",
    "translateY(2.8cqw) scale(.94)",
    "none",
  ],
  "metric-bars": [
    "切换本周/上周感受七根胶囊柱的错峰变形，划过单柱亮红同步读数。",
    "Switch weeks for staggered morphing and hover bars to highlight values.",
    "height",
    "42%",
    "92%",
  ],
  "split-pane-drag": [
    "拖动中缝在收起、28% 与预设档位附近感受柔和磁吸落定。",
    "Drag the divider to feel gentle magnetic detents near collapsed, 28%, and target width.",
    "width",
    "32%",
    "50%",
  ],
  "undo-list-glide": ["删除行平滑收拢高度，底部浮出撤销胶囊可原位恢复。", "Rows collapse smoothly while a floating undo pill restores them.", "grid-template-rows", "1fr", "0fr"],
  "breadcrumb-trail": ["深入或返回层级时留意标题的左右进入方向。", "Titles enter from the direction of travel across levels.", "transform", "translateX(16px)", "none"],
  "radio-detent": ["高亮底块连续追踪，选中红点带过冲弹性弹出。", "Shared pill tracks selection as the red dot pops.", "transform", "scale(0)", "scale(1)"],
  "checkbox-stroke": ["勾画沿 SVG 路径顺滑描出，顶部细线同步推进。", "Checkmarks draw along SVG stroke paths.", "stroke-dashoffset", "1", "0"],
  "page-turn-nav": ["红色指示环水平滑行，上方数字按翻页方向切换。", "The vermilion ring glides as numerals slide directionally.", "transform", "translateX(0)", "translateX(13.6cqw)"],
  "option-filter-box": ["切换分类时非匹配行轻错峰收拢，无生硬跳动。", "Non-matching rows collapse smoothly with gentle stagger.", "grid-template-rows", "1fr", "0fr"],
  "tooltip-spring": ["单枚提示气泡在图标间平滑移动并轻弹出现。", "One tooltip glides between dock icons with spring pop.", "transform", "translateY(8px) scale(.9)", "none"],
  "connection-pill": ["观察同心脉冲环如何随连接状态平和变化。", "Concentric pulse rings communicate live state calmly.", "transform", "scale(.6)", "scale(1.65)"],
  "tool-palette": ["切换工具时高亮方框带短暂横向拉伸滑行。", "Active highlight glides with subtle horizontal stretch.", "transform", "translateX(0)", "translateX(11.6cqw)"],
  "side-rail-sheet": ["右侧瓷白抽屉滑入，章节条目错峰呈现。", "Right drawer slides in with staggered chapters.", "transform", "translateX(104%)", "none"],
  "trend-sparkline": ["光标划过曲线时红点平滑吸附最近数据节点。", "Red dot and hairline guide snap smoothly to points.", "transform", "translateX(0)", "translateX(20px)"],
  "daily-ring-arc": ["弧线平滑蓄力推进，达成 100% 时转为信号红。", "Arc sweeps smoothly and turns vermilion at 100%.", "stroke-dasharray", "30 100", "100 100"],
  "loupe-magnifier": ["移动光标用圆形镜片实时放大检视海报细节。", "Circular lens follows pointer and magnifies the poster.", "transform", "scale(1)", "scale(1.8)"],
  "frame-stepper": ["六格胶片带在固定红框准星下顺滑滑动居中。", "Filmstrip slides smoothly beneath the red reticle.", "transform", "translateX(0)", "translateX(-16cqw)"],
  "loop-lightbox": ["前后循环切换时底部胶囊指示点同步拉伸形变。", "Pagination pips stretch smoothly on wrap-around loop.", "width", "1.2cqw", "4.6cqw"],
  "poster-reel-strip": ["两侧画册微微倾斜退让，选中页居中抬起放大。", "Side spreads tilt back as the chosen page elevates.", "transform", "scale(.9) rotateY(12deg)", "scale(1.14) rotateY(0deg)"],
  "region-focus-zoom": ["在总览与局部焦点间平滑推拉缩放视图。", "Zoom and pan cleanly between overview and focal zones.", "transform", "scale(1)", "scale(1.9)"],
  "print-grid-select": ["点选画片轻微内缩并弹出红勾角标与计数。", "Tiles depress slightly with popping vermilion checks.", "transform", "scale(1)", "scale(.94)"],
  "canvas-tidy-sort": ["散落卡片一键错峰归位为严谨的 2×2 网格。", "Scattered cards snap cleanly into a 2x2 Swiss grid.", "transform", "rotate(-11deg)", "rotate(0deg)"],
  "mini-player-morph": ["紧凑胶囊原地展开为完整的播放控制卡片。", "Compact pill morphs into an expanded playback card.", "width", "40cqw", "66cqw"],
  "inline-expand-card": ["卡片原地微抬并展开对齐的键值规格参数。", "Row lifts gently and unfolds aligned specs in place.", "grid-template-rows", "0fr", "1fr"],
  "list-detail-morph": ["列表与详情双面板反向滑移完成流畅切换。", "Master and detail panes slide along opposite paths.", "transform", "translateX(22px)", "none"],
  "code-snippet-fold": ["中间代码平滑收拢或逐行错峰展开。", "Hidden code lines fold smoothly with zero jump.", "grid-template-rows", "0fr", "1fr"],
  "line-width-measure": ["阅读栏宽呼吸切换，高亮锚点句始终清晰。", "Column width transitions smoothly around the anchor line.", "width", "40cqw", "74cqw"],
  "skeleton-to-article": ["占位骨架与真实正文共享尺寸，切换零抖动。", "Skeleton and text share exact layout for zero shift.", "opacity", "0", "1"],
  "cover-blur-reveal": ["封面由模糊放大态稳步聚焦至清晰锐利。", "Cover settles gently from soft blur to sharp focus.", "filter", "blur(14px)", "blur(0px)"],
  "bookmark-fly-in": ["收藏时朱红丝带从顶边弹性垂落并联动计数。", "Vermilion ribbon drops elastically from the top edge.", "transform", "translateY(-102%)", "translateY(0)"],
  "upload-cloud-seal": ["单枚胶囊串联待机、圆环进度与完成锁定态。", "Pill sweeps from idle through ring progress to synced.", "stroke-dasharray", "0 100", "100 100"],
  "retry-progress-bar": ["中断传输从当前断点平滑续传至 100%。", "Paused transfer resumes directly to 100%.", "width", "64%", "100%"],
  "ink-highlight-note": ["点击短语扫过透明红墨，随后批注平滑浮现。", "Ink highlight sweeps across the text as the note unfolds.", "background-size", "0% 100%", "100% 100%"],
};
export function motionNote(slug: string, lang: string, duration: number) {
  const row = notes[slug];
  if (!row) return;
  const [zh, en, prop, from, to, origin] = row;
  const grid = prop === "grid-template-rows";
  const hint =
    lang === "zh"
      ? "将 data-active 加在运动元素上，切换 true / false"
      : "Toggle data-active on the moving element";
  const ease =
    slug === "binary-switch"
      ? "cubic-bezier(.2,.85,.32,1.12)"
      : slug === "simple-select"
        ? "cubic-bezier(.18,.75,.2,1)"
        : "cubic-bezier(.26,.08,.18,1)";
  if (slug === "vinyl-sleeve") {
    const css = `/* ${hint} */
.sleeve, .disc {
  transition: transform ${duration}ms cubic-bezier(.22, .75, .25, 1);
}
/* Hover preview: disc peeks out right */
.turntable[data-hover="true"] .disc { transform: translateX(18%) rotate(14deg); }
/* Open state: opposing motion keeps visual center balanced */
.turntable[data-active="true"] .sleeve { transform: translateX(-22%); }
.turntable[data-active="true"] .disc   { transform: translateX(40%) rotate(42deg); }
@media (prefers-reduced-motion: reduce) {
  .sleeve, .disc { transition: none; }
}`;
    return { why: lang === "zh" ? zh : en, css };
  }
  const css = `/* ${hint}${prop === "stroke-dashoffset" ? " · SVG pathLength=1" : ""} */
.motion {
  ${grid ? "display: grid;\n  " : prop === "stroke-dashoffset" ? "stroke-dasharray: 1;\n  " : ""}${origin ? "transform-origin: " + origin + ";\n  " : ""}${prop}: ${from};
  transition: ${prop} ${duration}ms ${ease};
}
.motion[data-active="true"] { ${prop}: ${to}; }
${grid ? ".motion > * { overflow: hidden; min-height: 0; }\n" : ""}@media (prefers-reduced-motion: reduce) {
  .motion { transition: none; }
}`;
  return { why: lang === "zh" ? zh : en, css };
}
