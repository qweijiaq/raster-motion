const notes: Record<string, [string, string]> = {
  "loop-gallery": [
    "单独记住打开灯箱的缩略图。循环索引用正模计算，单图隐藏前后键，Esc 只关闭当前层并恢复原焦点。",
    "Retain the opening thumbnail independently of the current index. Wrap in either direction, hide controls for a single photo and restore focus on Escape.",
  ],
  "port-match": [
    "按左右声道匹配目标插口。拖动只预览，释放后同时提交两条连线，缺少任一插口则保留原连接。",
    "Map both channels to compatible ports. Preview during drag and commit only when all ports match.",
  ],
  "path-history": [
    "将控制点临时坐标与已提交记录分开。松开时只写一条，方向键连按合并。撤销后提交新位置应删除后续重做记录。",
    "Keep drafts outside history. Commit once on release, group arrow nudges and discard redo after a divergent edit.",
  ],
  "asset-landing": [
    "拖入时按文件数量预排，落下并解码后按比例排列。仅在本地处理，替换与卸载时释放临时图片地址。",
    "Preview by count before drop. Decode locally to obtain aspect ratios. Revoke object URLs on replacement and unmount.",
  ],
  "clone-graph": [
    "只克隆两个端点均在选区中的边。副本和原组使用独立坐标，取消框选时清除临时区域。",
    "Clone only edges with both endpoints selected. Use independent coordinates for copies and discard transient geometry on cancel.",
  ],
  "priority-exit": [
    "模拟保存时暂时阻止重复操作。成功后只在焦点仍留在移出项时归位。失败不改变优先级，保留重试按钮。",
    "Prevent concurrent saves. Restore focus only if it is still inside the departing row. Preserve priority on failure and offer retry.",
  ],
  "canvas-sort": [
    "用稳定的作品编号绑定节点。未选项占据的位置要保留，整理后仍能取消选择。快速切换时从当前变换继续。",
    "Key prints by ID. Reserve occupied slots for unselected items. Continue from the visible transform on rapid changes.",
  ],
  "photo-lens": [
    "根据原图的裁切方式复制同一像素区域，放大三倍。横向设置两个换侧阈值，避免中心抖动。",
    "Match the source crop at 3×. Use two horizontal thresholds so the loupe does not flicker around the midpoint.",
  ],
  "pair-glyph": [
    "题号、当前尝试和首次答对数分开记录。错答不自动翻题，重试成功也不增加首答分。",
    "Separate prompt index, attempt and first-try score. Stay on a miss and do not count corrections as first attempts.",
  ],
  "mini-listen": [
    "收放时保留同一个音频节点，通过播放时间选择句子。隐藏页面或离开可见范围时暂停，演示静音。",
    "Use one audio node. Derive the current line from media time. Pause offscreen or on page hide, and mute scripted playback.",
  ],
  "region-zoom": [
    "用两端的最小坐标定位选区，用绝对差计算宽高。以选区中心取景并保持比例，取消指针时恢复前一选区。",
    "Normalize opposite corners with minima and absolute deltas. Fit around the center without distortion and restore on pointer cancellation.",
  ],
  "shelf-year": [
    "保持每个书目节点，柱段改变位置与高度变成书脊。收回时反序错开，焦点停在该年份。",
    "Reuse book nodes. Move and stretch segments into spines. Reverse staggering on close and keep focus on the year.",
  ],
  "wrap-word": [
    "在所选词两端同时插入标记，保留原词节点。用标记的实际字符数分配宽度，重复点击撤销。",
    "Reveal both delimiters around a stable word. Size them by character count and toggle again to unwrap.",
  ],
  "topic-shift": [
    "整节共用一个位移容器，子项随父标题移动。更新顺序时使用章节 ID 维持焦点，阻止越界。",
    "Move each section as a unit. Keep focus keyed by section ID and prevent out-of-range moves.",
  ],
  "brief-sort": [
    "选择方向后再让队首页离场。根据操作记录计算各组数量，撤销时从原方向返回。",
    "Exit toward the chosen lane. Derive counts from decision history and undo from that same direction.",
  ],
  "recall-gaps": [
    "原句纠错与缺失句补充采用独立状态。只给核对结果做顺序反馈，保留原句的位置。",
    "Separate correction and insertion state. Stagger feedback only and preserve sentence positions.",
  ],
  "review-return": [
    "先到原文展示拟采用的图注，确认后复检。出口只取决于阻断项，普通建议不能禁用出口。",
    "Inspect a proposed caption in context and recheck on acceptance. Gate export on blockers only.",
  ],
  "suggest-join": [
    "草稿与建议交换主次时保留两者。票数按基础票数与本人是否已投计算，重复操作不得累计。",
    "Keep the draft and match mounted. Derive the count from base votes and one reversible local vote.",
  ],
  "photo-curtain": [
    "双图共享 object-fit 和尺寸，使用 inset 裁切上层。指针捕获期间禁用过渡，双击才缓动居中，支持 Home、End。",
    "Match object-fit and dimensions. Clip the top layer with inset. Track captured pointers directly, ease only on double-click reset, support Home and End.",
  ],
  "margin-flow": [
    "用 ResizeObserver 测量正文和批注。第二条批注取原段顶部和上一条底部加间隔中的较大值，位移不参与正文布局。",
    "Use ResizeObserver. Place note two at the greater of its paragraph top and the previous note bottom plus gap. Keep notes out of text flow.",
  ],
  "path-reverse": [
    "沿同一 SVG 折线路径往返，方向箭头按行进顺序转动。中途反向时从当前路径进度继续。",
    "Animate distance along one SVG polyline. Stagger arrow rotation in travel order and reverse from current progress.",
  ],
  "bridge-line": [
    "用 0fr 到 1fr 展开真实行高，确认时保持高度，只切换文字色。取消恢复触发键焦点。",
    "Expand from 0fr to 1fr. Accept by changing color only. Return focus on cancel.",
  ],
  "frame-step": [
    "按 0 到 47 编号，跳到每帧的时间中点。等待 seeked 才启用截帧，返回后比对画面像素。",
    "Index frames 0–47. Seek to frame midpoints. Enable capture after seeked and compare pixels on return.",
  ],
  "evidence-sides": [
    "每条论据保留唯一节点，按当前分组和组内顺序更新二维位移。切换时保持焦点，快速反选不复制元素。",
    "Keep one DOM node per argument. Derive translation from group and rank, retaining focus on rapid reversals.",
  ],
  "chapter-days": [
    "每章十分钟，通过每日分钟数计算列数，按章节 ID 复用节点。切换后检查完成状态与顺序。",
    "Assume ten minutes per chapter. Derive slots from daily minutes, reuse chapter IDs and verify order and completion.",
  ],
  "ink-sample": [
    "图片只在本机解码。取点击处 48 × 48 像素统计色值，字色与底色对比度至少 4.5 比 1，采样失败不覆盖原样。",
    "Decode locally. Inspect a 48 × 48 pixel neighborhood and require at least 4.5 to 1 contrast. Preserve the previous pair on failure.",
  ],
  "inline-inspector": [
    "主过渡采用 cubic-bezier(.36,.04,.16,1)。以左侧中心为轴，将选中的海报移至第一列并放大至 1.42 倍。相邻海报用一半时长淡出，收起后焦点回到原海报。",
    "Use cubic-bezier(.36,.04,.16,1) for the main transition. Anchor at center left. Move the chosen poster to column one at 1.42×. Fade neighbors in half the duration and restore focus on close.",
  ],
  "book-hinge": [
    "主过渡采用 cubic-bezier(.36,.04,.16,1)。透视距离为容器宽度的 1.5 倍。封面绕左侧书脊从 0° 翻至 −168°，书身同时右移自身宽度的 44%。中途合上时书脊保持相连。",
    "Use cubic-bezier(.36,.04,.16,1) for the main transition. Use perspective of 1.5 container widths. Rotate the cover around the left spine to −168° while moving the book 44% right. Keep the hinge attached during reversal.",
  ],
  "wave-scrub": [
    "主过渡采用 cubic-bezier(.2,.65,.24,1)。拖动只改变试听位置，松开才提交。取消拖动后回到上次提交的时间。",
    "Use cubic-bezier(.2,.65,.24,1) for the main transition. Preview while dragging. Commit on release and restore the last committed time on cancellation.",
  ],
  "calendar-shift": [
    "月份按方向从左右偏移容器宽度的 6% 处淡入。跨年往返时检查月名、星期和日期是否对应。",
    "Fade the month in from a directional 6% horizontal offset. Check weekdays and month labels across New Year in both directions.",
  ],
  "trend-lens": [
    "主过渡采用 cubic-bezier(.28,.08,.16,1)。读数和标记使用同一天的数据。移出后恢复锁定日，曲线保持静止。",
    "Use cubic-bezier(.28,.08,.16,1) for the main transition. Bind marker and readout to one day. Restore the pinned day on leave without moving the curve.",
  ],
  "precision-dial": [
    "范围 12–48 pt。按下时捕获指针并取消指示线的过渡，方向键每次调整一格，指示线用四分之一时长归位。",
    "Clamp to 12–48 pt. Capture pointers and skip easing during drag. Arrow keys step once with a quarter-duration indicator transition.",
  ],
  "resizable-rail": [
    "分栏宽度限制在 21%–48%。拖动无延迟，收起用一半时长，展开恢复上次宽度。",
    "Clamp to 21–48%. Drag without lag. Collapse in half the duration and restore the saved width.",
  ],
  "poster-reel": [
    "主过渡采用 cubic-bezier(.28,.08,.16,1)。侧边海报旋转 22°，缩至 81%，不透明度降至 62%。连续切换时沿用同一张海报节点。",
    "Use cubic-bezier(.28,.08,.16,1) for the main transition. Turn neighbors by 22°, scale to 81% and fade to 62% opacity. Preserve poster identity through rapid changes.",
  ],
  "daily-arc": [
    "主过渡采用 cubic-bezier(.26,.08,.18,1)。保持已读分钟数不变，用新目标重算弧长。检查目标低于已读时的显示。",
    "Use cubic-bezier(.26,.08,.18,1) for the main transition. Keep minutes read constant, recompute arc length and test goals below elapsed time.",
  ],
  "week-bars": [
    "主过渡采用 cubic-bezier(.35,.04,.18,1)。七根柱共用底线与量尺，跨周只更新对应日期的高度与读数。",
    "Use cubic-bezier(.35,.04,.18,1) for the main transition. Keep all seven bars on a common baseline and scale. Update heights and readings in place.",
  ],
  "bookmark-ribbon": [
    "主过渡采用 cubic-bezier(.28,.08,.16,1)。绕顶边把纵向比例从 0.55 拉至 1。回弹只作用于书签，正文保持静止。",
    "Use cubic-bezier(.28,.08,.16,1) for the main transition. Scale vertically from 0.55 to 1 around the top edge. Confine overshoot to the ribbon.",
  ],
  "undo-stack": [
    "主过渡采用 cubic-bezier(.35,.04,.18,1)。移除项右移容器宽度的 14% 并淡出，所在行从 1fr 收至 0fr。撤销恢复原顺序。",
    "Use cubic-bezier(.35,.04,.18,1) for the main transition. Translate the removed row 14% of container width right and fade as its track contracts from 1fr to 0fr. Undo restores order.",
  ],
  "recall-card": [
    "主过渡采用 cubic-bezier(.35,.04,.18,1)。透视距离为容器宽度的 1.4 倍，绕 X 轴翻转 180°。正反面隐藏背面，防止文字镜像。",
    "Use cubic-bezier(.35,.04,.18,1) for the main transition. Use perspective of 1.4 container widths and rotate 180° about X. Hide both backfaces to avoid mirrored text.",
  ],
  "shelf-flow": [
    "主过渡采用 cubic-bezier(.28,.08,.16,1)。按书籍 ID 保持节点，筛掉的书缩至 92%，淡出用总时长的 38%。连续筛选时检查同一本书的移动轨迹。",
    "Use cubic-bezier(.28,.08,.16,1) for the main transition. Key by book ID. Scale departing books to 92% and fade over 38% of the duration. Track a retained title across quick filters.",
  ],
  "portrait-stack": [
    "主过渡采用 cubic-bezier(.28,.08,.16,1)。选中的头像上移容器宽度的 3%，左右邻居各让出 3.3%。移动时姓名与选中头像同步。",
    "Use cubic-bezier(.28,.08,.16,1) for the main transition. Lift the active portrait 3% of container width and shift immediate neighbors 3.3% outward. Keep the name in sync.",
  ],
  "jacket-hover": [
    "主过渡采用 cubic-bezier(.28,.08,.16,1)。封面纵向排列，每次移动一整张的高度。快速扫过多个标题时直接抵达最后的封面。",
    "Use cubic-bezier(.28,.08,.16,1) for the main transition. Arrange covers vertically in full-height steps. Skip intermediate stops on a fast sweep.",
  ],
  "tab-contour": [
    "主过渡采用 cubic-bezier(.35,.04,.18,1)。按实际文字宽度测量选中项，位置与宽度同时变化。切换语言或容器宽度后重新测量。",
    "Use cubic-bezier(.35,.04,.18,1) for the main transition. Measure the active label. Animate position and width together and remeasure on locale or size changes.",
  ],
  "node-zoom": [
    "主过渡采用 cubic-bezier(.28,.08,.16,1)。节点与连线放在同一坐标系内平移和缩放。重置时检查连线端点仍贴合原节点。",
    "Use cubic-bezier(.28,.08,.16,1) for the main transition. Translate and scale nodes and edges in one coordinate space. Check endpoints after reset.",
  ],
  "split-spine": [
    "主过渡采用 cubic-bezier(.28,.08,.16,1)。分界前的章节不动，后半册右移容器宽度的 7%。切换时核对两册没有重复或遗漏章节。",
    "Use cubic-bezier(.28,.08,.16,1) for the main transition. Hold the first group still. Shift the second right by 7% of container width. Check for duplicate or missing chapters.",
  ],
  "density-lock": [
    "主过渡采用 cubic-bezier(.35,.04,.18,1)。以首条资料的上沿为锚点，同时调整各行高度和次要信息的透明度。",
    "Use cubic-bezier(.35,.04,.18,1) for the main transition. Anchor the top of the first row. Change row heights and secondary text opacity together.",
  ],
  "paper-tones": [
    "主过渡采用 cubic-bezier(.22,.62,.22,1)。纸色与文字颜色同时过渡。保持行高、断行、滚动位置和选区。",
    "Use cubic-bezier(.22,.62,.22,1) for the main transition. Transition paper and ink together. Preserve line height, wrapping, scroll position and selection.",
  ],
  "year-bridge": [
    "按连续日期计算跨年周，往返切换检查 12 月 31 日与 1 月 1 日的顺序。",
    "Compute weeks across the year boundary. Check Dec 31 and Jan 1 in both directions.",
  ],
  "poster-format": [
    "主过渡采用 cubic-bezier(.35,.04,.18,1)。只改变画幅容器的宽度，图像按比例裁切。来回切换时检查文字无拉伸。",
    "Use cubic-bezier(.35,.04,.18,1) for the main transition. Animate frame width and crop proportionally. Verify text never stretches on reversal.",
  ],
  "orbit-neighbors": [
    "主过渡采用 cubic-bezier(.28,.08,.16,1)。点击同一节点两次恢复全图。弱化无关连线时保留邻居与中心的相对位置。",
    "Use cubic-bezier(.28,.08,.16,1) for the main transition. Select the same node twice to reset. Dim unrelated edges and preserve local orientation.",
  ],
  "line-player": [
    "手动滚动暂时解除跟随，播放进度继续。恢复跟随后定位到当前句，避免补播滚动。",
    "Suspend tracking on manual scroll while playback continues. Resume at the current line without replaying skipped moves.",
  ],
  "media-split": [
    "主过渡采用 cubic-bezier(.35,.04,.18,1)。仅改变选中弧段的线宽，保持各段起止角与统计数值对应。",
    "Use cubic-bezier(.35,.04,.18,1) for the main transition. Emphasize with stroke width only. Preserve arc endpoints and their mapping to totals.",
  ],
  "connection-toggle": [
    "主过渡采用 cubic-bezier(.28,.08,.16,1)。请求期间禁用重复提交，成功才切换，失败保留上次状态并允许重试。",
    "Use cubic-bezier(.28,.08,.16,1) for the main transition. Disable duplicate requests. Commit on success and preserve the last state for retries on failure.",
  ],
};
export function handoff(slug: string, lang: "zh" | "en") {
  return notes[slug]?.[lang === "zh" ? 0 : 1] ?? "";
}
