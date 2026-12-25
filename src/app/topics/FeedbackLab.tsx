"use client";
import { useEffect, useRef, useState } from "react";
import { CopySource, Segments, type ExampleProps } from "./Controls";
import {
  TopicChapterLead,
  scrollToTopicChapter,
  useChapterScrollSpy,
} from "./TopicFlow";
import {
  HOLD_DURATION_MS,
  SUBMIT_STATES,
  nextSubmitPhase,
  resolveAccessibleDuration,
  stepHoldProgress,
  type SubmitPhase,
} from "./feedback-machine";
import "./FeedbackLab.css";

const CHAPTERS = [
  {
    no: "01",
    label: "按钮四态机",
    summary: "集中管理 idle / loading / success / error 转移，并锁定最小宽度杜绝文案变化时的抖动。",
  },
  {
    no: "02",
    label: "通知栈与乐观更新",
    summary: "用户操作瞬间给出乐观反馈，遇网络异常时平滑回滚并弹出可关闭的状态通知。",
  },
  {
    no: "03",
    label: "长按环形确认",
    summary: "高危或仪式感操作用 900ms 环形充能防误触，中途松手以 2.4× 速度平滑回退。",
  },
  {
    no: "04",
    label: "图标变形与骨架",
    summary: "SVG 笔画旋转与 stroke-dashoffset 承接状态语义，等高骨架屏交接杜绝 CLS 跳动。",
  },
  {
    no: "05",
    label: "无障碍与交付",
    summary: "在 Reduced Motion 下自动收起大位移，保留 ≤120ms 的柔化透明度与状态色反馈。",
  },
] as const;

const LESSON_TO_CHAPTER = [0, 1, 3, 2, 0, 4];

export default function FeedbackLab({
  lesson = -1,
  reducedMotion: hostReduced = false,
  onStudy,
}: ExampleProps) {
  const [chapter, setChapter] = useState(
    lesson >= 0 ? (LESSON_TO_CHAPTER[lesson] ?? 0) : 0,
  );
  const [simReduced, setSimReduced] = useState(hostReduced);
  const [slowMo, setSlowMo] = useState(false);

  // Ch1: Button FSM
  const [phase, setPhase] = useState<SubmitPhase>("idle");
  // Ch2: Optimistic list & toast stack
  const [tasks, setTasks] = useState([
    { id: 1, label: "导出瑞士网格 Token", done: false },
    { id: 2, label: "校对深色主题对比度", done: true },
    { id: 3, label: "更新专题预览图", done: false },
  ]);
  const [toasts, setToasts] = useState<{ id: number; text: string }[]>([]);
  const nextToastId = useRef(1);
  // Ch3: Hold ring
  const [hold, setHold] = useState(0);
  const [sealed, setSealed] = useState(false);
  const holdingRef = useRef(false);
  // Ch4: Icon morphs & skeleton
  const [menu, setMenu] = useState(false);
  const [plus, setPlus] = useState(false);
  const [play, setPlay] = useState(false);
  const [copied, setCopied] = useState(false);
  const [skelLoading, setSkelLoading] = useState(false);
  // Ch5: A11y & export
  const [a11yOn, setA11yOn] = useState(true);
  const [exportTab, setExportTab] = useState(0);

  useEffect(() => {
    if (lesson >= 0) setChapter(LESSON_TO_CHAPTER[lesson] ?? 0);
  }, [lesson]);

  const effectiveReduced = simReduced || hostReduced;
  const scale = slowMo ? 3 : 1;
  const uiMs = resolveAccessibleDuration(280, effectiveReduced) * scale;

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setHold((h) => {
        if (sealed) return 1;
        const next = stepHoldProgress(h, holdingRef.current, dt * (slowMo ? 0.35 : 1));
        if (next >= 1 && holdingRef.current) {
          setSealed(true);
          onStudy?.(3);
        }
        return next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [sealed, slowMo, onStudy]);

  function pushToast(text: string) {
    const id = nextToastId.current++;
    setToasts((prev) => [{ id, text }, ...prev].slice(0, 3));
  }

  function runSubmit(shouldFail = false) {
    setPhase((p) => nextSubmitPhase(p, "submit"));
    onStudy?.(shouldFail ? 4 : 0);
    window.setTimeout(() => {
      setPhase((p) => nextSubmitPhase(p, shouldFail ? "fail" : "ok"));
      window.setTimeout(() => setPhase((p) => nextSubmitPhase(p, "reset")), 1500);
    }, 650 * (slowMo ? 1.8 : 1));
  }

  function toggleTask(id: number, failRollback = false) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
    pushToast(failRollback ? "网络异常，即将自动回滚…" : `任务 #${id} 已乐观更新`);
    onStudy?.(1);
    if (failRollback) {
      window.setTimeout(() => {
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
        pushToast(`任务 #${id} 已安全回滚`);
      }, 950);
    }
  }

  const tsToken = `export function resolveAccessibleDuration(normalMs: number, reduced: boolean) {
  return reduced ? Math.min(120, normalMs) : normalMs;
}
export const HOLD_DURATION_MS = ${HOLD_DURATION_MS};`;

  const promptText = `请按以下微反馈与无障碍规范实现组件交互：
1. 按钮四态机（idle / loading / success / error）必须固定 min-width，禁止文案切换引起左右抖动；
2. 列表操作采用乐观更新 + 可撤销通知栈（最多 3 条，失败自动回滚）；
3. 破坏性/关键确认使用 900ms 长按环形充能，松手快速平滑回退；
4. 尊重 prefers-reduced-motion：关闭大位移，保留 ≤120ms 透明度与清晰状态色反馈。`;

  const curMeta = SUBMIT_STATES.find((s) => s.id === phase)!;

  const isAllFlow = lesson < 0;
  useChapterScrollSpy(isAllFlow, "fb", CHAPTERS.length, setChapter);

  return (
    <section
      className="feedback-studio"
      style={{ "--fb-ms": `${uiMs}ms` } as React.CSSProperties}
    >
      <nav className="fb-chapters" aria-label="微反馈章节">
        {CHAPTERS.map((c, i) => (
          <button
            key={c.no}
            type="button"
            className="fb-pill"
            aria-pressed={chapter === i}
            onClick={() => {
              setChapter(i);
              if (isAllFlow) scrollToTopicChapter("fb", i, effectiveReduced);
            }}
          >
            <small>{c.no}</small>
            <span>{c.label}</span>
          </button>
        ))}
      </nav>

      <div className="fb-row">
        <button
          type="button"
          className="fb-chip-btn"
          aria-pressed={simReduced}
          onClick={() => {
            setSimReduced((v) => !v);
            onStudy?.(5);
          }}
        >
          {simReduced ? "已开启 Reduced Motion" : "模拟 Reduced Motion"}
        </button>
        <button
          type="button"
          className="fb-chip-btn"
          aria-pressed={slowMo}
          onClick={() => setSlowMo((v) => !v)}
        >
          {slowMo ? "0.3× 慢速观察中" : "1× 正常速度"}
        </button>
      </div>

      {(isAllFlow || chapter === 0) && (
        <section id={isAllFlow ? "fb-ch-0" : undefined} data-chapter={0} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[0].no} title={CHAPTERS[0].label} summary={CHAPTERS[0].summary} />}
          <div className="fb-body">
          <div className="fb-fsm-card">
            <div className="fb-card-head">
              <span>按钮有限状态机拓扑图</span>
              <small>当前：{curMeta.label}</small>
            </div>
            <svg viewBox="0 0 340 150" className="fb-svg" aria-label="有限状态机拓扑图">
              <line x1="76" y1="74" x2="136" y2="74" className="fb-edge" />
              <line x1="186" y1="68" x2="254" y2="42" className="fb-edge" />
              <line x1="186" y1="80" x2="254" y2="108" className="fb-edge" />
              {SUBMIT_STATES.map((s) => {
                const on = s.id === phase;
                return (
                  <g key={s.id}>
                    <rect
                      x={s.x - 36}
                      y={s.y - 20}
                      width="72"
                      height="40"
                      rx="10"
                      fill={on ? "var(--hot)" : "var(--bg-canvas)"}
                      stroke={on ? "var(--hot)" : "rgba(120,120,128,.35)"}
                      strokeWidth="1.6"
                    />
                    <text
                      x={s.x}
                      y={s.y + 4}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="600"
                      fill={on ? "#fff" : "currentColor"}
                    >
                      {s.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="fb-cmp-grid">
            <div className="fb-card">
              <small>✕ 宽度随文案跳动</small>
              <div className="fb-actions">
                <button type="button" className="fb-submit-bad" onClick={() => runSubmit(false)}>
                  {curMeta.copy}
                </button>
                <span className="fb-neighbor">相邻元素会被挤走</span>
              </div>
            </div>
            <div className="fb-card">
              <small>✓ 固定宽度零抖动</small>
              <div className="fb-actions">
                <button
                  type="button"
                  className={"fb-submit-good is-" + phase}
                  disabled={phase === "loading"}
                  onClick={() => runSubmit(false)}
                >
                  {curMeta.copy}
                </button>
                <button type="button" className="fb-ghost" onClick={() => runSubmit(true)}>
                  模拟失败
                </button>
              </div>
            </div>
          </div>
          </div>
        </section>
      )}

      {(isAllFlow || chapter === 1) && (
        <section id={isAllFlow ? "fb-ch-1" : undefined} data-chapter={1} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[1].no} title={CHAPTERS[1].label} summary={CHAPTERS[1].summary} />}
          <div className="fb-body">
          <div className="fb-card">
            <div className="fb-row">
              <span>乐观更新任务列表</span>
              <button type="button" className="fb-ghost" onClick={() => toggleTask(3, true)}>
                模拟网络失败回滚
              </button>
            </div>
            <div className="fb-tasks">
              {tasks.map((t) => (
                <button key={t.id} type="button" className="fb-task-row" onClick={() => toggleTask(t.id)}>
                  <span className={"fb-check" + (t.done ? " is-done" : "")}>{t.done ? "✓" : ""}</span>
                  <span className={t.done ? "is-strike" : ""}>{t.label}</span>
                  <small>点击切换</small>
                </button>
              ))}
            </div>
          </div>

          <div className="fb-toast-stack">
            {toasts.length === 0 ? (
              <p className="fb-note">点击上方任意任务体验即时乐观反馈与可撤销通知栈。</p>
            ) : (
              toasts.map((t) => (
                <div key={t.id} className="fb-toast-item">
                  <span>{t.text}</span>
                  <button type="button" onClick={() => setToasts((p) => p.filter((x) => x.id !== t.id))}>
                    关闭
                  </button>
                  <i />
                </div>
              ))
            )}
          </div>
          </div>
        </section>
      )}

      {(isAllFlow || chapter === 2) && (
        <section id={isAllFlow ? "fb-ch-2" : undefined} data-chapter={2} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[2].no} title={CHAPTERS[2].label} summary={CHAPTERS[2].summary} />}
          <div className="fb-body">
          <div className="fb-hold-stage">
            <button
              type="button"
              className={"fb-hold-ring-btn" + (sealed ? " is-done" : "")}
              onPointerDown={() => { if (!sealed) holdingRef.current = true; }}
              onPointerUp={() => { holdingRef.current = false; }}
              onPointerLeave={() => { holdingRef.current = false; }}
              onKeyDown={(e) => {
                if ((e.key === " " || e.key === "Enter") && !sealed) {
                  e.preventDefault();
                  holdingRef.current = true;
                }
              }}
              onKeyUp={(e) => {
                if (e.key === " " || e.key === "Enter") holdingRef.current = false;
              }}
              onClick={() => {
                if (sealed) {
                  setSealed(false);
                  setHold(0);
                }
              }}
            >
              <svg viewBox="0 0 80 80" aria-hidden>
                <circle cx="40" cy="40" r="34" fill="none" stroke="currentColor" opacity=".16" strokeWidth="5" />
                <circle
                  cx="40"
                  cy="40"
                  r="34"
                  fill="none"
                  stroke="#E0311F"
                  strokeWidth="5"
                  strokeLinecap="round"
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset={1 - hold}
                  transform="rotate(-90 40 40)"
                />
              </svg>
              <span>{sealed ? "已确认" : `${Math.round(hold * 100)}%`}</span>
            </button>
            <p className="fb-note">
              支持指针按住或键盘 <code>Space / Enter</code> 长按 900ms 确认；中途松手会平滑快速回退，点击已完成圆环可重置。
            </p>
          </div>
          </div>
        </section>
      )}

      {(isAllFlow || chapter === 3) && (
        <section id={isAllFlow ? "fb-ch-3" : undefined} data-chapter={3} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[3].no} title={CHAPTERS[3].label} summary={CHAPTERS[3].summary} />}
          <div className="fb-body">
          <div className="fb-icons-grid">
            <button type="button" className="fb-ic" onClick={() => { setMenu((v) => !v); onStudy?.(2); }}>
              <svg viewBox="0 0 40 40" width="44" height="44">
                <line x1="8" y1="20" x2="32" y2="20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" style={{ transformOrigin: "20px 20px", transition: `transform var(--fb-ms) var(--glide)`, transform: menu ? "rotate(45deg)" : "translateY(-7px)" }} />
                <line x1="8" y1="20" x2="32" y2="20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" style={{ transformOrigin: "20px 20px", transition: `transform var(--fb-ms) var(--glide)`, transform: menu ? "rotate(-45deg)" : "translateY(7px)" }} />
              </svg>
              <span>菜单 ↔ 关闭</span>
            </button>

            <button type="button" className="fb-ic" onClick={() => setPlus((v) => !v)}>
              <svg viewBox="0 0 40 40" width="44" height="44">
                <line x1="10" y1="20" x2="30" y2="20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                <line x1="20" y1="10" x2="20" y2="30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" style={{ transformOrigin: "20px 20px", transition: `transform var(--fb-ms) var(--glide), opacity var(--fb-ms) ease`, transform: plus ? "rotate(90deg) scaleY(0)" : "none", opacity: plus ? 0 : 1 }} />
              </svg>
              <span>加号 ↔ 减号</span>
            </button>

            <button type="button" className="fb-ic" onClick={() => setPlay((v) => !v)}>
              <svg viewBox="0 0 40 40" width="44" height="44">
                <g style={{ transformOrigin: "20px 20px", transition: `transform var(--fb-ms) var(--glide), opacity var(--fb-ms) ease`, transform: play ? "scale(1)" : "scale(.4)", opacity: play ? 1 : 0 }}>
                  <rect x="11" y="10" width="6" height="20" rx="2" fill="var(--hot)" />
                  <rect x="23" y="10" width="6" height="20" rx="2" fill="var(--hot)" />
                </g>
                <polygon points="13,9 32,20 13,31" fill="currentColor" style={{ transformOrigin: "20px 20px", transition: `transform var(--fb-ms) var(--glide), opacity var(--fb-ms) ease`, transform: play ? "scale(.4)" : "scale(1)", opacity: play ? 0 : 1 }} />
              </svg>
              <span>播放 ↔ 暂停</span>
            </button>

            <button type="button" className="fb-ic" onClick={() => setCopied((v) => !v)}>
              <svg viewBox="0 0 40 40" width="44" height="44">
                <g style={{ transition: `opacity var(--fb-ms) ease`, opacity: copied ? 0 : 1 }}>
                  <rect x="14" y="14" width="16" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="2.6" />
                  <rect x="9" y="8" width="16" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="2.6" opacity=".45" />
                </g>
                <path
                  d="M9 21 L17 29 L32 12"
                  fill="none"
                  stroke="#15803D"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset={copied ? 0 : 1}
                  style={{ transition: `stroke-dashoffset var(--fb-ms) var(--glide)` }}
                />
              </svg>
              <span>复制 ↔ 对勾</span>
            </button>
          </div>

          <div className="fb-card">
            <div className="fb-row">
              <span>等高骨架屏交接（零 CLS）</span>
              <button
                type="button"
                className="fb-ghost"
                onClick={() => {
                  setSkelLoading(true);
                  window.setTimeout(() => setSkelLoading(false), 850);
                }}
              >
                重播加载交接
              </button>
            </div>
            <div className="fb-skel-box">
              {skelLoading ? (
                <div className="fb-skel" aria-hidden>
                  <span className="w70" />
                  <span className="w100" />
                  <span className="w55" />
                </div>
              ) : (
                <div className="fb-real">
                  <strong>排版校样已完成</strong>
                  <p>骨架占位与真实内容共享固定最小高度，加载完成淡入无跳动。</p>
                </div>
              )}
            </div>
          </div>
          </div>
        </section>
      )}

      {(isAllFlow || chapter === 4) && (
        <section id={isAllFlow ? "fb-ch-4" : undefined} data-chapter={4} className={isAllFlow ? "topic-flow-chapter" : undefined}>
          {isAllFlow && <TopicChapterLead no={CHAPTERS[4].no} title={CHAPTERS[4].label} summary={CHAPTERS[4].summary} />}
          <div className="fb-body">
          <div className="fb-cmp-grid">
            <div className="fb-card">
              <small>常规动态（位移 + 弹性）</small>
              <div className="fb-a11y-track">
                <span className={"fb-a11y-orb" + (a11yOn ? " is-on" : "") + (effectiveReduced ? " is-calm" : "")} />
              </div>
            </div>
            <div className="fb-card">
              <small>Reduced Motion（原地柔化淡变）</small>
              <div className="fb-a11y-track">
                <span className={"fb-a11y-orb is-calm" + (a11yOn ? " is-on" : "")} />
              </div>
            </div>
          </div>

          <div className="fb-row">
            <button type="button" className="fb-chip-btn is-hot" onClick={() => setA11yOn((v) => !v)}>
              切换对比状态 →
            </button>
            <span className="fb-note">当前左侧轨道跟随顶部 Reduced Motion 开关实时降级。</span>
          </div>

          <div className="fb-card">
            <div className="fb-row">
              <Segments
                label="导出格式"
                value={exportTab}
                set={setExportTab}
                options={["TS 工具函数", "AI 复刻 Prompt"]}
              />
              <CopySource
                source={exportTab === 0 ? tsToken : promptText}
                label={exportTab === 0 ? "复制 TS" : "复制 Prompt"}
              />
            </div>
            <pre className="fb-pre" tabIndex={0}>
              {exportTab === 0 ? tsToken : promptText}
            </pre>
          </div>
          </div>
        </section>
      )}

      <div className="fb-telemetry">
        <div><small>按钮状态</small><b>{curMeta.label}</b></div>
        <div><small>长按进度</small><b>{Math.round(hold * 100)}%</b></div>
        <div><small>动效时长</small><b>{uiMs}ms</b></div>
        <div><small>无障碍模式</small><b>{effectiveReduced ? "Reduced" : "标准"}</b></div>
      </div>
    </section>
  );
}
