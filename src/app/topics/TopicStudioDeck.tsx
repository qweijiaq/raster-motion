"use client";
import { useEffect, useState } from "react";
import { CopySource, Segments, Track } from "./Controls";

type DeckSlug = "photography" | "music" | "data" | "forms";

const DECK_CONTENT: Record<
  DeckSlug,
  {
    subtitle: string;
    principles: [string, string][];
    code: string;
    prompt: string;
  }
> = {
  photography: {
    subtitle: "暗房滤镜实时联动 · FLIP 几何展开",
    principles: [
      ["同位裁剪对齐", "两层对比照片共用同一裁切框，拖动分隔线时山脊与主体像素严丝合缝。"],
      ["缩略图 FLIP 展开", "打开全屏灯箱前记录缩略图位置，从最终边界反推位移与缩放，返回时焦点归还入口。"],
      ["显影时间轴编排", "先建立画幅轮廓，再逐步显影色彩与标题，最后按阅读顺序将底片归位。"],
    ],
    code: `// 缩略图 -> 大图 FLIP 几何反推核心
const from = thumb.getBoundingClientRect();
const to = lightbox.getBoundingClientRect();
const dx = from.left - to.left;
const dy = from.top - to.top;
const sx = from.width / to.width;
const sy = from.height / to.height;
lightbox.animate([
  { transformOrigin: "0 0", transform: \`translate(\${dx}px,\${dy}px) scale(\${sx},\${sy})\` },
  { transformOrigin: "0 0", transform: "none" }
], { duration: 420, easing: "cubic-bezier(.22,1,.36,1)" });`,
    prompt: `请实现一个瑞士画廊级摄影暗房交互组件：
1. 缩略图与全屏灯箱共用照片 ID，支持 FLIP 动画展开并在按 Esc 退出时将焦点归还触发元素；
2. 对比模式使用 clip-path 共享同一画框，拖动指针时实时对齐两层画面；
3. 支持实时暗房曝光/反差/黑白度调节（CSS filter）；
4. 所有过渡遵循 ease-out 并尊重 prefers-reduced-motion。`,
  },
  music: {
    subtitle: "唱片转速联动 · 悬停预读与按下定位",
    principles: [
      ["唱臂角度保留", "暂停唱片时保留当前旋转角度，唱针按已播时长平稳回落或抬升归位。"],
      ["悬停预读与按下定位", "波形条悬停只预读目标时间，按下拖动才真正改变播放进度，避免误触跳歌。"],
      ["换序不中断播放", "迷你与完整唱机共用唯一音频实例，队列重排后按 ID 追踪当前曲目无缝续播。"],
    ],
    code: `// 区分 hover 预读与 pointerDown 拖拽定位
function onScrubMove(e: PointerEvent, rect: DOMRect, dragging: boolean) {
  const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  setPreviewRatio(ratio);
  if (dragging) setCommitRatio(ratio);
}`,
    prompt: `请实现一个实体唱机风格的音频播放交互组件：
1. 唱片与唱臂共用同一个 audio 实例，切换展开/迷你形态时不丢失播放时间与队列状态；
2. 支持 33⅓ / 45 / 78 RPM 转速切换并平滑调整旋转周期；
3. 波形条区分 hover 预读游标与 pointerDown 拖拽定位；
4. 队列重排按稳定曲目 ID 追踪当前播放项，静音状态独立于音量值记忆。`,
  },
  data: {
    subtitle: "12 栏缓动对照 · 等宽数字防抖动",
    principles: [
      ["数值平滑插值", "筛选月份或切换指标时所有数字使用 tabular-nums 等宽平滑过渡，禁止宽度抖动。"],
      ["均值基准线参照", "在柱状/折线图中叠加清晰的参考均线，帮助读者零心算辨别高低异常。"],
      ["多维联动高亮", "悬浮或选中单一月份时同步高亮对应图表柱体、表格行与汇总指标。"],
    ],
    code: `.metric-value {
  font-variant-numeric: tabular-nums;
}
.bar-item {
  transform-origin: 50% 100%;
  transition: transform 420ms cubic-bezier(.22, 1, .36, 1);
}`,
    prompt: `请实现一个瑞士国际主义风格的数据叙事阅读报告组件：
1. 所有数值使用 font-variant-numeric: tabular-nums，并在切换筛选条件时平滑插值过渡；
2. 柱形/趋势图包含清晰的水平均值基准线，高亮当前聚焦的数据周期；
3. 图表入场使用四次方 ease-out 或轻微弹簧过冲，避免生硬线性跳变；
4. 遵循清晰键值两列对齐与充足留白，避免高饱和渐变与装饰噪音。`,
  },
  forms: {
    subtitle: "校验时机对比 · 渐进步骤收敛",
    principles: [
      ["渐进步骤收敛", "将选场次、人数与信息填写拆分为清晰的轻量步骤，减少首屏认知负担。"],
      ["失焦校验 + 输入消错", "输入过程中不急着报红，失焦时温和提示；一旦修改正确立刻消除错误。"],
      ["仪式感撕票确认", "完成提交后以票根撕口/盖章等物理隐喻确认成功，让等待与结果更有温度。"],
    ],
    code: `// 礼貌校验：失焦报错，输入过程中只要合法立即消错
const isValid = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value);
const showError = touched && !isValid;
// onChange: 若已报错且修正正确则立即清错
// onBlur: setTouched(true)`,
    prompt: `请实现一个高完成度的展览预约表单与票据确认流程：
1. 按「选场次 → 联系信息 → 核对 → 样票」渐进式展开，每步状态清晰可见；
2. 采用「失焦校验 + 输入即消错」时机，避免用户输入第一个字符就报红；
3. 按钮在提交中/成功/失败状态间保持固定 min-width 零抖动；
4. 完成后以带锯齿撕口动效的展览票作为成功凭证，支持键盘与 Reduced Motion。`,
  },
};

/* ---------------- 03 Photography Micro-Lab ---------------- */
const FLIP_SLOTS = [
  { id: 0, label: "01", dx: -138, dy: 42, scale: 0.44 },
  { id: 1, label: "02", dx: -80, dy: 42, scale: 0.44 },
  { id: 2, label: "03", dx: -22, dy: 42, scale: 0.44 },
];

function PhotoMicroLab({
  onLiveVars,
}: {
  onLiveVars?: (vars: Record<string, string>) => void;
}) {
  const [exposure, setExposure] = useState(1.0);
  const [contrast, setContrast] = useState(1.0);
  const [mono, setMono] = useState(0);
  const [activeFlip, setActiveFlip] = useState(0);
  const [flipExpanded, setFlipExpanded] = useState(true);

  useEffect(() => {
    const f = `brightness(${exposure.toFixed(2)}) contrast(${contrast.toFixed(2)}) grayscale(${mono}%)`;
    onLiveVars?.({ "--photo-filter": f });
  }, [exposure, contrast, mono, onLiveVars]);

  const slot = FLIP_SLOTS[activeFlip];
  function triggerFlip(i: number) {
    setActiveFlip(i);
    setFlipExpanded(false);
    window.setTimeout(() => setFlipExpanded(true), 60);
  }

  return (
    <div className="td-lab-grid">
      <div className="td-lab-card">
        <div className="td-lab-head">
          <span>暗房实时显影（同步上方画幅）</span>
          <button
            type="button"
            className="td-mini-btn"
            onClick={() => {
              setExposure(1);
              setContrast(1);
              setMono(0);
            }}
          >
            重置
          </button>
        </div>
        <div className="td-slider">
          <span>曝光</span>
          <Track label="曝光" min={0.75} max={1.3} step={0.01} value={exposure} set={setExposure} />
          <output>{Math.round(exposure * 100)}%</output>
        </div>
        <div className="td-slider">
          <span>反差</span>
          <Track label="反差" min={0.8} max={1.4} step={0.01} value={contrast} set={setContrast} />
          <output>{Math.round(contrast * 100)}%</output>
        </div>
        <div className="td-slider">
          <span>黑白度</span>
          <Track label="黑白度" min={0} max={100} step={2} value={mono} set={setMono} />
          <output>{mono}%</output>
        </div>
      </div>

      <div className="td-lab-card">
        <div className="td-lab-head">
          <span>缩略图 → 灯箱 FLIP 几何反推</span>
          <small>
            translate({slot.dx}px, {slot.dy}px) scale({slot.scale})
          </small>
        </div>
        <div className="td-flip-stage">
          <div className="td-flip-thumbs">
            {FLIP_SLOTS.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={activeFlip === i}
                onClick={() => triggerFlip(i)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <div
            className={"td-flip-box" + (flipExpanded ? " is-open" : "")}
            style={{
              transform: flipExpanded
                ? "none"
                : `translate(${slot.dx}px, ${slot.dy}px) scale(${slot.scale})`,
            }}
          >
            <small>FLIP · {slot.label}</small>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 04 Music Micro-Lab ---------------- */
const RPMS = [
  { label: "33 ⅓ RPM", period: "22s" },
  { label: "45 RPM", period: "14s" },
  { label: "78 RPM", period: "8s" },
];

function MusicMicroLab({
  onLiveVars,
}: {
  onLiveVars?: (vars: Record<string, string>) => void;
}) {
  const [rpmIdx, setRpmIdx] = useState(0);
  const [previewRatio, setPreviewRatio] = useState(0.42);
  const [commitRatio, setCommitRatio] = useState(0.28);
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    onLiveVars?.({ "--record-period": RPMS[rpmIdx].period });
  }, [rpmIdx, onLiveVars]);

  function fmt(r: number) {
    const sec = Math.round(r * 214);
    return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
  }

  function updateFromEvent(e: React.PointerEvent<HTMLDivElement>, commit: boolean) {
    const rect = e.currentTarget.getBoundingClientRect();
    const r = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    setPreviewRatio(r);
    if (commit) setCommitRatio(r);
  }

  return (
    <div className="td-lab-grid">
      <div className="td-lab-card">
        <div className="td-lab-head">
          <span>唱机转速控制（同步上方唱片）</span>
          <small>周期 {RPMS[rpmIdx].period}</small>
        </div>
        <Segments
          label="唱机转速"
          value={rpmIdx}
          set={setRpmIdx}
          options={RPMS.map((r) => r.label)}
        />
        <p className="td-note">切换转速时保留当前唱片旋转角度，仅平滑改变旋转角速度周期。</p>
      </div>

      <div className="td-lab-card">
        <div className="td-lab-head">
          <span>悬停预读 vs 按下定位对照轨</span>
          <small>
            预读 {fmt(previewRatio)} · 已定位 {fmt(commitRatio)}
          </small>
        </div>
        <div
          className="td-scrub-rail"
          onPointerMove={(e) => updateFromEvent(e, dragging)}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setDragging(true);
            updateFromEvent(e, true);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
        >
          <div className="td-scrub-fill" style={{ width: `${commitRatio * 100}%` }} />
          <i className="td-scrub-ghost" style={{ left: `${previewRatio * 100}%` }} />
          <b className="td-scrub-head" style={{ left: `${commitRatio * 100}%` }} />
        </div>
        <p className="td-note">只移动鼠标仅移动虚线预读游标；按下拖动才真正提交红线播放位置。</p>
      </div>
    </div>
  );
}

/* ---------------- 05 Data Micro-Lab ---------------- */
const BAR_VALS = [24, 38, 32, 56, 48, 72, 64, 52, 84, 70, 88, 96];
const EASINGS = [
  { label: "线性 linear", css: "linear" },
  { label: "减速 ease-out", css: "cubic-bezier(.22,1,.36,1)" },
  { label: "轻微过冲", css: "cubic-bezier(.34,1.35,.64,1)" },
];

function DataMicroLab() {
  const [easeIdx, setEaseIdx] = useState(1);
  const [entered, setEntered] = useState(true);
  const [tick, setTick] = useState(1428);

  useEffect(() => {
    const id = window.setInterval(() => setTick((n) => (n >= 1599 ? 1400 : n + 1)), 120);
    return () => window.clearInterval(id);
  }, []);

  function replay() {
    setEntered(false);
    window.setTimeout(() => setEntered(true), 80);
  }

  return (
    <div className="td-lab-grid">
      <div className="td-lab-card">
        <div className="td-lab-head">
          <span>12 栏缓动曲线对照</span>
          <button type="button" className="td-mini-btn" onClick={replay}>
            重播入场 ↻
          </button>
        </div>
        <div className="td-bars">
          {BAR_VALS.map((v, i) => (
            <i
              key={i}
              style={{
                height: `${v}%`,
                transform: entered ? "scaleY(1)" : "scaleY(0.08)",
                transition: `transform 460ms ${EASINGS[easeIdx].css} ${i * 22}ms`,
              }}
            />
          ))}
        </div>
        <Segments
          label="缓动曲线"
          value={easeIdx}
          set={setEaseIdx}
          options={EASINGS.map((e) => e.label)}
        />
      </div>

      <div className="td-lab-card">
        <div className="td-lab-head">
          <span>等宽数字防抖动对照</span>
          <small>实时跳动中</small>
        </div>
        <div className="td-num-cmp">
          <div>
            <small>✕ 非等宽比例数字</small>
            <b style={{ fontVariantNumeric: "proportional-nums" }}>¥ {tick.toLocaleString("en-US")}.88</b>
          </div>
          <div>
            <small>✓ 等宽 tabular-nums</small>
            <b style={{ fontVariantNumeric: "tabular-nums", color: "var(--hot)" }}>¥ {tick.toLocaleString("en-US")}.88</b>
          </div>
        </div>
        <p className="td-note">数字 1 与 8 宽度不同时，开启 tabular-nums 可彻底消除金额与计数器横向抖动。</p>
      </div>
    </div>
  );
}

/* ---------------- 06 Forms Micro-Lab ---------------- */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function FormsMicroLab() {
  const [eager, setEager] = useState("");
  const [polite, setPolite] = useState("");
  const [politeTouched, setPoliteTouched] = useState(false);
  const [step, setStep] = useState(1);

  const eagerErr = eager.length > 0 && !EMAIL_RE.test(eager);
  const politeErr = politeTouched && !EMAIL_RE.test(polite);

  return (
    <div className="td-lab-grid">
      <div className="td-lab-card">
        <div className="td-lab-head">
          <span>校验时机实景对比</span>
          <small>试着输入 a@b.com</small>
        </div>
        <div className="td-form-cmp">
          <label className={eagerErr ? "is-err" : ""}>
            <small>✕ 输入即报错（打扰感强）</small>
            <input
              type="email"
              value={eager}
              onChange={(e) => setEager(e.target.value)}
              placeholder="输入邮箱观察…"
            />
            <span>{eagerErr ? "邮箱格式不正确" : "\u00A0"}</span>
          </label>
          <label className={politeErr ? "is-err" : ""}>
            <small>✓ 失焦校验 + 输入即消错</small>
            <input
              type="email"
              value={polite}
              onChange={(e) => setPolite(e.target.value)}
              onBlur={() => setPoliteTouched(true)}
              placeholder="失焦后温和校验…"
            />
            <span>{politeErr ? "请填写完整邮箱" : "\u00A0"}</span>
          </label>
        </div>
      </div>

      <div className="td-lab-card">
        <div className="td-lab-head">
          <span>渐进步骤进度条</span>
          <small>第 {step + 1} / 4 步</small>
        </div>
        <div className="td-steps-bar">
          {["选场次", "联系信息", "核对预约", "领取样票"].map((name, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === step}
              className={i < step ? "is-done" : ""}
              onClick={() => setStep(i)}
            >
              <small>0{i + 1}</small>
              <span>{name}</span>
            </button>
          ))}
        </div>
        <div className="td-step-track">
          <i style={{ width: `${((step + 1) / 4) * 100}%` }} />
        </div>
      </div>
    </div>
  );
}

export function TopicStudioDeck({
  slug,
  slowMo,
  onToggleSlow,
  onOpenStudy,
  onLiveVars,
}: {
  slug: DeckSlug;
  slowMo: boolean;
  onToggleSlow: () => void;
  onOpenStudy: () => void;
  onLiveVars?: (vars: Record<string, string>) => void;
}) {
  const [openExport, setOpenExport] = useState(false);
  const [exportTab, setExportTab] = useState(0);
  const data = DECK_CONTENT[slug];

  return (
    <section className="topic-deck" aria-label="设计文法与互动实验台">
      <div className="topic-deck-head">
        <div className="topic-deck-title">
          <small>INTERACTIVE STUDIO · {data.subtitle}</small>
          <strong>设计文法与互动实验台</strong>
        </div>
        <div className="topic-deck-actions">
          <button
            type="button"
            className="topic-deck-btn"
            aria-pressed={slowMo}
            onClick={onToggleSlow}
          >
            {slowMo ? "0.35× 慢动作中" : "1× 实时流速"}
          </button>
          <button type="button" className="topic-deck-btn" onClick={onOpenStudy}>
            查看交互拆解 ↗
          </button>
          <button
            type="button"
            className="topic-deck-btn is-primary"
            aria-expanded={openExport}
            onClick={() => setOpenExport((v) => !v)}
          >
            {openExport ? "收起代码与 Prompt ↑" : "展开代码与 Prompt ↓"}
          </button>
        </div>
      </div>

      {slug === "photography" && <PhotoMicroLab onLiveVars={onLiveVars} />}
      {slug === "music" && <MusicMicroLab onLiveVars={onLiveVars} />}
      {slug === "data" && <DataMicroLab />}
      {slug === "forms" && <FormsMicroLab />}

      <div className="topic-deck-grid">
        {data.principles.map(([title, desc], i) => (
          <div key={title} className="topic-deck-item">
            <small>0{i + 1}</small>
            <b>{title}</b>
            <p>{desc}</p>
          </div>
        ))}
      </div>

      {openExport && (
        <div className="topic-deck-prompt">
          <div className="topic-deck-prompt-head">
            <Segments
              label="导出内容"
              value={exportTab}
              set={setExportTab}
              options={["核心实现片段", "AI 复刻 Prompt"]}
            />
            <CopySource
              source={exportTab === 0 ? data.code : data.prompt}
              label={exportTab === 0 ? "复制代码" : "复制 Prompt"}
            />
          </div>
          <pre tabIndex={0}>{exportTab === 0 ? data.code : data.prompt}</pre>
        </div>
      )}
    </section>
  );
}
