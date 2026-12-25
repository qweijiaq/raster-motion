"use client";
import { useState, useEffect, useRef } from "react";

import { Segments, Track, CopySource, type ExampleProps } from "./Controls";
import "./Anatomy.css";
const names = ["匀速", "缓出", "弹簧"];
const descriptions = [
  "相同时间走过相同距离，起步和停止都很直接。",
  "前半程快速靠近目标，末尾逐渐停稳。",
  "越过终点再回落，能看出物体的惯性。",
];
const springProfiles: [string, number, number][] = [
  ["利落", 8.5, 11],
  ["标准", 6, 11],
  ["弹跳", 3.8, 13],
];
const evalSpring = (t: number, d: number, w: number) =>
  1 - Math.exp(-d * t) * (Math.cos(w * t) + (d / w) * Math.sin(w * t));
const functions = [
  (t: number) => t,
  (t: number) => 1 - (1 - t) ** 3,
  (t: number) => evalSpring(t, 6, 11),
];
const position = (i: number, t: number, springIdx = 1) => {
  if (t === 1) return 1;
  if (i === 2) {
    const [, d, w] = springProfiles[springIdx];
    return evalSpring(t, d, w);
  }
  return functions[i](t);
};
const sample = (i: number, springIdx = 1) =>
  Array.from({ length: 61 }, (_, n) =>
    Number(position(i, n / 60, springIdx).toFixed(4)),
  );
export default function Anatomy({
  lesson = -1,
  autoDemo = false,
  reducedMotion = false,
  onStudy,
}: ExampleProps) {
  const [scene, setScene] = useState(
      lesson === 5 ? 3 : lesson === 2 ? 1 : lesson === 3 ? 2 : 0,
    ),
    [time, seek] = useState(
      lesson === 4 ? 1 : lesson === 2 ? 0.12 : lesson === 3 ? 0.24 : 22 / 60,
    ),
    [speed, rate] = useState(lesson === 3 ? 2 : 1),
    [springIdx, setSpringIdx] = useState(1),
    [direction, run] = useState(0),
    [focus, select] = useState(lesson === 1 || lesson === 3 ? 2 : 1);
  const [trail, trace] = useState(lesson === 1);
  const current = useRef(time);
  function jump(v: number) {
    current.current = v;
    seek(v);
  }
  useEffect(() => {
    if (!direction) return;
    let handle = 0,
      last = performance.now();
    function frame(now: number) {
      const t = Math.min(
        1,
        Math.max(
          0,
          current.current +
            (direction * (now - last) * [1, 0.5, 0.25][speed]) / 1000,
        ),
      );
      last = now;
      jump(t);
      if ((direction > 0 && t === 1) || (direction < 0 && t === 0)) run(0);
      else handle = requestAnimationFrame(frame);
    }
    handle = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(handle);
  }, [direction, speed]);
  function play(d: number) {
    if (
      (current.current === 1 && d === 1) ||
      (current.current === 0 && d === -1)
    )
      jump(d === 1 ? 0 : 1);
    run(d);
  }
  const samples = sample(focus, springIdx);
  const root = useRef<HTMLElement>(null);

  const started = useRef(false);
  useEffect(() => {
    const node = root.current;
    if (!node || !autoDemo || reducedMotion || started.current || lesson === 4)
      return;
    const cancel = () => {
      started.current = true;
    };
    node.addEventListener("pointerdown", cancel, true);
    node.addEventListener("keydown", cancel, true);
    const timer = setTimeout(() => {
      if (
        !started.current &&
        node.offsetWidth &&
        !document.hidden &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        started.current = true;
        jump(0);
        run(1);
      }
    }, 380);
    return () => {
      clearTimeout(timer);
      node.removeEventListener("pointerdown", cancel, true);
      node.removeEventListener("keydown", cancel, true);
    };
  }, [autoDemo, reducedMotion, lesson]);
  function stagger(curve: number, t: number, row: number) {
    const progress = Math.max(0, Math.min(1, (t - row * 0.12) / 0.64));
    return position(curve, progress, springIdx);
  }
  const staggerCSS =
    "@keyframes arrive {from {opacity:0;transform:translateY(18px)} to {opacity:1;transform:translateY(0)}}\n.motion { animation: arrive 640ms linear(" +
    samples.join(", ") +
    ") both; }\n" +
    [1, 2, 3]
      .map(
        (i) =>
          ".motion:nth-child(" +
          (i + 1) +
          "){animation-delay:" +
          i * 120 +
          "ms}",
      )
      .join("\n") +
    "\n@media(prefers-reduced-motion:reduce){.motion{animation:none}}";

  const css =
    "@keyframes travel { from { transform: " +
    ["translateX(0)", "translateY(20px) scale(.8)", "translateX(0)"][scene] +
    " } to { transform: " +
    ["translateX(180px)", "translateY(0) scale(1)", "translateX(50px)"][scene] +
    " } }\n.motion { animation: travel 1s linear(" +
    samples.join(", ") +
    ") both; }\n@media (prefers-reduced-motion: reduce) { .motion {animation:none} }";
  return (
    <section
      className="motion-desk"
      ref={root}
      tabIndex={-1}
      onKeyDown={(e) => {
        if (
          e.code === "Space" &&
          !(e.target instanceof HTMLButtonElement) &&
          !(e.target instanceof HTMLInputElement)
        ) {
          e.preventDefault();
          if (direction) run(0);
          else play(1);
        }
      }}
    >
      <div className="issue-row">
        <Segments
          label="动作"
          value={scene}
          set={(i) => {
            setScene(i);
            onStudy?.([0, 2, 3, 5][i]);
            run(0);
            jump(22 / 60);
          }}
          options={["平移", "弹窗", "开关", "错峰"]}
        />
        <div className="anatomy-right-controls">
          <Segments
            label="弹簧性格"
            value={springIdx}
            set={(i) => {
              setSpringIdx(i);
              select(2);
            }}
            options={springProfiles.map((p) => p[0])}
          />
          <Segments
            label="播放速度"
            value={speed}
            set={rate}
            options={["1×", "0.5×", "0.25×"]}
          />
        </div>
      </div>
      <div className="lanes">
        {names.map((name, i) => {
          const x = position(i, time, springIdx);
          const pts = sample(i, springIdx);
          const polyPoints = pts
            .map((v, j) => 4 + j * 4.2 + "," + (92 - 68 * v))
            .join(" ");
          const scrubSvg = (e: React.PointerEvent<SVGSVGElement>) => {
            const r = e.currentTarget.getBoundingClientRect();
            const ratio = Math.max(
              0,
              Math.min(1, (e.clientX - r.left - 4) / (r.width - 8)),
            );
            run(0);
            jump(Math.round(ratio * 60) / 60);
          };
          return (
            <button
              key={i}
              aria-pressed={focus === i}
              onClick={() => {
                onStudy?.([0, 2, 3, 5][scene]);
                select(i);
              }}
            >
              <div className="issue-row">
                <b>{name}</b>
                <span>{(x * 100).toFixed(1)}%</span>
              </div>
              <div className="kinetic" key={scene}>
                {scene === 0 ? (
                  <div className="rail-run">
                    {trail &&
                      Array.from({ length: 11 }, (_, j) => (
                        <span
                          className="ghost"
                          key={j}
                          style={{
                            left: 100 * position(i, j / 10, springIdx) + "%",
                            opacity: j / 10 <= time ? 0.4 : 0.12,
                          }}
                        />
                      ))}
                    <i style={{ left: x * 100 + "%" }} />
                  </div>
                ) : scene === 1 ? (
                  <div
                    className="demo-dialog"
                    style={{
                      opacity: 0.1 + 0.9 * Math.min(1, x),
                      transform:
                        "translateY(" +
                        (1 - x) * 20 +
                        "px) scale(" +
                        (0.8 + 0.2 * x) +
                        ")",
                    }}
                  >
                    保存更改？<span>确定</span>
                  </div>
                ) : scene === 3 ? (
                  <div className="cascade">
                    {[0, 1, 2, 3].map((row) => {
                      const y = stagger(i, time, row);
                      return (
                        <i
                          key={row}
                          style={{
                            opacity: Math.min(1, y),
                            transform: "translateY(" + (1 - y) * 18 + "px)",
                          }}
                        />
                      );
                    })}
                  </div>
                ) : (
                  <div className="toggle-run">
                    <i style={{ transform: "translateX(" + x * 100 + "%)" }} />
                  </div>
                )}
              </div>
              <svg
                viewBox="0 0 260 100"
                className="curve-scrub"
                aria-hidden
                onPointerDown={(e) => {
                  e.stopPropagation();
                  e.currentTarget.setPointerCapture(e.pointerId);
                  select(i);
                  scrubSvg(e);
                }}
                onPointerMove={(e) => {
                  if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                    e.stopPropagation();
                    scrubSvg(e);
                  }
                }}
              >
                <path
                  d="M4 24H256"
                  stroke="currentColor"
                  opacity=".2"
                  strokeDasharray="3 4"
                />
                <polygon
                  points={`4,92 ${polyPoints} 256,92`}
                  fill="currentColor"
                  opacity={focus === i ? ".12" : ".06"}
                />
                <polyline
                  points={polyPoints}
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  fill="none"
                />
                <circle
                  cx={4 + 252 * time}
                  cy={92 - 68 * x}
                  r="9"
                  fill="currentColor"
                  opacity=".18"
                />
                <circle
                  cx={4 + 252 * time}
                  cy={92 - 68 * x}
                  r="4.5"
                  fill="currentColor"
                />
              </svg>
            </button>
          );
        })}
      </div>
      <div className="timeline">
        <button
          aria-label="倒放"
          onClick={() => {
            onStudy?.(4);
            play(-1);
          }}
        >
          ←
        </button>
        <button
          className="solid"
          onClick={() => (direction ? run(0) : play(1))}
        >
          {direction ? "暂停" : time === 1 ? "重播" : "播放"}
        </button>
        <button
          aria-label="上一帧"
          disabled={time <= 0}
          onClick={() => {
            run(0);
            jump(Math.max(0, Math.round(time * 60) - 1) / 60);
          }}
        >
          ‹
        </button>
        <Track
          label="时间轴"
          value={time}
          step={1 / 60}
          set={(t) => {
            run(0);
            jump(t);
          }}
        />
        <button
          aria-label="下一帧"
          disabled={time >= 1}
          onClick={() => {
            run(0);
            jump(Math.min(60, Math.round(time * 60) + 1) / 60);
          }}
        >
          ›
        </button>
        <output>{Math.round(time * 1000)} ms</output>
      </div>
      <div className="timeline-ticks" aria-hidden>
        <span>0</span>
        <span>250</span>
        <span>500</span>
        <span>750</span>
        <span>1000 ms</span>
      </div>
      <div className="analysis-note" key={focus}>
        <h2>{names[focus]}</h2>
        <p>{descriptions[focus]}</p>
        {scene === 0 && (
          <button
            aria-pressed={trail}
            onClick={() => {
              onStudy?.(1);
              trace(!trail);
            }}
          >
            {trail ? "隐藏轨迹" : "显示轨迹"}
          </button>
        )}
        <CopySource
          source={scene === 3 ? staggerCSS : css}
          label="复制动效 CSS"
        />
      </div>
    </section>
  );
}
