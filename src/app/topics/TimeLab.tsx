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
  DURATION_BANDS,
  computeStaggerDelays,
  formatRelativeTime,
  sbbSecondAngle,
  secondHandAngle,
  type ClockMode,
  type StaggerCurve,
} from "./time-rhythm";
import "./TimeLab.css";

const CHAPTERS = [
  {
    no: "01",
    label: "瑞士车站钟",
    summary: "SBB 秒针在 58.5 秒走完一圈并驻留 1.5 秒等待整分脉冲，用停顿制造机械确定感。",
  },
  {
    no: "02",
    label: "翻页月历",
    summary: "切换月份触发透视翻页，点击日期盖红章并联动汇总专注时长。",
  },
  {
    no: "03",
    label: "错峰编排",
    summary: "给列表入场延迟设置 maxTotalMs 封顶上限，避免长列表让用户等得焦躁。",
  },
  {
    no: "04",
    label: "时长阶梯",
    summary: "同一起点对比 60ms 闪切、260ms 利落与 900ms 拖沓，并演示相对时间排版。",
  },
  {
    no: "05",
    label: "节律交付",
    summary: "统一微反馈、常规切换、展开转场与宏观叙事四档时长常量，一键导出。",
  },
] as const;

const LESSON_TO_CHAPTER = [0, 0, 1, 2, 3, 4];

const MONTHS = [
  { name: "十月", en: "OCT", days: 31, marked: [4, 12, 19] },
  { name: "十一月", en: "NOV", days: 30, marked: [2, 9, 15, 24] },
  { name: "十二月", en: "DEC", days: 31, marked: [5, 11, 18, 25] },
];

const CURVES: { id: StaggerCurve; name: string }[] = [
  { id: "linear", name: "线性递进" },
  { id: "ease-out", name: "渐快收束" },
  { id: "center", name: "中心扩散" },
];

export default function TimeLab({
  lesson = -1,
  reducedMotion = false,
  onStudy,
}: ExampleProps) {
  const [chapter, setChapter] = useState(
    lesson >= 0 ? (LESSON_TO_CHAPTER[lesson] ?? 0) : 0,
  );
  const [speedIdx, setSpeedIdx] = useState(1); // 0: 0.25x, 1: 1x, 2: 4x
  const speed = [0.25, 1, 4][speedIdx];

  // Ch1: SBB clock
  const [clockModeIdx, setClockModeIdx] = useState(0);
  const clockMode: ClockMode = (["sbb", "sweep", "quartz"] as const)[clockModeIdx];
  const [elapsed, setElapsed] = useState(52.0);
  const [minutes, setMinutes] = useState(14);
  const prevElapsedRef = useRef(52.0);

  // Ch2: Flip calendar
  const [mIdx, setMIdx] = useState(2);
  const [flipping, setFlipping] = useState(false);
  const [stamped, setStamped] = useState<number[]>(MONTHS[2].marked);

  // Ch3: Stagger studio
  const [stepMs, setStepMs] = useState(44);
  const [capMs, setCapMs] = useState(320);
  const [curveIdx, setCurveIdx] = useState(1);
  const [replayOn, setReplayOn] = useState(true);

  // Ch4: Duration race
  const [raceOn, setRaceOn] = useState(false);

  // Ch5: Export
  const [exportTab, setExportTab] = useState(0);

  useEffect(() => {
    if (lesson >= 0) setChapter(LESSON_TO_CHAPTER[lesson] ?? 0);
  }, [lesson]);

  useEffect(() => {
    if (reducedMotion || chapter !== 0) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.08, (now - last) / 1000) * speed;
      last = now;
      setElapsed((prev) => {
        const next = (prev + dt) % 60;
        if (next < prevElapsedRef.current) {
          setMinutes((m) => (m + 1) % 60);
        }
        prevElapsedRef.current = next;
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [chapter, reducedMotion, speed]);

  const secDeg = secondHandAngle(elapsed, clockMode);
  const minDeg = ((minutes % 60) / 60) * 360;
  const hourDeg = ((10 + (minutes % 60) / 60) / 12) * 360;
  const isDwelling = clockMode === "sbb" && elapsed >= 58.5;

  const phasePts = useMemo(() => {
    const pts: string[] = [];
    for (let s = 0; s <= 60; s += 0.5) {
      const deg = clockMode === "sbb" ? sbbSecondAngle(s, 1.5) : clockMode === "quartz" ? Math.floor(s) * 6 : (s / 60) * 360;
      const x = 14 + (s / 60) * 252;
      const y = 114 - (deg / 360) * 90;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  }, [clockMode]);

  const m = MONTHS[mIdx];
  const focusHours = stamped.length * 1.5;
  const animHours = useAnimatedNumber(focusHours, 240);

  function switchMonth(nextIdx: number) {
    if (nextIdx === mIdx) return;
    setFlipping(true);
    onStudy?.(1);
    window.setTimeout(() => {
      setMIdx(nextIdx);
      setStamped(MONTHS[nextIdx].marked);
      setFlipping(false);
    }, 180);
  }

  function toggleDay(d: number) {
    setStamped((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]));
    onStudy?.(1);
  }

  const delays = useMemo(
    () => computeStaggerDelays(8, stepMs, CURVES[curveIdx].id, capMs),
    [stepMs, capMs, curveIdx],
  );
  const maxDelay = Math.max(...delays, 0);

  function replayStagger() {
    setReplayOn(false);
    window.setTimeout(() => setReplayOn(true), 60);
    onStudy?.(2);
  }

  const tsToken = `export const motionRhythm = {
  durationMicro: 120,
  durationUI: 240,
  durationPanel: 360,
  durationStory: 540,
  staggerStep: ${stepMs},
  staggerCap: ${capMs},
  staggerCurve: "${CURVES[curveIdx].id}",
  sbbDwellSec: 1.5,
} as const;`;

  const promptText = `请基于以下瑞士动效时间节律系统设计过渡动画：
1. 四级时长阶梯：微反馈 120ms / 常规切换 240ms / 展开转场 360ms / 宏观叙事 540ms；
2. 列表错峰编排：步进 ${stepMs}ms，曲线 ${CURVES[curveIdx].name}（${CURVES[curveIdx].id}），总延迟封顶 ${capMs}ms，防止长列表拖沓；
3. 车站钟驻留节奏：运动完成后给予短暂停顿确认，再触发下一步状态跳转；
4. 列表时间文案统一使用相对时间（如「4 分钟前」），完整时间戳放入 title 提示。`;

  const isAllFlow = lesson < 0;
  useChapterScrollSpy(isAllFlow, "tm", CHAPTERS.length, setChapter);

  return (
    <section className="time-studio">
      <nav className="tm-chapters" aria-label="时间章节">
        {CHAPTERS.map((c, i) => (
          <button
            key={c.no}
            type="button"
            className="tm-pill"
            aria-pressed={chapter === i}
            onClick={() => {
              setChapter(i);
              if (isAllFlow) scrollToTopicChapter("tm", i);
            }}
          >
            <small>{c.no}</small>
            <span>{c.label}</span>
          </button>
        ))}
      </nav>

      <div className="tm-row">
        <Segments
          label="时间流速"
          value={speedIdx}
          set={setSpeedIdx}
          options={["0.25× 慢放", "1× 实时", "4× 快进"]}
        />
        {(isAllFlow || chapter === 0) && (
          <button
            type="button"
            className="tm-btn is-hot"
            onClick={() => {
              prevElapsedRef.current = 57.0;
              setElapsed(57.0);
              onStudy?.(0);
            }}
          >
            快进至 57s 观察驻留 →
          </button>
        )}
      </div>

      {(isAllFlow || chapter === 0) && (
        <section id={isAllFlow ? "tm-ch-0" : undefined} data-chapter={0} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[0].no} title={CHAPTERS[0].label} summary={CHAPTERS[0].summary} />}
          <div className="tm-body tm-clock-grid">
          <div className="tm-clock-card">
            <svg viewBox="0 0 120 120" className="tm-clock-svg" aria-label="瑞士车站钟">
              <circle cx="60" cy="60" r="56" fill="var(--bg-canvas)" stroke="currentColor" strokeWidth="3.5" />
              {Array.from({ length: 12 }, (_, i) => (
                <line
                  key={i}
                  x1="60"
                  y1="10"
                  x2="60"
                  y2={i % 3 === 0 ? "21" : "17"}
                  stroke="currentColor"
                  strokeWidth={i % 3 === 0 ? "3.4" : "1.8"}
                  transform={`rotate(${i * 30} 60 60)`}
                />
              ))}
              <line x1="60" y1="68" x2="60" y2="34" stroke="currentColor" strokeWidth="4.2" transform={`rotate(${hourDeg} 60 60)`} />
              <line
                x1="60"
                y1="72"
                x2="60"
                y2="18"
                stroke="currentColor"
                strokeWidth="3"
                style={{
                  transformOrigin: "60px 60px",
                  transform: `rotate(${minDeg}deg)`,
                  transition: "transform 280ms cubic-bezier(.34,1.35,.64,1)",
                }}
              />
              <g style={{ transformOrigin: "60px 60px", transform: `rotate(${secDeg}deg)` }}>
                <line x1="60" y1="74" x2="60" y2="20" stroke="#E0311F" strokeWidth="1.7" />
                <circle cx="60" cy="21" r="4.4" fill="#E0311F" />
              </g>
              <circle cx="60" cy="60" r="2.8" fill="#E0311F" />
            </svg>
            <Segments
              label="走时模式"
              value={clockModeIdx}
              set={(i) => {
                setClockModeIdx(i);
                onStudy?.(0);
              }}
              options={["58.5s 驻留", "连续扫秒", "石英跳秒"]}
            />
          </div>

          <div className="tm-card">
            <div className="tm-card-head">
              <span>60 秒角度-时间相位图</span>
              <small>{isDwelling ? "驻留等待整分跳格" : `${elapsed.toFixed(1)}s`}</small>
            </div>
            <svg viewBox="0 0 280 130" className="tm-svg" aria-label="秒针相位图">
              <line x1="14" y1="114" x2="266" y2="114" className="tm-axis" />
              <line x1="14" y1="24" x2="266" y2="24" className="tm-bound" />
              <polyline points={phasePts} fill="none" className="tm-curve" />
              <circle
                cx={14 + (elapsed / 60) * 252}
                cy={114 - ((secDeg % 361) / 360) * 90}
                r="5"
                fill="var(--hot)"
              />
            </svg>
            <p className="tm-note">
              瑞士铁路钟（SBB）秒针在 58.5 秒走完一圈，顶部驻留 1.5 秒待整分脉冲抵达后再驱动分针轻弹一格。
            </p>
          </div>
          </div>
        </section>
      )}

      {(isAllFlow || chapter === 1) && (
        <section id={isAllFlow ? "tm-ch-1" : undefined} data-chapter={1} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[1].no} title={CHAPTERS[1].label} summary={CHAPTERS[1].summary} />}
          <div className="tm-body">
          <div className="tm-card">
            <div className="tm-row">
              <div>
                <small className="tm-mono">{m.en} · 2026</small>
                <h3 className="tm-cal-title">{m.name}</h3>
              </div>
              <div className="tm-btn-group">
                {MONTHS.map((item, i) => (
                  <button
                    key={item.en}
                    type="button"
                    className="tm-btn"
                    aria-pressed={mIdx === i}
                    onClick={() => switchMonth(i)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            <div className={"tm-cal-grid" + (flipping ? " is-flip" : "")}>
              {Array.from({ length: m.days }, (_, i) => {
                const d = i + 1;
                const on = stamped.includes(d);
                return (
                  <button key={d} type="button" aria-pressed={on} onClick={() => toggleDay(d)}>
                    {d}
                  </button>
                );
              })}
            </div>

            <div className="tm-cal-foot">
              <span>已印章标记 {stamped.length} 天</span>
              <strong>{animHours.toFixed(1)} 小时专注</strong>
            </div>
          </div>
          </div>
        </section>
      )}

      {(isAllFlow || chapter === 2) && (
        <section id={isAllFlow ? "tm-ch-2" : undefined} data-chapter={2} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[2].no} title={CHAPTERS[2].label} summary={CHAPTERS[2].summary} />}
          <div className="tm-body">
          <div className="tm-card">
            <div className="tm-row">
              <span>错峰甘特时间轴（总延迟封顶 {capMs}ms）</span>
              <button type="button" className="tm-btn is-hot" onClick={replayStagger}>
                重播编排 ↻
              </button>
            </div>
            <div className="tm-gantt">
              {delays.map((d, i) => (
                <div key={i} className="tm-gantt-row">
                  <small>0{i + 1}</small>
                  <div className="tm-gantt-track">
                    <i
                      style={{
                        marginLeft: `${(d / Math.max(400, capMs)) * 62}%`,
                        width: "30%",
                        opacity: replayOn ? 1 : 0.15,
                        transform: replayOn ? "translateX(0)" : "translateX(-14px)",
                        transition: `opacity 260ms ease ${d}ms, transform 300ms var(--glide) ${d}ms`,
                      }}
                    />
                  </div>
                  <output>{d}ms</output>
                </div>
              ))}
            </div>
          </div>

          <div className="tm-row">
            <Segments label="错峰曲线" value={curveIdx} set={setCurveIdx} options={CURVES.map((c) => c.name)} />
          </div>

          <div className="tm-slider-pair">
            <div className="tm-slider-row">
              <span>步进延迟</span>
              <Track label="步进延迟" min={10} max={80} step={2} value={stepMs} set={(v) => setStepMs(v)} />
              <output>{stepMs}ms</output>
            </div>
            <div className="tm-slider-row">
              <span>封顶总长</span>
              <Track label="封顶总长" min={120} max={600} step={20} value={capMs} set={(v) => setCapMs(v)} />
              <output>{capMs}ms</output>
            </div>
          </div>
          </div>
        </section>
      )}

      {(isAllFlow || chapter === 3) && (
        <section id={isAllFlow ? "tm-ch-3" : undefined} data-chapter={3} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[3].no} title={CHAPTERS[3].label} summary={CHAPTERS[3].summary} />}
          <div className="tm-body">
          <div className="tm-card">
            <div className="tm-row">
              <span>三轨时长对照赛</span>
              <button type="button" className="tm-btn is-hot" onClick={() => { setRaceOn((v) => !v); onStudy?.(3); }}>
                发射对照 →
              </button>
            </div>
            <div className="tm-race">
              {[
                { label: "60ms · 过快闪切（易漏看）", ms: 60, cls: "is-bad" },
                { label: "260ms · 黄金区间（利落自然）", ms: 260, cls: "is-good" },
                { label: "900ms · 过慢拖沓（打断操作）", ms: 900, cls: "is-bad" },
              ].map((lane) => (
                <div key={lane.ms} className="tm-race-row">
                  <small>{lane.label}</small>
                  <div className="tm-race-rail">
                    <span
                      className={lane.cls}
                      style={{
                        transform: raceOn ? "translateX(260px)" : "translateX(0px)",
                        transition: `transform ${Math.round(lane.ms / speed)}ms var(--glide)`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="tm-rel-grid">
            <div className="tm-card">
              <small>✕ 原始时间戳占位</small>
              <p className="tm-mono">2026-12-25 03:32:18</p>
              <p className="tm-mono">2026-12-24 23:14:09</p>
            </div>
            <div className="tm-card">
              <small>✓ 相对时间（完整时间放 title）</small>
              <p title="2026-12-25 03:32:18">{formatRelativeTime(240)}</p>
              <p title="2026-12-24 23:14:09">{formatRelativeTime(14400)}</p>
            </div>
          </div>
          </div>
        </section>
      )}

      {(isAllFlow || chapter === 4) && (
        <section id={isAllFlow ? "tm-ch-4" : undefined} data-chapter={4} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[4].no} title={CHAPTERS[4].label} summary={CHAPTERS[4].summary} />}
          <div className="tm-body">
          <div className="tm-card">
            <div className="tm-row">
              <Segments
                label="导出格式"
                value={exportTab}
                set={setExportTab}
                options={["TS 节律 Tokens", "AI 复刻 Prompt"]}
              />
              <CopySource
                source={exportTab === 0 ? tsToken : promptText}
                label={exportTab === 0 ? "复制 TS" : "复制 Prompt"}
              />
            </div>
            <pre className="tm-pre" tabIndex={0}>
              {exportTab === 0 ? tsToken : promptText}
            </pre>
          </div>
          <div className="tm-bands">
            {DURATION_BANDS.map((b) => (
              <div key={b.id}>
                <small>{b.name}</small>
                <b>{b.ms}ms</b>
                <span>{b.use}</span>
              </div>
            ))}
          </div>
          </div>
        </section>
      )}

      <div className="tm-telemetry">
        <div><small>当前时间</small><b>10:{String(minutes).padStart(2, "0")}:{String(Math.floor(elapsed)).padStart(2, "0")}</b></div>
        <div><small>秒针角度</small><b>{Math.round(secDeg)}°</b></div>
        <div><small>最大错峰</small><b>{maxDelay}ms</b></div>
        <div><small>状态</small><b>{isDwelling ? "驻留整分" : `${speed}× 流速`}</b></div>
      </div>
    </section>
  );
}
