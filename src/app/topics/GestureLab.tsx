"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CopySource, Segments, Track, type ExampleProps } from "./Controls";
import {
  TopicChapterLead,
  scrollToTopicChapter,
  useChapterScrollSpy,
} from "./TopicFlow";
import {
  PHYSICS_PRESETS,
  VelocityTracker,
  computeZeta,
  describeDamping,
  detectAxisLock,
  hardClamp,
  linearClamp,
  nearestDetent,
  projectPosition,
  rubberBand,
  sampleImpulseCurve,
  stepSpring,
  type SpringConfig,
} from "./gesture-physics";
import "./GestureLab.css";

type Telemetry = {
  offset: string;
  velocity: number;
  state: string;
};

type ChapterProps = {
  cfg: SpringConfig;
  decel: number;
  slowMo: boolean;
  reducedMotion: boolean;
  onTelemetry: (t: Telemetry) => void;
  onStudy?: (index: number) => void;
};

const CHAPTERS = [
  {
    no: "01",
    label: "橡皮筋阻尼",
    summary: "超过安全边界后用 iOS 渐近公式衰减增益，越拉越沉而不生硬卡死，松手后自然回弹。",
  },
  {
    no: "02",
    label: "抛投投影",
    summary: "根据松手瞬时速度与摩擦系数预测自然停靠点，让快速甩动一次跨越多个挡位。",
  },
  {
    no: "03",
    label: "底部抽屉",
    summary: "背景卡片缩放与遮罩透明度完全由抽屉实时高度驱动，杜绝硬切和状态脱节。",
  },
  {
    no: "04",
    label: "方向锁定与归档",
    summary: "移动超过 8px 按主轴锁定横向操作或纵向滚动，斜向滑动不再误触发列表归档。",
  },
  {
    no: "05",
    label: "画中画与缩放",
    summary: "X/Y 双轴共享速度投影与弹簧积分，飞行中途可随时重新抓取改道，零跳变接管。",
  },
  {
    no: "06",
    label: "参数与交付",
    summary: "实时调节刚度、阻尼与质量，对比真弹簧与线性缓动的响应曲线，一键复制参数。",
  },
] as const;

const LESSON_TO_CHAPTER = [0, 0, 1, 1, 2, 3, 4, 5];

function useSpringRunner(
  cfg: SpringConfig,
  slowMo: boolean,
  reducedMotion: boolean,
) {
  const rafRef = useRef<number | null>(null);
  const cfgRef = useRef(cfg);
  const slowRef = useRef(slowMo);
  const reducedRef = useRef(reducedMotion);
  cfgRef.current = cfg;
  slowRef.current = slowMo;
  reducedRef.current = reducedMotion;

  const stop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => stop, [stop]);

  const animate = useCallback(
    (
      initial: { x: number; v: number },
      target: number,
      onFrame: (x: number, v: number, settled: boolean) => void,
    ) => {
      stop();
      if (reducedRef.current) {
        onFrame(target, 0, true);
        return;
      }
      let state = { x: initial.x, v: initial.v };
      let last = performance.now();
      const tick = (now: number) => {
        const rawDt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
        last = now;
        const dt = rawDt * (slowRef.current ? 0.25 : 1);
        const next = stepSpring(state, target, cfgRef.current, dt);
        state = { x: next.x, v: next.v };
        onFrame(next.x, next.v, next.settled);
        if (!next.settled) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          rafRef.current = null;
        }
      };
      rafRef.current = requestAnimationFrame(tick);
    },
    [stop],
  );

  return { animate, stop };
}

/* =========================================================================
   Chapter 01 — Rubber-Band Resistance & Live Oscilloscope
   ========================================================================= */
const RB_MODELS = ["渐近橡皮筋 (iOS)", "线性衰减 (0.32×)", "硬截断 (Clamp)"];
const RB_LIMIT = 110;
const RB_MAX_RAW = 260;

function applyResistance(raw: number, model: number) {
  if (model === 0) return rubberBand(raw, RB_LIMIT, 220, 0.55);
  if (model === 1) return linearClamp(raw, RB_LIMIT, 0.32);
  return hardClamp(raw, RB_LIMIT);
}

function RubberBandChapter({
  cfg,
  slowMo,
  reducedMotion,
  onTelemetry,
  onStudy,
}: ChapterProps) {
  const [model, setModel] = useState(0);
  const [x, setX] = useState(0);
  const [rawDx, setRawDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [wave, setWave] = useState<number[]>(() => Array(84).fill(0));

  const xRef = useRef(0);
  const vRef = useRef(0);
  const dragRef = useRef({ active: false, originX: 0, startMapped: 0 });
  const tracker = useRef(new VelocityTracker(85));
  const { animate, stop } = useSpringRunner(cfg, slowMo, reducedMotion);

  const pushWave = useCallback((val: number) => {
    setWave((prev) => [...prev.slice(-83), val]);
  }, []);

  const curvePts = useMemo(() => {
    const build = (m: number) => {
      const pts: string[] = [];
      for (let i = -RB_MAX_RAW; i <= RB_MAX_RAW; i += 10) {
        const y = applyResistance(i, m);
        const sx = 120 + (i / RB_MAX_RAW) * 108;
        const sy = 70 - (y / 210) * 56;
        pts.push(`${sx.toFixed(1)},${sy.toFixed(1)}`);
      }
      return pts.join(" ");
    };
    return [build(0), build(1), build(2)];
  }, []);

  const wavePts = useMemo(() => {
    return wave
      .map((val, i) => {
        const sx = (i / Math.max(1, wave.length - 1)) * 240;
        const sy = 70 - (val / 210) * 54;
        return `${sx.toFixed(1)},${sy.toFixed(1)}`;
      })
      .join(" ");
  }, [wave]);

  function onDown(e: React.PointerEvent<HTMLButtonElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    stop();
    tracker.current.reset();
    tracker.current.add(e.clientX, e.clientY);
    dragRef.current = {
      active: true,
      originX: e.clientX - xRef.current,
      startMapped: xRef.current,
    };
    setDragging(true);
    onTelemetry({
      offset: `${Math.round(xRef.current)} px`,
      velocity: 0,
      state: "拖拽捕获中",
    });
  }

  function onMove(e: React.PointerEvent<HTMLButtonElement>) {
    if (!dragRef.current.active) return;
    tracker.current.add(e.clientX, e.clientY);
    const { vx } = tracker.current.velocity();
    const raw = Math.max(-RB_MAX_RAW, Math.min(RB_MAX_RAW, e.clientX - dragRef.current.originX));
    const mapped = applyResistance(raw, model);
    xRef.current = mapped;
    vRef.current = vx;
    setRawDx(raw);
    setX(mapped);
    pushWave(mapped);
    onTelemetry({
      offset: `${Math.round(mapped)} px`,
      velocity: Math.round(vx),
      state: Math.abs(raw) > RB_LIMIT ? "越界阻尼生效" : "自由拖拽",
    });
    onStudy?.(Math.abs(raw) > RB_LIMIT ? 0 : 1);
  }

  function onUp() {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setDragging(false);
    const { vx } = tracker.current.velocity();
    const startX = xRef.current;
    animate({ x: startX, v: vx }, 0, (nx, nv, settled) => {
      xRef.current = nx;
      vRef.current = nv;
      setX(nx);
      setRawDx(settled ? 0 : nx);
      pushWave(nx);
      onTelemetry({
        offset: `${Math.round(nx)} px`,
        velocity: Math.round(nv),
        state: settled ? "已归位静止" : "弹簧回弹中",
      });
    });
  }

  const dotX = 120 + (rawDx / RB_MAX_RAW) * 108;
  const dotY = 70 - (x / 210) * 56;
  const overRatio = Math.max(0, (Math.abs(rawDx) - RB_LIMIT) / (RB_MAX_RAW - RB_LIMIT));

  return (
    <div className="gl-chapter">
      <div className="gl-stage gl-rb-stage">
        <div className="gl-rb-danger is-left" aria-hidden />
        <div className="gl-rb-danger is-right" aria-hidden />
        <div className="gl-rb-bound is-left" aria-hidden>
          <span>−{RB_LIMIT}</span>
        </div>
        <div className="gl-rb-bound is-right" aria-hidden>
          <span>+{RB_LIMIT}</span>
        </div>
        <div className="gl-rb-rail" aria-hidden />
        <button
          type="button"
          className={"gl-puck" + (dragging ? " is-drag" : "")}
          style={{
            transform: `translate3d(${x.toFixed(2)}px, 0, 0) scaleX(${(1 + overRatio * 0.08).toFixed(3)}) scaleY(${(1 - overRatio * 0.06).toFixed(3)})`,
          }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          拖
        </button>
        <p className="gl-stage-hint">
          左右拉过虚线边界，感受三种阻力模型；松手回弹中途可随时再次抓住打断。
        </p>
      </div>

      <div className="gl-row">
        <Segments
          label="阻尼模型"
          value={model}
          set={(i) => {
            setModel(i);
            onStudy?.(0);
          }}
          options={RB_MODELS}
        />
        <button
          type="button"
          className="gl-btn"
          onClick={() => {
            const impulse = xRef.current >= 0 ? -190 : 190;
            animate({ x: xRef.current, v: impulse * 6 }, 0, (nx, nv, settled) => {
              xRef.current = nx;
              vRef.current = nv;
              setX(nx);
              setRawDx(settled ? 0 : nx);
              pushWave(nx);
              onTelemetry({
                offset: `${Math.round(nx)} px`,
                velocity: Math.round(nv),
                state: settled ? "已归位静止" : "脉冲回弹中",
              });
            });
          }}
        >
          施加脉冲
        </button>
      </div>

      <div className="gl-viz-pair">
        <div className="gl-viz-card">
          <div className="gl-viz-head">
            <span>输入 → 输出映射曲线</span>
            <small>
              手指 {Math.round(rawDx)}px → 实际 {Math.round(x)}px
            </small>
          </div>
          <svg viewBox="0 0 240 140" className="gl-svg" aria-label="阻尼映射曲线">
            <line x1="12" y1="70" x2="228" y2="70" className="gl-axis" />
            <line x1="120" y1="10" x2="120" y2="130" className="gl-axis" />
            <line x1={120 - (RB_LIMIT / RB_MAX_RAW) * 108} y1="12" x2={120 - (RB_LIMIT / RB_MAX_RAW) * 108} y2="128" className="gl-bound-line" />
            <line x1={120 + (RB_LIMIT / RB_MAX_RAW) * 108} y1="12" x2={120 + (RB_LIMIT / RB_MAX_RAW) * 108} y2="128" className="gl-bound-line" />
            {curvePts.map((pts, i) => (
              <polyline
                key={i}
                points={pts}
                fill="none"
                className={i === model ? "gl-curve-active" : "gl-curve-ghost"}
              />
            ))}
            <circle cx={dotX} cy={dotY} r="5.5" fill="var(--hot)" />
          </svg>
        </div>

        <div className="gl-viz-card">
          <div className="gl-viz-head">
            <span>实时位移示波器 x(t)</span>
            <small>{slowMo ? "0.25× 慢速采样" : "实时帧采样"}</small>
          </div>
          <svg viewBox="0 0 240 140" className="gl-svg" aria-label="实时位移示波器">
            <line x1="0" y1="70" x2="240" y2="70" className="gl-axis" />
            <polyline points={wavePts} fill="none" className="gl-curve-active" />
            <circle cx="240" cy={70 - (x / 210) * 54} r="4" fill="var(--hot)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   Chapter 02 — Fling Projection & Multi-Detent Rail
   ========================================================================= */
const FLING_LABELS = ["01 概览", "02 列表", "03 看板", "04 时间轴"];
const DECEL_PRESETS = [
  { label: "快停 0.990", value: 0.99 },
  { label: "标准 0.994", value: 0.994 },
  { label: "长滑 0.997", value: 0.997 },
];

function FlingDetentChapter({
  cfg,
  decel,
  slowMo,
  reducedMotion,
  onTelemetry,
  onStudy,
}: ChapterProps) {
  const [decelIdx, setDecelIdx] = useState(
    decel <= 0.991 ? 0 : decel >= 0.996 ? 2 : 1,
  );
  const [span, setSpan] = useState(210);
  const [x, setX] = useState(-70);
  const [ghostX, setGhostX] = useState(-70);
  const [dragging, setDragging] = useState(false);
  const [activeIdx, setActiveIdx] = useState(1);

  const stageRef = useRef<HTMLDivElement>(null);
  const xRef = useRef(-70);
  const vRef = useRef(0);
  const dragRef = useRef({ active: false, originX: 0 });
  const tracker = useRef(new VelocityTracker(85));
  const { animate, stop } = useSpringRunner(cfg, slowMo, reducedMotion);

  const currentDecel = DECEL_PRESETS[decelIdx].value;
  const detents = useMemo(
    () => [-span, -span / 3, span / 3, span],
    [span],
  );

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const nextSpan = Math.max(120, Math.min(250, Math.round(entry.contentRect.width * 0.34)));
      setSpan(nextSpan);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const launchTo = useCallback(
    (targetIdx: number, initialV = vRef.current, label = "惯性吸附中") => {
      const target = detents[targetIdx];
      setActiveIdx(targetIdx);
      setGhostX(target);
      animate({ x: xRef.current, v: initialV }, target, (nx, nv, settled) => {
        xRef.current = nx;
        vRef.current = nv;
        setX(nx);
        onTelemetry({
          offset: `${Math.round(nx)} px`,
          velocity: Math.round(nv),
          state: settled ? `停靠 · ${FLING_LABELS[targetIdx]}` : label,
        });
      });
    },
    [animate, detents, onTelemetry],
  );

  function onDown(e: React.PointerEvent<HTMLButtonElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    stop();
    tracker.current.reset();
    tracker.current.add(e.clientX, e.clientY);
    dragRef.current = { active: true, originX: e.clientX - xRef.current };
    setDragging(true);
    setGhostX(xRef.current);
    onTelemetry({
      offset: `${Math.round(xRef.current)} px`,
      velocity: 0,
      state: "拖拽测量速度中",
    });
  }

  function onMove(e: React.PointerEvent<HTMLButtonElement>) {
    if (!dragRef.current.active) return;
    tracker.current.add(e.clientX, e.clientY);
    const { vx } = tracker.current.velocity();
    const raw = e.clientX - dragRef.current.originX;
    const mapped = rubberBand(raw, span, 200, 0.55);
    const proj = Math.max(-span - 24, Math.min(span + 24, projectPosition(mapped, vx, currentDecel)));
    const target = nearestDetent(proj, detents);
    const tIdx = detents.indexOf(target);

    xRef.current = mapped;
    vRef.current = vx;
    setX(mapped);
    setGhostX(proj);
    setActiveIdx(tIdx);
    onTelemetry({
      offset: `${Math.round(mapped)} px`,
      velocity: Math.round(vx),
      state: `预测落入 ${FLING_LABELS[tIdx]}`,
    });
    onStudy?.(2);
  }

  function onUp() {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setDragging(false);
    const { vx } = tracker.current.velocity();
    const proj = projectPosition(xRef.current, vx, currentDecel);
    const target = nearestDetent(proj, detents);
    const tIdx = detents.indexOf(target);
    launchTo(tIdx, vx, "抛投飞跃吸附中");
    onStudy?.(3);
  }

  return (
    <div className="gl-chapter">
      <div className="gl-stage gl-fling-stage" ref={stageRef}>
        <div className="gl-fling-track" aria-hidden />
        {detents.map((d, i) => (
          <button
            key={FLING_LABELS[i]}
            type="button"
            className={"gl-detent-mark" + (i === activeIdx ? " is-target" : "")}
            style={{ transform: `translateX(${d}px)` }}
            onClick={() => launchTo(i, 0, "点击切换挡位")}
          >
            <i />
            <span>{FLING_LABELS[i]}</span>
          </button>
        ))}

        {dragging && (
          <div
            className="gl-ghost-ring"
            style={{ transform: `translate3d(${ghostX.toFixed(1)}px, 0, 0)` }}
            aria-hidden
          >
            <small>预测</small>
          </div>
        )}

        <button
          type="button"
          className={"gl-puck gl-fling-puck" + (dragging ? " is-drag" : "")}
          style={{ transform: `translate3d(${x.toFixed(2)}px, 0, 0)` }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          甩
        </button>

        <div className="gl-predict-pill">
          {dragging ? `松手将落入：${FLING_LABELS[activeIdx]}` : `当前停靠：${FLING_LABELS[activeIdx]}`}
        </div>
      </div>

      <div className="gl-row">
        <Segments
          label="摩擦减速系数"
          value={decelIdx}
          set={(i) => {
            setDecelIdx(i);
            onStudy?.(2);
          }}
          options={DECEL_PRESETS.map((p) => p.label)}
        />
        <div className="gl-btn-group">
          <button
            type="button"
            className="gl-btn"
            onClick={() => {
              const t = nearestDetent(projectPosition(xRef.current, -1450, currentDecel), detents);
              launchTo(detents.indexOf(t), -1450, "← 猛甩投影中");
            }}
          >
            ← 猛甩
          </button>
          <button
            type="button"
            className="gl-btn"
            onClick={() => {
              const t = Math.min(3, activeIdx + 1);
              launchTo(t, 280, "轻推下一档");
            }}
          >
            轻推
          </button>
          <button
            type="button"
            className="gl-btn is-accent"
            onClick={() => {
              const t = nearestDetent(projectPosition(xRef.current, 1450, currentDecel), detents);
              launchTo(detents.indexOf(t), 1450, "猛甩投影中 →");
            }}
          >
            猛甩 →
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   Chapter 03 — Real Bottom Sheet (3 Detents + Continuous Background Scale)
   ========================================================================= */
const SHEET_DETENTS = [96, 230, 376] as const;
const SHEET_LABELS = ["收起", "半屏", "全屏"];

function BottomSheetChapter({
  cfg,
  decel,
  slowMo,
  reducedMotion,
  onTelemetry,
  onStudy,
}: ChapterProps) {
  const [height, setHeight] = useState(230);
  const [dragging, setDragging] = useState(false);

  const hRef = useRef(230);
  const dragRef = useRef({ active: false, startY: 0, startH: 230 });
  const tracker = useRef(new VelocityTracker(85));
  const { animate, stop } = useSpringRunner(cfg, slowMo, reducedMotion);

  const progress = Math.max(0, Math.min(1, (height - SHEET_DETENTS[0]) / (SHEET_DETENTS[2] - SHEET_DETENTS[0])));
  const bgScale = 1 - progress * 0.06;
  const bgOpacity = progress * 0.34;
  const currentIdx = SHEET_DETENTS.indexOf(
    nearestDetent(height, SHEET_DETENTS) as (typeof SHEET_DETENTS)[number],
  );

  const snapTo = useCallback(
    (idx: number, initialV = 0) => {
      const target = SHEET_DETENTS[idx];
      animate({ x: hRef.current, v: initialV }, target, (nh, nv, settled) => {
        hRef.current = nh;
        setHeight(nh);
        onTelemetry({
          offset: `H ${Math.round(nh)} px`,
          velocity: Math.round(nv),
          state: settled ? `抽屉 · ${SHEET_LABELS[idx]}` : "抽屉弹簧吸附中",
        });
      });
      onStudy?.(4);
    },
    [animate, onStudy, onTelemetry],
  );

  function onDown(e: React.PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    stop();
    tracker.current.reset();
    tracker.current.add(e.clientX, e.clientY);
    dragRef.current = { active: true, startY: e.clientY, startH: hRef.current };
    setDragging(true);
    onTelemetry({
      offset: `H ${Math.round(hRef.current)} px`,
      velocity: 0,
      state: "拖拽抽屉中",
    });
  }

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragRef.current.active) return;
    tracker.current.add(e.clientX, e.clientY);
    const { vy } = tracker.current.velocity();
    const rawH = dragRef.current.startH + (dragRef.current.startY - e.clientY);
    let nextH = rawH;
    if (rawH < SHEET_DETENTS[0]) {
      const over = SHEET_DETENTS[0] - rawH;
      nextH = SHEET_DETENTS[0] - (0.55 * over * 160) / (160 + 0.55 * over);
    } else if (rawH > SHEET_DETENTS[2]) {
      const over = rawH - SHEET_DETENTS[2];
      nextH = SHEET_DETENTS[2] + (0.55 * over * 160) / (160 + 0.55 * over);
    }
    hRef.current = nextH;
    setHeight(nextH);
    onTelemetry({
      offset: `H ${Math.round(nextH)} px`,
      velocity: Math.round(-vy),
      state: rawH !== nextH ? "抽屉越界阻尼" : "抽屉实时跟随",
    });
  }

  function onUp() {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setDragging(false);
    const { vy } = tracker.current.velocity();
    const upwardV = -vy;
    const projected = projectPosition(hRef.current, upwardV, decel);
    const target = nearestDetent(projected, SHEET_DETENTS);
    snapTo(SHEET_DETENTS.indexOf(target as (typeof SHEET_DETENTS)[number]), upwardV);
  }

  return (
    <div className="gl-chapter gl-sheet-layout">
      <div className="gl-phone-frame">
        <div
          className="gl-phone-bg"
          style={{
            transform: `scale(${bgScale.toFixed(4)})`,
            borderRadius: `${Math.round(progress * 18)}px`,
          }}
        >
          <div className="gl-map-grid" aria-hidden />
          <div className="gl-map-badge">
            <small>ZÜRICH · 47.37°N</small>
            <strong>设计博物馆展览</strong>
            <span>背景缩放 {bgScale.toFixed(3)}×</span>
          </div>
          <div className="gl-map-pin" aria-hidden />
        </div>
        <div
          className="gl-phone-scrim"
          style={{ opacity: bgOpacity.toFixed(3) }}
          aria-hidden
        />
        <div
          className={"gl-sheet" + (dragging ? " is-drag" : "")}
          style={{ height: `${height.toFixed(1)}px` }}
        >
          <div
            className="gl-sheet-handle-area"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          >
            <span className="gl-sheet-pill" />
            <div className="gl-sheet-head">
              <strong>瑞士平面设计百年展</strong>
              <span>{SHEET_LABELS[currentIdx]}</span>
            </div>
          </div>
          <div className="gl-sheet-body">
            <div className="gl-kv"><span>展期</span><b>12 月 12 日 — 3 月 8 日</b></div>
            <div className="gl-kv"><span>展厅</span><b>A 馆 2 层 · 主网格厅</b></div>
            <div className="gl-kv"><span>当前高度</span><b>{Math.round(height)} px</b></div>
            <p className="gl-sheet-copy">
              抽屉拉升时，背景画布按高度进度连续微缩至 0.94×，遮罩同步加深。向上猛甩可从收起态直接越级弹出至全屏。
            </p>
            <div className="gl-sheet-tags">
              <span>三档吸附</span>
              <span>越界阻尼</span>
              <span>速度投影</span>
            </div>
          </div>
        </div>
      </div>

      <div className="gl-sheet-aside">
        <h3>三档联动与背景景深</h3>
        <p>
          拖动手机顶部握把体验真实手势：拉过上下极限会触发橡皮筋阻尼，快滑会直接跨档。点击下方按钮触发的是同一套物理弹簧，运动中途可一把抓住打断。
        </p>
        <Segments
          label="抽屉挡位"
          value={currentIdx}
          set={(i) => snapTo(i)}
          options={SHEET_LABELS}
        />
        <div className="gl-spec-list">
          <div><small>收起高度</small><b>96 px</b></div>
          <div><small>半屏高度</small><b>230 px</b></div>
          <div><small>全屏高度</small><b>376 px</b></div>
          <div><small>背景缩放</small><b>{bgScale.toFixed(3)}×</b></div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   Chapter 04 — Axis Lock & Swipe-to-Archive List
   ========================================================================= */
type InboxItem = {
  id: number;
  title: string;
  desc: string;
  time: string;
  pinned: boolean;
  archived: boolean;
};

const INITIAL_ITEMS: InboxItem[] = [
  { id: 1, title: "字阶与基线校对单", desc: "请确认 H1/H2 倍率 1.25 在移动端换行。", time: "3 分钟前", pinned: false, archived: false },
  { id: 2, title: "展览票根撕口动画", desc: "已将锯齿撕离阻尼调整为渐近曲线。", time: "18 分钟前", pinned: true, archived: false },
  { id: 3, title: "瑞士车站钟停顿节奏", desc: "秒针 58.5 秒走完一圈，顶部停 1.5 秒。", time: "1 小时前", pinned: false, archived: false },
  { id: 4, title: "深色纸面对比度复核", desc: "正文字色对比度达到 11.4:1，符合 AA。", time: "昨天", pinned: false, archived: false },
];

function SwipeRow({
  item,
  cfg,
  slowMo,
  reducedMotion,
  onArchive,
  onTogglePin,
  onLockChange,
  onTelemetry,
}: {
  item: InboxItem;
  cfg: SpringConfig;
  slowMo: boolean;
  reducedMotion: boolean;
  onArchive: (id: number) => void;
  onTogglePin: (id: number) => void;
  onLockChange: (axis: "x" | "y" | null, angle: number) => void;
  onTelemetry: (t: Telemetry) => void;
}) {
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dxRef = useRef(0);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    baseDx: 0,
    lock: null as "x" | "y" | null,
  });
  const tracker = useRef(new VelocityTracker(85));
  const { animate, stop } = useSpringRunner(cfg, slowMo, reducedMotion);

  const willArchive = dx < -150;
  const willPin = dx > 72;

  function onDown(e: React.PointerEvent<HTMLDivElement>) {
    stop();
    tracker.current.reset();
    tracker.current.add(e.clientX, e.clientY);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      baseDx: dxRef.current,
      lock: null,
    };
  }

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragRef.current.active) return;
    const rawX = e.clientX - dragRef.current.startX;
    const rawY = e.clientY - dragRef.current.startY;
    if (!dragRef.current.lock) {
      const { axis, angleDeg } = detectAxisLock(rawX, rawY, 8);
      if (!axis) {
        onLockChange(null, angleDeg);
        return;
      }
      dragRef.current.lock = axis;
      onLockChange(axis, angleDeg);
      if (axis === "x") {
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
      } else {
        dragRef.current.active = false;
        return;
      }
    }
    if (dragRef.current.lock !== "x") return;
    tracker.current.add(e.clientX, e.clientY);
    const { vx } = tracker.current.velocity();
    const total = dragRef.current.baseDx + rawX;
    const next = total > 0 ? rubberBand(total, 96, 160, 0.5) : Math.max(-240, total);
    dxRef.current = next;
    setDx(next);
    onTelemetry({
      offset: `X ${Math.round(next)} px`,
      velocity: Math.round(vx),
      state: next < -150 ? "松手立即归档" : next > 72 ? "松手置顶切换" : "横向滑动中",
    });
  }

  function onUp() {
    if (!dragRef.current.active) {
      onLockChange(null, 0);
      return;
    }
    dragRef.current.active = false;
    setDragging(false);
    const { vx } = tracker.current.velocity();
    const cur = dxRef.current;
    onLockChange(null, 0);

    if (cur < -150 || (cur < -68 && vx < -680)) {
      animate({ x: cur, v: vx }, -440, (nx, nv, settled) => {
        dxRef.current = nx;
        setDx(nx);
        if (settled) onArchive(item.id);
      });
      return;
    }
    if (cur > 72) {
      onTogglePin(item.id);
    }
    const target = cur < -54 ? -84 : 0;
    animate({ x: cur, v: vx }, target, (nx, nv, settled) => {
      dxRef.current = nx;
      setDx(nx);
      onTelemetry({
        offset: `X ${Math.round(nx)} px`,
        velocity: Math.round(nv),
        state: settled ? (target < 0 ? "操作按钮展开" : "已回弹归位") : "回弹中",
      });
    });
  }

  return (
    <div className="gl-swipe-wrap">
      <div className={"gl-swipe-bg-left" + (willPin ? " is-hot" : "")}>
        {item.pinned ? "取消置顶" : "置顶"}
      </div>
      <div className={"gl-swipe-bg-right" + (willArchive ? " is-hot" : "")}>
        <button
          type="button"
          onClick={() => onArchive(item.id)}
        >
          {willArchive ? "松手归档" : "归档"}
        </button>
      </div>
      <div
        className={"gl-swipe-row" + (dragging ? " is-drag" : "")}
        style={{ transform: `translate3d(${dx.toFixed(1)}px, 0, 0)` }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <span className={"gl-row-dot" + (item.pinned ? " is-pin" : "")} aria-hidden />
        <div className="gl-row-main">
          <strong>
            {item.title}
            {item.pinned && <em>已置顶</em>}
          </strong>
          <p>{item.desc}</p>
        </div>
        <time>{item.time}</time>
      </div>
    </div>
  );
}

function SwipeLockChapter({
  cfg,
  slowMo,
  reducedMotion,
  onTelemetry,
  onStudy,
}: ChapterProps) {
  const [items, setItems] = useState<InboxItem[]>(INITIAL_ITEMS);
  const [lastArchived, setLastArchived] = useState<number | null>(null);
  const [lockInfo, setLockInfo] = useState<{ axis: "x" | "y" | null; angle: number }>({
    axis: null,
    angle: 0,
  });

  const visible = items.filter((i) => !i.archived);

  function handleArchive(id: number) {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, archived: true } : it)));
    setLastArchived(id);
    onStudy?.(5);
    onTelemetry({ offset: "−100%", velocity: 0, state: "已归档（可撤销）" });
  }

  function handleUndo() {
    if (lastArchived === null) return;
    const id = lastArchived;
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, archived: false } : it)));
    setLastArchived(null);
    onTelemetry({ offset: "0 px", velocity: 0, state: "已撤销恢复" });
  }

  function handleTogglePin(id: number) {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, pinned: !it.pinned } : it)));
    onStudy?.(5);
  }

  return (
    <div className="gl-chapter">
      <div className="gl-lock-bar">
        <div className="gl-lock-status">
          <small>方向锁状态仪</small>
          <b className={lockInfo.axis ? "is-locked" : ""}>
            {lockInfo.axis === "x"
              ? "锁定：横向滑动操作"
              : lockInfo.axis === "y"
                ? "锁定：纵向列表滚动"
                : "待机（阈值 8px）"}
          </b>
        </div>
        <div className="gl-lock-angle">
          <small>初始手势角</small>
          <b>{lockInfo.angle}°</b>
        </div>
      </div>

      <div className="gl-inbox">
        {visible.length === 0 ? (
          <div className="gl-inbox-empty">
            <p>所有审校条目已归档</p>
            <button
              type="button"
              className="gl-btn is-accent"
              onClick={() => {
                setItems(INITIAL_ITEMS);
                setLastArchived(null);
              }}
            >
              重置列表
            </button>
          </div>
        ) : (
          visible.map((item) => (
            <SwipeRow
              key={item.id}
              item={item}
              cfg={cfg}
              slowMo={slowMo}
              reducedMotion={reducedMotion}
              onArchive={handleArchive}
              onTogglePin={handleTogglePin}
              onLockChange={(axis, angle) => setLockInfo({ axis, angle })}
              onTelemetry={onTelemetry}
            />
          ))
        )}
      </div>

      <div className="gl-row">
        <span className="gl-muted">
          向左滑露出「归档」，继续大幅左滑直接归档；向右滑切换置顶；斜向拖动感受 8px 方向锁定。
        </span>
        <div className="gl-btn-group">
          {lastArchived !== null && (
            <button type="button" className="gl-btn is-accent" onClick={handleUndo}>
              撤销归档 ↩
            </button>
          )}
          {visible.length < INITIAL_ITEMS.length && (
            <button
              type="button"
              className="gl-btn"
              onClick={() => {
                setItems(INITIAL_ITEMS);
                setLastArchived(null);
              }}
            >
              重置列表
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   Chapter 05 — 2D Picture-in-Picture Corner Throw & Elastic Canvas Zoom
   ========================================================================= */
const CORNERS = [
  { id: 0, label: "左上" },
  { id: 1, label: "右上" },
  { id: 2, label: "左下" },
  { id: 3, label: "右下" },
] as const;

const PIP_W = 124;
const PIP_H = 76;
const PIP_PAD = 18;

function PipCanvasChapter({
  cfg,
  decel,
  slowMo,
  reducedMotion,
  onTelemetry,
  onStudy,
}: ChapterProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 680, h: 310 });
  const [pos, setPos] = useState({ x: 18, y: 18 });
  const [proj, setProj] = useState({ x: 18, y: 18 });
  const [targetCorner, setTargetCorner] = useState(3);
  const [dragging, setDragging] = useState(false);
  const [zoom, setZoom] = useState(1);

  const posRef = useRef({ x: 18, y: 18 });
  const velRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const dragRef = useRef({ active: false, ox: 0, oy: 0 });
  const tracker = useRef(new VelocityTracker(85));

  const cfgRef = useRef(cfg);
  const slowRef = useRef(slowMo);
  const reducedRef = useRef(reducedMotion);
  cfgRef.current = cfg;
  slowRef.current = slowMo;
  reducedRef.current = reducedMotion;

  const corners = useMemo(
    () => [
      { x: PIP_PAD, y: PIP_PAD },
      { x: Math.max(PIP_PAD, size.w - PIP_W - PIP_PAD), y: PIP_PAD },
      { x: PIP_PAD, y: Math.max(PIP_PAD, size.h - PIP_H - PIP_PAD) },
      {
        x: Math.max(PIP_PAD, size.w - PIP_W - PIP_PAD),
        y: Math.max(PIP_PAD, size.h - PIP_H - PIP_PAD),
      },
    ],
    [size],
  );

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = Math.round(entry.contentRect.width);
      const h = Math.round(entry.contentRect.height);
      setSize({ w, h });
      const nx = Math.max(PIP_PAD, w - PIP_W - PIP_PAD);
      const ny = Math.max(PIP_PAD, h - PIP_H - PIP_PAD);
      posRef.current = { x: nx, y: ny };
      setPos({ x: nx, y: ny });
      setTargetCorner(3);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const stop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => stop, [stop]);

  const nearestCornerIdx = useCallback(
    (px: number, py: number) => {
      let best = 0;
      let bestDist = Infinity;
      corners.forEach((c, i) => {
        const d = Math.hypot(px - c.x, py - c.y);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      return best;
    },
    [corners],
  );

  const springToCorner = useCallback(
    (idx: number, vx = 0, vy = 0) => {
      stop();
      setTargetCorner(idx);
      const target = corners[idx];
      if (reducedRef.current) {
        posRef.current = target;
        setPos(target);
        onTelemetry({
          offset: `${Math.round(target.x)}, ${Math.round(target.y)}`,
          velocity: 0,
          state: `吸附 · ${CORNERS[idx].label}`,
        });
        return;
      }
      let sx = { x: posRef.current.x, v: vx };
      let sy = { x: posRef.current.y, v: vy };
      let last = performance.now();
      const tick = (now: number) => {
        const rawDt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
        last = now;
        const dt = rawDt * (slowRef.current ? 0.25 : 1);
        const nx = stepSpring(sx, target.x, cfgRef.current, dt);
        const ny = stepSpring(sy, target.y, cfgRef.current, dt);
        sx = { x: nx.x, v: nx.v };
        sy = { x: ny.x, v: ny.v };
        posRef.current = { x: nx.x, y: ny.x };
        velRef.current = { x: nx.v, y: ny.v };
        setPos({ x: nx.x, y: ny.x });
        const speed = Math.round(Math.hypot(nx.v, ny.v));
        onTelemetry({
          offset: `${Math.round(nx.x)}, ${Math.round(ny.x)}`,
          velocity: speed,
          state: nx.settled && ny.settled ? `停靠 · ${CORNERS[idx].label}` : "双轴抛投吸附",
        });
        if (!nx.settled || !ny.settled) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          rafRef.current = null;
        }
      };
      rafRef.current = requestAnimationFrame(tick);
      onStudy?.(6);
    },
    [corners, onStudy, onTelemetry, stop],
  );

  function onDown(e: React.PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    stop();
    tracker.current.reset();
    tracker.current.add(e.clientX, e.clientY);
    dragRef.current = {
      active: true,
      ox: e.clientX - posRef.current.x,
      oy: e.clientY - posRef.current.y,
    };
    setDragging(true);
    setProj(posRef.current);
  }

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragRef.current.active) return;
    tracker.current.add(e.clientX, e.clientY);
    const { vx, vy } = tracker.current.velocity();
    const nx = Math.max(6, Math.min(size.w - PIP_W - 6, e.clientX - dragRef.current.ox));
    const ny = Math.max(6, Math.min(size.h - PIP_H - 6, e.clientY - dragRef.current.oy));
    const px = projectPosition(nx, vx, decel);
    const py = projectPosition(ny, vy, decel);
    const cIdx = nearestCornerIdx(px, py);

    posRef.current = { x: nx, y: ny };
    velRef.current = { x: vx, y: vy };
    setPos({ x: nx, y: ny });
    setProj({
      x: Math.max(PIP_W / 2, Math.min(size.w - PIP_W / 2, px + PIP_W / 2)),
      y: Math.max(PIP_H / 2, Math.min(size.h - PIP_H / 2, py + PIP_H / 2)),
    });
    setTargetCorner(cIdx);
    onTelemetry({
      offset: `${Math.round(nx)}, ${Math.round(ny)}`,
      velocity: Math.round(Math.hypot(vx, vy)),
      state: `目标角 · ${CORNERS[cIdx].label}`,
    });
  }

  function onUp() {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setDragging(false);
    const { vx, vy } = tracker.current.velocity();
    const px = projectPosition(posRef.current.x, vx, decel);
    const py = projectPosition(posRef.current.y, vy, decel);
    springToCorner(nearestCornerIdx(px, py), vx, vy);
  }

  return (
    <div className="gl-chapter">
      <div className="gl-pip-stage" ref={stageRef}>
        <div
          className="gl-pip-grid"
          style={{ transform: `scale(${zoom.toFixed(3)})` }}
          aria-hidden
        />
        {corners.map((c, i) => (
          <button
            key={CORNERS[i].id}
            type="button"
            className={"gl-corner-dock" + (i === targetCorner ? " is-target" : "")}
            style={{ left: c.x, top: c.y, width: PIP_W, height: PIP_H }}
            onClick={() => springToCorner(i, 0, 0)}
          >
            {CORNERS[i].label}
          </button>
        ))}

        {dragging && (
          <svg className="gl-pip-vector" viewBox={`0 0 ${size.w} ${size.h}`} aria-hidden>
            <line
              x1={pos.x + PIP_W / 2}
              y1={pos.y + PIP_H / 2}
              x2={proj.x}
              y2={proj.y}
              stroke="var(--hot)"
              strokeWidth="2"
              strokeDasharray="5 5"
            />
            <circle cx={proj.x} cy={proj.y} r="6" fill="none" stroke="var(--hot)" strokeWidth="2" />
          </svg>
        )}

        <div
          className={"gl-pip-card" + (dragging ? " is-drag" : "")}
          style={{
            width: PIP_W,
            height: PIP_H,
            transform: `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0)`,
          }}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <span className="gl-pip-dot" />
          <div>
            <small>画中画</small>
            <b>03:24</b>
          </div>
        </div>
      </div>

      <div className="gl-row gl-zoom-bar">
        <span>画布弹性缩放</span>
        <div className="gl-zoom-track">
          <Track
            label="画布缩放"
            min={0.65}
            max={1.85}
            step={0.01}
            value={zoom}
            set={(v) => setZoom(v)}
          />
        </div>
        <output>{Math.round(zoom * 100)}%</output>
        <div className="gl-btn-group">
          <button type="button" className="gl-btn" onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.15).toFixed(2)))}>−</button>
          <button type="button" className="gl-btn" onClick={() => setZoom(1)}>100%</button>
          <button type="button" className="gl-btn" onClick={() => setZoom((z) => Math.min(1.8, +(z + 0.15).toFixed(2)))}>+</button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   Chapter 06 — Good vs Bad Comparison, Live Tuner & One-Click Export
   ========================================================================= */
function RecipesExportChapter({
  cfg,
  decel,
  slowMo,
  reducedMotion,
  onCfgChange,
  onDecelChange,
  onTelemetry,
  onStudy,
}: ChapterProps & {
  onCfgChange: (next: SpringConfig) => void;
  onDecelChange: (next: number) => void;
}) {
  const [orbX, setOrbX] = useState(0);
  const [badX, setBadX] = useState(0);
  const [cmpDir, setCmpDir] = useState(1);
  const [tab, setTab] = useState(0);
  const [raceToken, setRaceToken] = useState(0);

  const springXRef = useRef(0);
  const { animate } = useSpringRunner(cfg, slowMo, reducedMotion);

  const zeta = computeZeta(cfg.stiffness, cfg.damping, cfg.mass ?? 1);
  const curvePts = useMemo(() => {
    const pts = sampleImpulseCurve(cfg, 76, 1.4);
    return pts
      .map((p) => `${(10 + p.x * 260).toFixed(1)},${(116 - p.y * 74).toFixed(1)}`)
      .join(" ");
  }, [cfg]);

  function launchCompare() {
    const target = cmpDir === 1 ? 260 : 0;
    const initV = cmpDir === 1 ? 1400 : -1400;
    setCmpDir((d) => -d);
    setRaceToken((n) => n + 1);
    setBadX(target);
    animate({ x: springXRef.current, v: initV }, target, (nx, nv, settled) => {
      springXRef.current = nx;
      setOrbX(nx);
      onTelemetry({
        offset: `${Math.round(nx)} px`,
        velocity: Math.round(nv),
        state: settled ? "对照到达终点" : "弹簧继承初速度",
      });
    });
    onStudy?.(7);
  }

  const tsSnippet = `export const springPreset = {
  stiffness: ${cfg.stiffness},
  damping: ${cfg.damping},
  mass: ${(cfg.mass ?? 1).toFixed(1)},
  deceleration: ${decel.toFixed(3)},
} as const; // ζ = ${zeta.toFixed(2)} (${describeDamping(zeta)})

export function projectPosition(pos: number, vPxPerSec: number, rate = springPreset.deceleration) {
  return pos + ((vPxPerSec / 1000) * rate) / (1 - rate);
}

export function stepSpring(
  state: { x: number; v: number },
  target: number,
  dtSec: number,
) {
  const h = Math.min(0.05, dtSec) / 4;
  let { x, v } = state;
  for (let i = 0; i < 4; i++) {
    const a = (-springPreset.stiffness * (x - target) - springPreset.damping * v) / springPreset.mass;
    v += a * h;
    x += v * h;
  }
  const settled = Math.abs(x - target) < 0.15 && Math.abs(v) < 0.8;
  return settled ? { x: target, v: 0, settled } : { x, v, settled };
}`;

  const promptSnippet = `请用 React + TypeScript 实现一套瑞士国际主义风格的手势物理交互：
1. 放弃固定 duration 的 CSS ease-out，改用半隐式欧拉真弹簧积分与 requestAnimationFrame；
2. 弹簧参数：stiffness = ${cfg.stiffness}，damping = ${cfg.damping}，mass = ${(cfg.mass ?? 1).toFixed(1)}（阻尼比 ζ = ${zeta.toFixed(2)}，${describeDamping(zeta)}）；
3. 惯性投影公式：x + (v / 1000) * rate / (1 - rate)，其中 deceleration = ${decel.toFixed(3)}；
4. 越界采用渐近橡皮筋公式 rubberBand(d, limit, 220, 0.55)；
5. 所有动画必须支持 pointerDown 中途打断并继承瞬时速度，同时尊重 prefers-reduced-motion。`;

  return (
    <div className="gl-chapter">
      <div className="gl-compare-card">
        <div className="gl-viz-head">
          <span>好 vs 坏实时对照（初速度 1400 px/s）</span>
          <button type="button" className="gl-btn is-accent" onClick={launchCompare}>
            触发对比 →
          </button>
        </div>
        <div className="gl-race">
          <div className="gl-race-row">
            <small>✕ 固定 CSS ease-out（丢弃初速度）</small>
            <div className="gl-race-rail">
              <span
                key={"bad-" + raceToken}
                className="gl-race-orb is-bad"
                style={{
                  transform: `translate3d(${badX}px, 0, 0)`,
                  transition: reducedMotion
                    ? "none"
                    : `transform ${slowMo ? 1600 : 400}ms ease-out`,
                }}
              />
            </div>
          </div>
          <div className="gl-race-row">
            <small>✓ 真物理弹簧（继承速度 + 可打断）</small>
            <div className="gl-race-rail">
              <span
                className="gl-race-orb is-good"
                style={{ transform: `translate3d(${orbX.toFixed(1)}px, 0, 0)` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="gl-tuner-grid">
        <div className="gl-viz-card">
          <div className="gl-viz-head">
            <span>真实积分响应曲线</span>
            <small>
              ζ = <b>{zeta.toFixed(2)}</b> · {describeDamping(zeta)}
            </small>
          </div>
          <svg viewBox="0 0 280 140" className="gl-svg" aria-label="弹簧阶跃响应曲线">
            <line x1="10" y1="42" x2="270" y2="42" className="gl-bound-line" />
            <line x1="10" y1="116" x2="270" y2="116" className="gl-axis" />
            <polyline points={curvePts} fill="none" className="gl-curve-active" />
          </svg>
        </div>

        <div className="gl-sliders-card">
          <div className="gl-slider-row">
            <span>刚度 K</span>
            <Track
              label="刚度"
              min={80}
              max={500}
              step={10}
              value={cfg.stiffness}
              set={(v) => onCfgChange({ ...cfg, stiffness: v })}
            />
            <output>{cfg.stiffness}</output>
          </div>
          <div className="gl-slider-row">
            <span>阻尼 C</span>
            <Track
              label="阻尼"
              min={8}
              max={48}
              step={1}
              value={cfg.damping}
              set={(v) => onCfgChange({ ...cfg, damping: v })}
            />
            <output>{cfg.damping}</output>
          </div>
          <div className="gl-slider-row">
            <span>质量 M</span>
            <Track
              label="质量"
              min={0.5}
              max={2.5}
              step={0.1}
              value={cfg.mass ?? 1}
              set={(v) => onCfgChange({ ...cfg, mass: v })}
            />
            <output>{(cfg.mass ?? 1).toFixed(1)}</output>
          </div>
          <div className="gl-slider-row">
            <span>摩擦率</span>
            <Track
              label="摩擦率"
              min={0.985}
              max={0.998}
              step={0.001}
              value={decel}
              set={(v) => onDecelChange(v)}
            />
            <output>{decel.toFixed(3)}</output>
          </div>
        </div>
      </div>

      <div className="gl-export-card">
        <div className="gl-row">
          <Segments
            label="导出格式"
            value={tab}
            set={setTab}
            options={["TS 物理配方代码", "AI 复刻 Prompt"]}
          />
          <CopySource
            source={tab === 0 ? tsSnippet : promptSnippet}
            label={tab === 0 ? "复制 TS 代码" : "复制 Prompt"}
          />
        </div>
        <pre className="gl-export-pre" tabIndex={0}>
          {tab === 0 ? tsSnippet : promptSnippet}
        </pre>
      </div>
    </div>
  );
}

/* =========================================================================
   Main Studio Shell
   ========================================================================= */
export default function GestureLab({
  lesson = -1,
  reducedMotion = false,
  onStudy,
}: ExampleProps) {
  const initialChapter =
    lesson >= 0 ? (LESSON_TO_CHAPTER[lesson] ?? 0) : 0;
  const [chapter, setChapter] = useState(initialChapter);
  const [presetIdx, setPresetIdx] = useState(0);
  const [cfg, setCfg] = useState<SpringConfig>({
    stiffness: PHYSICS_PRESETS[0].stiffness,
    damping: PHYSICS_PRESETS[0].damping,
    mass: PHYSICS_PRESETS[0].mass,
  });
  const [decel, setDecel] = useState<number>(PHYSICS_PRESETS[0].deceleration);
  const [slowMo, setSlowMo] = useState(false);
  const [telemetry, setTelemetry] = useState<Telemetry>({
    offset: "0 px",
    velocity: 0,
    state: "已就绪",
  });

  useEffect(() => {
    if (lesson >= 0) {
      setChapter(LESSON_TO_CHAPTER[lesson] ?? 0);
    }
  }, [lesson]);

  const zeta = computeZeta(cfg.stiffness, cfg.damping, cfg.mass ?? 1);

  const isAllFlow = lesson < 0;
  useChapterScrollSpy(isAllFlow, "gl", CHAPTERS.length, setChapter);

  const chapterProps: ChapterProps = {
    cfg,
    decel,
    slowMo,
    reducedMotion,
    onTelemetry: setTelemetry,
    onStudy,
  };

  return (
    <section className="gesture-studio">
      <nav className="gl-chapters" aria-label="物理章节">
        {CHAPTERS.map((c, i) => (
          <button
            key={c.no}
            type="button"
            className="gl-chapter-pill"
            aria-pressed={chapter === i}
            onClick={() => {
              setChapter(i);
              setTelemetry({ offset: "0 px", velocity: 0, state: "已就绪" });
              if (isAllFlow) scrollToTopicChapter("gl", i, reducedMotion);
            }}
          >
            <small>{c.no}</small>
            <span>{c.label}</span>
          </button>
        ))}
      </nav>

      <div className="gl-global-bar">
        <Segments
          label="物理预设"
          value={presetIdx}
          set={(i) => {
            setPresetIdx(i);
            const p = PHYSICS_PRESETS[i];
            setCfg({ stiffness: p.stiffness, damping: p.damping, mass: p.mass });
            setDecel(p.deceleration);
          }}
          options={PHYSICS_PRESETS.map((p) => p.name)}
        />
        <button
          type="button"
          className="gl-btn gl-slow-btn"
          aria-pressed={slowMo}
          onClick={() => setSlowMo((v) => !v)}
        >
          {slowMo ? "0.25× 慢动作中" : "1× 实时流速"}
        </button>
      </div>

      {isAllFlow ? (
        <div className="topic-flow-list">
          <section id="gl-ch-0" data-chapter={0} className="topic-flow-chapter">
            <TopicChapterLead no={CHAPTERS[0].no} title={CHAPTERS[0].label} summary={CHAPTERS[0].summary} />
            <RubberBandChapter {...chapterProps} />
          </section>
          <section id="gl-ch-1" data-chapter={1} className="topic-flow-chapter">
            <TopicChapterLead no={CHAPTERS[1].no} title={CHAPTERS[1].label} summary={CHAPTERS[1].summary} />
            <FlingDetentChapter {...chapterProps} />
          </section>
          <section id="gl-ch-2" data-chapter={2} className="topic-flow-chapter">
            <TopicChapterLead no={CHAPTERS[2].no} title={CHAPTERS[2].label} summary={CHAPTERS[2].summary} />
            <BottomSheetChapter {...chapterProps} />
          </section>
          <section id="gl-ch-3" data-chapter={3} className="topic-flow-chapter">
            <TopicChapterLead no={CHAPTERS[3].no} title={CHAPTERS[3].label} summary={CHAPTERS[3].summary} />
            <SwipeLockChapter {...chapterProps} />
          </section>
          <section id="gl-ch-4" data-chapter={4} className="topic-flow-chapter">
            <TopicChapterLead no={CHAPTERS[4].no} title={CHAPTERS[4].label} summary={CHAPTERS[4].summary} />
            <PipCanvasChapter {...chapterProps} />
          </section>
          <section id="gl-ch-5" data-chapter={5} className="topic-flow-chapter">
            <TopicChapterLead no={CHAPTERS[5].no} title={CHAPTERS[5].label} summary={CHAPTERS[5].summary} />
            <RecipesExportChapter
              {...chapterProps}
              onCfgChange={setCfg}
              onDecelChange={setDecel}
            />
          </section>
        </div>
      ) : (
        <>
          {chapter === 0 && <RubberBandChapter {...chapterProps} />}
          {chapter === 1 && <FlingDetentChapter {...chapterProps} />}
          {chapter === 2 && <BottomSheetChapter {...chapterProps} />}
          {chapter === 3 && <SwipeLockChapter {...chapterProps} />}
          {chapter === 4 && <PipCanvasChapter {...chapterProps} />}
          {chapter === 5 && (
            <RecipesExportChapter
              {...chapterProps}
              onCfgChange={setCfg}
              onDecelChange={setDecel}
            />
          )}
        </>
      )}

      <div className="gl-telemetry">
        <div><small>位移 Δ</small><b>{telemetry.offset}</b></div>
        <div><small>瞬时速度</small><b>{telemetry.velocity} px/s</b></div>
        <div><small>阻尼比 ζ</small><b>{zeta.toFixed(2)} · {describeDamping(zeta)}</b></div>
        <div><small>物理状态</small><b>{telemetry.state}</b></div>
      </div>
    </section>
  );
}
