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
  CVD_MODES,
  SWISS_INKS,
  apcaContrast,
  generateTonalRamp,
  kelvinToPaperHex,
  simulateCvd,
  wcagContrast,
  type CvdMode,
} from "./color-science";
import "./ColorLab.css";

const CHAPTERS = [
  {
    no: "01",
    label: "纸面色温与套印",
    summary: "拖动红墨圆片模拟印刷机套印偏移，调节色温实时计算 WCAG 与 APCA 对比度。",
  },
  {
    no: "02",
    label: "WCAG × APCA 矩阵",
    summary: "点击任意色票 × 底色组合检验从 12px 注脚到 26px 展板标题的真实可读性。",
  },
  {
    no: "03",
    label: "色觉无障碍模拟",
    summary: "在红绿/蓝黄色盲及单色灰度下对比「仅靠颜色」与「色 + 形 + 文」三重编码。",
  },
  {
    no: "04",
    label: "色阶与感知插值",
    summary: "由主墨色自动派生 50–950 色阶，对比 sRGB 线性发灰与 OKLCH 感知均匀过渡。",
  },
  {
    no: "05",
    label: "Token 与交付",
    summary: "一键导出附带实测对比度注释的 CSS 色票变量与 AI 复刻 Prompt。",
  },
] as const;

const LESSON_TO_CHAPTER = [0, 0, 1, 2, 3, 4];

const SURFACES = [
  { name: "暖纸", hex: "#F7F1E3" },
  { name: "纯白", hex: "#FFFFFF" },
  { name: "浅灰", hex: "#F4F4F5" },
  { name: "暗房黑", hex: "#161618" },
] as const;

export default function ColorLab({ lesson = -1, onStudy }: ExampleProps) {
  const [chapter, setChapter] = useState(
    lesson >= 0 ? (LESSON_TO_CHAPTER[lesson] ?? 0) : 0,
  );
  const [inkIdx, setInkIdx] = useState(0);
  const [temp, setTemp] = useState(4600);
  const [inverted, setInverted] = useState(false);
  const [offset, setOffset] = useState({ x: -12, y: -6 });
  const dragRef = useRef({ active: false, ox: 0, oy: 0 });
  const [surfaceIdx, setSurfaceIdx] = useState(0);
  const [cvdIdx, setCvdIdx] = useState(0);
  const [exportTab, setExportTab] = useState(0);

  useEffect(() => {
    if (lesson >= 0) setChapter(LESSON_TO_CHAPTER[lesson] ?? 0);
  }, [lesson]);

  const ink = SWISS_INKS[inkIdx];
  const paper = inverted ? "#161618" : kelvinToPaperHex(temp);
  const fg = inverted ? "#F4F4F5" : ink.hex;
  const ratio = wcagContrast(fg, paper);
  const lc = apcaContrast(fg, paper);
  const animRatio = useAnimatedNumber(ratio, 220);
  const animTemp = Math.round(useAnimatedNumber(temp, 180));
  const ramp = useMemo(() => generateTonalRamp(ink.hex), [ink.hex]);
  const cvdMode: CvdMode = CVD_MODES[cvdIdx].id;

  const inspectBg = SURFACES[surfaceIdx].hex;
  const inspectRatio = wcagContrast(ink.hex, inspectBg);
  const inspectLc = apcaContrast(ink.hex, inspectBg);

  function onDiscDown(e: React.PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      ox: e.clientX - offset.x,
      oy: e.clientY - offset.y,
    };
  }
  function onDiscMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragRef.current.active) return;
    setOffset({
      x: Math.max(-72, Math.min(72, Math.round(e.clientX - dragRef.current.ox))),
      y: Math.max(-44, Math.min(44, Math.round(e.clientY - dragRef.current.oy))),
    });
    onStudy?.(0);
  }
  function onDiscUp() {
    dragRef.current.active = false;
  }

  const cssToken = `:root {
  --ink-accent: ${ink.hex}; /* ${ink.name} */
  --paper-bg: ${kelvinToPaperHex(temp)}; /* ${temp}K */
  --ink-on-paper: ${ink.hex}; /* WCAG ${wcagContrast(ink.hex, kelvinToPaperHex(temp)).toFixed(2)}:1 · APCA Lc ${apcaContrast(ink.hex, kelvinToPaperHex(temp))} */
  ${ramp.map((r) => `--accent-${r.stop}: ${r.hex};`).join("\n  ")}
}
[data-theme="dark"] {
  --paper-bg: #161618;
  --ink-accent: ${ramp[2].hex};
}`;

  const promptText = `请基于以下瑞士印刷色彩系统配置界面主题：
1. 主强调墨色：${ink.name}（${ink.hex}），浅色纸面色温 ${temp}K（${kelvinToPaperHex(temp)}）；
2. 当前对比度：WCAG ${ratio.toFixed(2)}:1，APCA Lc ${lc}；
3. 严禁仅靠红绿颜色区分状态，所有错误/成功/警告提示必须同时具备形状图标与清晰文案；
4. 渐变过渡优先使用 oklch 插值避免 sRGB 中段发灰。`;

  const isAllFlow = lesson < 0;
  useChapterScrollSpy(isAllFlow, "co", CHAPTERS.length, setChapter);

  return (
    <section className="color-studio">
      <nav className="co-chapters" aria-label="色彩章节">
        {CHAPTERS.map((c, i) => (
          <button
            key={c.no}
            type="button"
            className="co-pill"
            aria-pressed={chapter === i}
            onClick={() => {
              setChapter(i);
              if (isAllFlow) scrollToTopicChapter("co", i);
            }}
          >
            <small>{c.no}</small>
            <span>{c.label}</span>
          </button>
        ))}
      </nav>

      {(isAllFlow || chapter === 0) && (
        <section id={isAllFlow ? "co-ch-0" : undefined} data-chapter={0} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[0].no} title={CHAPTERS[0].label} summary={CHAPTERS[0].summary} />}
          <div className="co-body">
          <div
            className="co-overprint-stage"
            style={{ background: paper, color: inverted ? "#F4F4F5" : "#18181B" }}
          >
            <div className="co-print-art">
              <div
                className="co-disc is-primary"
                style={{
                  background: ink.hex,
                  transform: `translate(${offset.x}px, ${offset.y}px)`,
                }}
                onPointerDown={onDiscDown}
                onPointerMove={onDiscMove}
                onPointerUp={onDiscUp}
                onPointerCancel={onDiscUp}
                title="拖动红墨圆片感受套印偏移"
                aria-label="拖动红墨圆片模拟套印偏移"
              />
              <div
                className="co-disc is-secondary"
                style={{
                  background: inverted ? "#F4F4F5" : "#18181B",
                  transform: `translate(${-offset.x * 0.4}px, ${-offset.y * 0.4}px)`,
                }}
                aria-hidden
              />
              <span className="co-drag-caption" aria-hidden>
                拖动圆片 · 偏移 ({offset.x}, {offset.y})
              </span>
            </div>

            <div className="co-specimen">
              <small style={{ color: fg }}>{ink.name} · {animTemp}K</small>
              <h2 style={{ color: fg }}>套印与对比度</h2>
              <p style={{ color: inverted ? "#D4D4D8" : "#3F3F46" }}>
                直接拖动左侧墨色圆片模拟印刷机套印偏移，下方实时计算 WCAG 2.1 与 APCA 感知亮度对比度。
              </p>
              <div className="co-badges">
                <strong>{animRatio.toFixed(2)}:1</strong>
                <span className={ratio >= 4.5 ? "is-ok" : "is-warn"}>AA {ratio >= 4.5 ? "✓" : "×"}</span>
                <span className={ratio >= 7 ? "is-ok" : "is-warn"}>AAA {ratio >= 7 ? "✓" : "×"}</span>
                <span className="is-lc">Lc {lc}</span>
              </div>
            </div>
          </div>

          <div className="co-row">
            <Segments
              label="印刷色票"
              value={inkIdx}
              set={(i) => {
                setInkIdx(i);
                onStudy?.(0);
              }}
              options={SWISS_INKS.map((s) => s.name.slice(0, 2) + "·" + s.name.slice(-1))}
            />
            <div className="co-btn-group">
              <button type="button" className="co-btn" onClick={() => setOffset({ x: 0, y: 0 })}>
                归零套准
              </button>
              <button type="button" className="co-btn" aria-pressed={inverted} onClick={() => setInverted((v) => !v)}>
                {inverted ? "切回浅色纸" : "暗房反转"}
              </button>
            </div>
          </div>

          <div className="co-slider-row">
            <span>纸面色温</span>
            <Track label="纸面色温" min={2700} max={7500} step={100} value={temp} set={(v) => setTemp(v)} />
            <output>{animTemp}K</output>
          </div>
          </div>
        </section>
      )}

      {(isAllFlow || chapter === 1) && (
        <section id={isAllFlow ? "co-ch-1" : undefined} data-chapter={1} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[1].no} title={CHAPTERS[1].label} summary={CHAPTERS[1].summary} />}
          <div className="co-body">
          <div className="co-matrix-wrap">
            <table className="co-matrix">
              <thead>
                <tr>
                  <th>墨色 / 纸面</th>
                  {SURFACES.map((sf) => (
                    <th key={sf.name}>{sf.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {SWISS_INKS.map((item, ri) => (
                  <tr key={item.id}>
                    <td>
                      <span className="co-swatch-dot" style={{ background: item.hex }} />
                      {item.name}
                    </td>
                    {SURFACES.map((sf, ci) => {
                      const r = wcagContrast(item.hex, sf.hex);
                      const active = ri === inkIdx && ci === surfaceIdx;
                      return (
                        <td key={sf.name}>
                          <button
                            type="button"
                            className={"co-cell" + (active ? " is-on" : "")}
                            style={{ background: sf.hex, color: item.hex }}
                            onClick={() => {
                              setInkIdx(ri);
                              setSurfaceIdx(ci);
                              onStudy?.(2);
                            }}
                          >
                            <b>Aa</b>
                            <span>{r.toFixed(1)}</span>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="co-inspect-card" style={{ background: inspectBg, color: ink.hex }}>
            <div className="co-inspect-meta">
              <span>{ink.name} on {SURFACES[surfaceIdx].name}</span>
              <small>WCAG {inspectRatio.toFixed(2)}:1 · APCA Lc {inspectLc}</small>
            </div>
            <div className="co-inspect-sizes">
              <span style={{ fontSize: "12px" }}>12px 注脚文字</span>
              <span style={{ fontSize: "14px" }}>14px 正文可读性</span>
              <span style={{ fontSize: "18px", fontWeight: 600 }}>18px 小节标题</span>
              <span style={{ fontSize: "26px", fontWeight: 700 }}>26px 展板标题</span>
            </div>
          </div>
          </div>
        </section>
      )}

      {(isAllFlow || chapter === 2) && (
        <section id={isAllFlow ? "co-ch-2" : undefined} data-chapter={2} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[2].no} title={CHAPTERS[2].label} summary={CHAPTERS[2].summary} />}
          <div className="co-body">
          <div className="co-row">
            <Segments
              label="色觉模拟"
              value={cvdIdx}
              set={(i) => {
                setCvdIdx(i);
                onStudy?.(3);
              }}
              options={CVD_MODES.map((m) => m.name)}
            />
          </div>

          <div className="co-cvd-grid">
            <div className="co-card">
              <small>✕ 仅靠颜色编码</small>
              <div className="co-status-list">
                <div><i style={{ background: simulateCvd("#E0311F", cvdMode) }} />服务器状态</div>
                <div><i style={{ background: simulateCvd("#15803D", cvdMode) }} />数据库同步</div>
                <div><i style={{ background: simulateCvd("#B45309", cvdMode) }} />缓存队列</div>
              </div>
              <p className="co-note">在红绿色盲或单色打印下，三个圆点几乎无法区分状态。</p>
            </div>

            <div className="co-card">
              <small>✓ 色 + 形 + 文三重编码</small>
              <div className="co-status-list">
                <div>
                  <span className="co-shape" style={{ background: simulateCvd("#E0311F", cvdMode) }}>×</span>
                  <b>服务器异常</b>
                </div>
                <div>
                  <span className="co-shape" style={{ background: simulateCvd("#15803D", cvdMode) }}>✓</span>
                  <b>数据库正常</b>
                </div>
                <div>
                  <span className="co-shape" style={{ background: simulateCvd("#B45309", cvdMode) }}>!</span>
                  <b>缓存延迟</b>
                </div>
              </div>
              <p className="co-note">即使在单色灰度下，依然能零犹豫识别每项状态。</p>
            </div>
          </div>
          </div>
        </section>
      )}

      {(isAllFlow || chapter === 3) && (
        <section id={isAllFlow ? "co-ch-3" : undefined} data-chapter={3} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[3].no} title={CHAPTERS[3].label} summary={CHAPTERS[3].summary} />}
          <div className="co-body">
          <div className="co-ramp">
            {ramp.map((r) => (
              <div
                key={r.stop}
                className="co-ramp-chip"
                style={{
                  background: r.hex,
                  color: wcagContrast("#FFFFFF", r.hex) >= 4.5 ? "#FFFFFF" : "#18181B",
                }}
              >
                <small>{r.stop}</small>
                <b>{r.hex}</b>
              </div>
            ))}
          </div>

          <div className="co-card">
            <div className="co-card-head">
              <span>sRGB 线性插值 vs OKLCH 感知均匀插值</span>
              <small>留意中段灰暗度</small>
            </div>
            <div className="co-grad-box">
              <span>in srgb</span>
              <div className="co-grad" style={{ background: `linear-gradient(in srgb to right, ${ink.hex}, #1D4ED8)` }} />
            </div>
            <div className="co-grad-box">
              <span>in oklch</span>
              <div className="co-grad" style={{ background: `linear-gradient(in oklch to right, ${ink.hex}, #1D4ED8)` }} />
            </div>
          </div>
          </div>
        </section>
      )}

      {(isAllFlow || chapter === 4) && (
        <section id={isAllFlow ? "co-ch-4" : undefined} data-chapter={4} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[4].no} title={CHAPTERS[4].label} summary={CHAPTERS[4].summary} />}
          <div className="co-body">
          <div className="co-card">
            <div className="co-row">
              <Segments
                label="导出格式"
                value={exportTab}
                set={setExportTab}
                options={["CSS 色票 Tokens", "AI 复刻 Prompt"]}
              />
              <CopySource
                source={exportTab === 0 ? cssToken : promptText}
                label={exportTab === 0 ? "复制 CSS" : "复制 Prompt"}
              />
            </div>
            <pre className="co-pre" tabIndex={0}>
              {exportTab === 0 ? cssToken : promptText}
            </pre>
          </div>
          </div>
        </section>
      )}

      <div className="co-telemetry">
        <div><small>当前墨色</small><b>{ink.hex}</b></div>
        <div><small>纸面底色</small><b>{paper}</b></div>
        <div><small>WCAG 对比</small><b>{animRatio.toFixed(2)}:1</b></div>
        <div><small>APCA 感知</small><b>Lc {lc}</b></div>
      </div>
    </section>
  );
}
