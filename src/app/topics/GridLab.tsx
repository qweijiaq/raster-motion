"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useAnimatedNumber } from "@/components/demos/AnimatedValue";
import { CopySource, Segments, Track, type ExampleProps } from "./Controls";
import {
  TopicChapterLead,
  scrollToTopicChapter,
  useChapterScrollSpy,
} from "./TopicFlow";
import {
  GRID_PRESETS,
  TYPE_SCALES,
  computeColumnMetrics,
  computeScaleLadder,
  evaluateMeasure,
} from "./grid-math";
import "./GridLab.css";

const CHAPTERS = [
  {
    no: "01",
    label: "模块网格画布",
    summary: "点击任意色块循环跨栏比例，叠加 8pt 基线与栏线观察瑞士秩序如何支撑信息层次。",
  },
  {
    no: "02",
    label: "字阶与基线",
    summary: "模块化指数倍率比线性增量更利落，行高自动对齐 4px/8px 栅格形成稳定垂直韵律。",
  },
  {
    no: "03",
    label: "行宽与黄金比",
    summary: "拖动右侧手柄感受 45–75 ch 的舒适阅读带，过宽会迷失行首、过窄会打断语义。",
  },
  {
    no: "04",
    label: "Z 轴空间层次",
    summary: "四层界面平面按 Z 轴间距线性放大投影与背景模糊，清楚交代谁浮在谁之上。",
  },
  {
    no: "05",
    label: "对比与交付",
    summary: "同屏对比随意像素拼凑与 8pt 秩序排版，一键导出实时调校的 CSS Token 与 Prompt。",
  },
] as const;

const LESSON_TO_CHAPTER = [0, 1, 2, 3, 0, 4];

const SPAN_CHOICES = [4, 6, 8, 12] as const;
const DEPTH_PLANES = [
  { no: "01", name: "画布底面", z: "z-index: 0", spec: "无投影 · 承载背景基色" },
  { no: "02", name: "内容卡片", z: "z-index: 10", spec: "柔和环境光投影 · 清晰分层" },
  { no: "03", name: "悬浮工具栏", z: "z-index: 20", spec: "动态毛玻璃模糊 · 贴近操作区" },
  { no: "04", name: "模态弹窗", z: "z-index: 40", spec: "双层深投影 · 强聚焦层级" },
];

export default function GridLab({ lesson = -1, onStudy }: ExampleProps) {
  const [chapter, setChapter] = useState(
    lesson >= 0 ? (LESSON_TO_CHAPTER[lesson] ?? 0) : 0,
  );
  // Ch1: Grid canvas
  const [presetIdx, setPresetIdx] = useState(0);
  const [gutter, setGutter] = useState(16);
  const [margin, setMargin] = useState(24);
  const [showCols, setShowCols] = useState(true);
  const [showBaseline, setShowBaseline] = useState(true);
  const [spans, setSpans] = useState<[number, number, number]>([8, 4, 12]);
  // Ch2: Type scale
  const [basePx, setBasePx] = useState(16);
  const [scaleIdx, setScaleIdx] = useState(1);
  // Ch3: Measure drag
  const [measureW, setMeasureW] = useState(520);
  const dragRef = useRef({ active: false, startX: 0, startW: 520 });
  // Ch4: Depth stack
  const [exploded, setExploded] = useState(true);
  const [zGap, setZGap] = useState(32);
  const [elevation, setElevation] = useState(56);
  const [activePlane, setActivePlane] = useState(2);
  // Ch5: Export
  const [exportTab, setExportTab] = useState(0);

  useEffect(() => {
    if (lesson >= 0) setChapter(LESSON_TO_CHAPTER[lesson] ?? 0);
  }, [lesson]);

  const preset = GRID_PRESETS[presetIdx];
  const scale = TYPE_SCALES[scaleIdx];
  const ladder = useMemo(
    () => computeScaleLadder(basePx, scale.ratio),
    [basePx, scale.ratio],
  );
  const metrics = useMemo(
    () => computeColumnMetrics(960, preset.cols, gutter, margin),
    [preset.cols, gutter, margin],
  );

  const charsPerLine = Math.round(measureW / (basePx * 0.54));
  const measureEval = evaluateMeasure(charsPerLine);
  const animGutter = Math.round(useAnimatedNumber(gutter, 180));
  const animColW = useAnimatedNumber(metrics.colW, 200);

  const curvePts = useMemo(() => {
    const maxVal = basePx * Math.pow(1.618, 4);
    const pts = ladder.map((s, i) => {
      const x = 18 + (i / (ladder.length - 1)) * 244;
      const y = 118 - (s.size / maxVal) * 96;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    });
    return pts.join(" ");
  }, [ladder, basePx]);

  const linearPts = useMemo(() => {
    const maxVal = basePx * Math.pow(1.618, 4);
    return ladder
      .map((_, i) => {
        const val = basePx * (0.85 + i * 0.35);
        const x = 18 + (i / (ladder.length - 1)) * 244;
        const y = 118 - (val / maxVal) * 96;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  }, [ladder, basePx]);

  function cycleSpan(idx: 0 | 1 | 2) {
    setSpans((prev) => {
      const next = [...prev] as [number, number, number];
      const curPos = SPAN_CHOICES.indexOf(next[idx] as (typeof SPAN_CHOICES)[number]);
      next[idx] = SPAN_CHOICES[(curPos + 1) % SPAN_CHOICES.length];
      return next;
    });
    onStudy?.(0);
  }

  function onMeasureDown(e: React.PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { active: true, startX: e.clientX, startW: measureW };
  }
  function onMeasureMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragRef.current.active) return;
    const nw = Math.max(260, Math.min(720, dragRef.current.startW + (e.clientX - dragRef.current.startX)));
    setMeasureW(nw);
    onStudy?.(2);
  }
  function onMeasureUp() {
    dragRef.current.active = false;
  }

  const cssToken = `:root {
  --grid-columns: ${preset.cols};
  --grid-gutter: ${gutter}px;
  --grid-margin: ${margin}px;
  --baseline-unit: 8px;
  --type-base: ${basePx}px;
  --type-ratio: ${scale.ratio};
  --type-h2: ${ladder[3].size}px;
  --type-h1: ${ladder[4].size}px;
  --measure-ideal: ${measureW}px; /* ≈ ${charsPerLine} ch */
  --z-gap: ${zGap}px;
}`;

  const promptText = `请基于以下瑞士国际主义网格与比例系统构建页面布局：
1. 网格体系：${preset.name}（${preset.cols} 列，gutter = ${gutter}px，margin = ${margin}px，8px 基线栅格）；
2. 模块化字阶：基准字号 ${basePx}px，倍率 ${scale.ratio}（${scale.name}），H1 = ${ladder[4].size}px / 行高 ${ladder[4].lineHeight}px，H2 = ${ladder[3].size}px / 行高 ${ladder[3].lineHeight}px；
3. 正文行宽锁定约 ${measureW}px（≈ ${charsPerLine} ch），严格落在 45–75 ch 舒适区间；
4. 四层 Z 轴层级间距 ${zGap}px，环境阴影强度 ${elevation}%，上层浮层使用毛玻璃分离背景。`;

  const isAllFlow = lesson < 0;
  useChapterScrollSpy(isAllFlow, "gr", CHAPTERS.length, setChapter);

  return (
    <section className="grid-studio">
      <nav className="gr-chapters" aria-label="网格章节">
        {CHAPTERS.map((c, i) => (
          <button
            key={c.no}
            type="button"
            className="gr-pill"
            aria-pressed={chapter === i}
            onClick={() => {
              setChapter(i);
              if (isAllFlow) scrollToTopicChapter("gr", i);
            }}
          >
            <small>{c.no}</small>
            <span>{c.label}</span>
          </button>
        ))}
      </nav>

      {(isAllFlow || chapter === 0) && (
        <section id={isAllFlow ? "gr-ch-0" : undefined} data-chapter={0} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[0].no} title={CHAPTERS[0].label} summary={CHAPTERS[0].summary} />}
          <div className="gr-body">
          <div className="gr-poster-stage" style={{ padding: `${margin}px` }}>
            {showBaseline && <div className="gr-baseline-overlay" aria-hidden />}
            {showCols && (
              <div
                className="gr-col-overlay"
                style={{
                  inset: `0 ${margin}px`,
                  gridTemplateColumns: preset.template,
                  gap: `${gutter}px`,
                }}
                aria-hidden
              >
                {Array.from({ length: preset.cols }, (_, i) => (
                  <span key={i} />
                ))}
              </div>
            )}
            <div className="gr-poster-grid" style={{ gap: `${gutter}px` }}>
              <button
                type="button"
                className="gr-block is-ink"
                style={{ gridColumn: `span ${spans[0]}` }}
                onClick={() => cycleSpan(0)}
              >
                <small>主标题区 · 点击切换跨栏（{spans[0]}/12）</small>
                <h2 style={{ fontSize: `${Math.min(48, ladder[4].size)}px` }}>秩序与留白</h2>
              </button>
              <button
                type="button"
                className="gr-block is-hot"
                style={{ gridColumn: `span ${spans[1]}` }}
                onClick={() => cycleSpan(1)}
              >
                <small>色块焦点 · {spans[1]}/12</small>
                <strong>{preset.name}</strong>
              </button>
              <button
                type="button"
                className="gr-block is-paper"
                style={{ gridColumn: `span ${spans[2]}` }}
                onClick={() => cycleSpan(2)}
              >
                <small>正文模块 · 点击循环跨栏（{spans[2]}/12）</small>
                <p>栏宽与栏间距共同建立视觉韵律，任意点击三块海报区域均可重新编排跨栏比例。</p>
              </button>
            </div>
          </div>

          <div className="gr-controls-row">
            <Segments
              label="网格体系"
              value={presetIdx}
              set={(i) => {
                setPresetIdx(i);
                onStudy?.(0);
              }}
              options={["12 列", "黄金双栏", "6 列", "8pt 栅格"]}
            />
            <div className="gr-toggle-group">
              <button type="button" className="gr-btn" aria-pressed={showCols} onClick={() => setShowCols((v) => !v)}>
                {showCols ? "隐藏栏线" : "显示栏线"}
              </button>
              <button type="button" className="gr-btn" aria-pressed={showBaseline} onClick={() => setShowBaseline((v) => !v)}>
                {showBaseline ? "隐藏基线" : "显示 8pt 基线"}
              </button>
            </div>
          </div>

          <div className="gr-slider-pair">
            <div className="gr-slider-row">
              <span>栏间距</span>
              <Track label="栏间距" min={8} max={36} step={2} value={gutter} set={(v) => setGutter(v)} />
              <output>{animGutter} px</output>
            </div>
            <div className="gr-slider-row">
              <span>画布边距</span>
              <Track label="画布边距" min={12} max={48} step={4} value={margin} set={(v) => setMargin(v)} />
              <output>{margin} px</output>
            </div>
          </div>
          </div>
        </section>
      )}

      {(isAllFlow || chapter === 1) && (
        <section id={isAllFlow ? "gr-ch-1" : undefined} data-chapter={1} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[1].no} title={CHAPTERS[1].label} summary={CHAPTERS[1].summary} />}
          <div className="gr-body">
          <div className="gr-type-grid">
            <div className="gr-specimen-card">
              <div className="gr-baseline-overlay is-subtle" aria-hidden />
              {ladder.slice().reverse().map((s) => (
                <div key={s.key} className="gr-scale-item">
                  <small>{s.label} · {s.size}px / {s.lineHeight}px</small>
                  <div
                    style={{
                      fontSize: `${Math.min(44, s.size)}px`,
                      lineHeight: `${Math.min(52, s.lineHeight)}px`,
                      fontWeight: s.power >= 2 ? 680 : s.power === 1 ? 600 : 450,
                    }}
                  >
                    比例建立阅读秩序
                  </div>
                </div>
              ))}
            </div>
            <div className="gr-card">
              <div className="gr-card-head">
                <span>指数字阶曲线</span>
                <small>{scale.name} {scale.ratio}</small>
              </div>
              <svg viewBox="0 0 280 140" className="gr-svg" aria-label="字阶增长曲线">
                <line x1="18" y1="118" x2="262" y2="118" className="gr-axis" />
                <polyline points={linearPts} fill="none" className="gr-line-ghost" />
                <polyline points={curvePts} fill="none" className="gr-line-hot" />
                {ladder.map((s, i) => {
                  const maxVal = basePx * Math.pow(1.618, 4);
                  const x = 18 + (i / (ladder.length - 1)) * 244;
                  const y = 118 - (s.size / maxVal) * 96;
                  return <circle key={s.key} cx={x} cy={y} r="4" fill="var(--hot)" />;
                })}
              </svg>
              <p className="gr-note">红线为模块化指数倍率，灰线为线性等差增量。越往高层级，对比越鲜明利落。</p>
            </div>
          </div>

          <div className="gr-controls-row">
            <Segments
              label="字阶倍率"
              value={scaleIdx}
              set={(i) => {
                setScaleIdx(i);
                onStudy?.(1);
              }}
              options={TYPE_SCALES.map((s) => s.short)}
            />
            <div className="gr-slider-row gr-inline-slider">
              <span>基准字号</span>
              <Track label="基准字号" min={14} max={20} step={1} value={basePx} set={(v) => setBasePx(v)} />
              <output>{basePx} px</output>
            </div>
          </div>
          </div>
        </section>
      )}

      {(isAllFlow || chapter === 2) && (
        <section id={isAllFlow ? "gr-ch-2" : undefined} data-chapter={2} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[2].no} title={CHAPTERS[2].label} summary={CHAPTERS[2].summary} />}
          <div className="gr-body">
          <div className="gr-measure-stage">
            <div className="gr-measure-box" style={{ width: `${measureW}px` }}>
              <small className={"gr-badge is-" + measureEval.status}>
                {charsPerLine} ch · {measureEval.label}
              </small>
              <p style={{ fontSize: `${basePx}px`, lineHeight: 1.68 }}>
                优秀排版的秘密往往不在装饰，而在每一行究竟能承载多少字。当视线从行尾折返到下一行开头时，过宽的行距会让眼睛迷失，过窄的行宽又会打断思考节奏。拖动右侧红色手柄，亲手寻找 45–75 ch 的黄金阅读带。
              </p>
              <div
                className="gr-measure-handle"
                onPointerDown={onMeasureDown}
                onPointerMove={onMeasureMove}
                onPointerUp={onMeasureUp}
                onPointerCancel={onMeasureUp}
                title="左右拖动调整行宽"
              >
                <span />
              </div>
            </div>
          </div>

          <div className="gr-card">
            <div className="gr-card-head">
              <span>黄金分割比例尺（1 : 1.618）</span>
              <small>总宽 {measureW}px</small>
            </div>
            <div className="gr-golden-bar">
              <div style={{ flex: 1 }}>38.2% · {Math.round(measureW * 0.382)}px</div>
              <div className="is-hot" style={{ flex: 1.618 }}>61.8% · {Math.round(measureW * 0.618)}px</div>
            </div>
          </div>
          </div>
        </section>
      )}

      {(isAllFlow || chapter === 3) && (
        <section id={isAllFlow ? "gr-ch-3" : undefined} data-chapter={3} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[3].no} title={CHAPTERS[3].label} summary={CHAPTERS[3].summary} />}
          <div className="gr-body">
          <div className="gr-depth-stage">
            <div className={"gr-depth-stack" + (exploded ? " is-3d" : "")}>
              {DEPTH_PLANES.map((p, i) => {
                const alpha = (elevation / 100) * 0.26 * (0.6 + i * 0.16);
                const blur = Math.round((elevation / 100) * 16);
                return (
                  <button
                    key={p.no}
                    type="button"
                    className={"gr-plane p-" + i + (activePlane === i ? " is-on" : "")}
                    style={{
                      transform: `translateZ(${exploded ? i * zGap : 0}px)`,
                      boxShadow: i === 0 ? "none" : `0 ${Math.round(i * elevation * 0.2)}px ${Math.round(i * elevation * 0.45)}px rgba(0,0,0,${alpha.toFixed(3)})`,
                      backdropFilter: i >= 2 ? `blur(${blur}px)` : undefined,
                    }}
                    onClick={() => {
                      setActivePlane(i);
                      onStudy?.(3);
                    }}
                  >
                    <small>{p.no}</small>
                    <strong>{p.name}</strong>
                    <span>{p.z}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="gr-controls-row">
            <Segments
              label="空间视角"
              value={exploded ? 1 : 0}
              set={(i) => setExploded(i === 1)}
              options={["正视图", "3D 爆炸视图"]}
            />
            <span className="gr-note">
              <b>{DEPTH_PLANES[activePlane].name}</b> · {DEPTH_PLANES[activePlane].spec}
            </span>
          </div>

          <div className="gr-slider-pair">
            <div className="gr-slider-row">
              <span>Z 轴间距</span>
              <Track label="Z轴间距" min={12} max={52} step={1} value={zGap} set={(v) => setZGap(v)} />
              <output>{zGap} px</output>
            </div>
            <div className="gr-slider-row">
              <span>投影与模糊</span>
              <Track label="投影与模糊" min={10} max={100} step={2} value={elevation} set={(v) => setElevation(v)} />
              <output>{elevation}%</output>
            </div>
          </div>
          </div>
        </section>
      )}

      {(isAllFlow || chapter === 4) && (
        <section id={isAllFlow ? "gr-ch-4" : undefined} data-chapter={4} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[4].no} title={CHAPTERS[4].label} summary={CHAPTERS[4].summary} />}
          <div className="gr-body">
          <div className="gr-cmp-grid">
            <div className="gr-cmp-card is-bad">
              <small>✕ 随意像素拼凑</small>
              <h4>不对齐的卡片排版</h4>
              <p>字号 17px、间距 13px、行高 1.25，按钮贴边、留白随意，阅读扫视反复卡顿。</p>
              <button type="button" onClick={() => onStudy?.(5)}>查看</button>
            </div>
            <div className="gr-cmp-card is-good">
              <small>✓ 8pt 瑞士秩序</small>
              <h4>清晰的层级与底栏对齐</h4>
              <p>所有间距对齐 8px 倍数，内边距充足、行高 1.6、并排操作按钮锁死同一基线。</p>
              <button type="button" onClick={() => onStudy?.(5)}>查看详情 →</button>
            </div>
          </div>

          <div className="gr-card">
            <div className="gr-controls-row">
              <Segments
                label="导出格式"
                value={exportTab}
                set={setExportTab}
                options={["CSS Tokens", "AI 复刻 Prompt"]}
              />
              <CopySource
                source={exportTab === 0 ? cssToken : promptText}
                label={exportTab === 0 ? "复制 CSS" : "复制 Prompt"}
              />
            </div>
            <pre className="gr-pre" tabIndex={0}>
              {exportTab === 0 ? cssToken : promptText}
            </pre>
          </div>
          </div>
        </section>
      )}

      <div className="gr-telemetry">
        <div><small>当前列数</small><b>{preset.cols} 列</b></div>
        <div><small>单栏宽度 (960px)</small><b>{animColW.toFixed(1)} px</b></div>
        <div><small>字阶倍率</small><b>{scale.ratio} · {scale.name}</b></div>
        <div><small>当前行宽</small><b>{charsPerLine} ch</b></div>
      </div>
    </section>
  );
}
