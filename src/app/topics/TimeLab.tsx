"use client";
import { useEffect, useState } from "react";
import { useAnimatedNumber } from "@/components/demos/AnimatedValue";
import { Segments, type ExampleProps } from "./Controls";
import "./TimeLab.css";

const MONTHS = [
  { name: "十月", en: "OCT", days: 31, marked: [4, 12, 19] },
  { name: "十一月", en: "NOV", days: 30, marked: [2, 9, 15, 24] },
  { name: "十二月", en: "DEC", days: 31, marked: [5, 11, 18, 25] },
];

export default function TimeLab({
  lesson = -1,
  reducedMotion = false,
  onStudy,
}: ExampleProps) {
  const [mode, setMode] = useState(lesson === 1 ? 1 : 0);
  const [minutes, setMinutes] = useState(14);
  const [tick, setTick] = useState(0);
  const [mIdx, setMIdx] = useState(2);
  const [flipping, setFlipping] = useState(false);
  const [stamped, setStamped] = useState<number[]>(MONTHS[2].marked);

  useEffect(() => {
    if (reducedMotion) return;
    const id = window.setInterval(() => setTick((t) => (t + 1) % 60), 100);
    return () => window.clearInterval(id);
  }, [reducedMotion]);

  const secDeg =
    mode === 0
      ? tick >= 54
        ? 0
        : (tick / 54) * 360
      : (tick / 60) * 360;
  const minDeg = ((minutes % 60) / 60) * 360;
  const hourDeg = ((10 + (minutes % 60) / 60) / 12) * 360;
  const focusHours = stamped.length * 1.5;
  const animHours = useAnimatedNumber(focusHours, 280);

  function switchMonth(nextIdx: number) {
    setFlipping(true);
    onStudy?.(2);
    window.setTimeout(() => {
      setMIdx(nextIdx);
      setStamped(MONTHS[nextIdx].marked);
      setFlipping(false);
    }, 180);
  }

  function toggleDay(d: number) {
    onStudy?.(3);
    setStamped((prev) =>
      prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d],
    );
  }

  const m = MONTHS[mIdx];

  return (
    <section className="time-lab">
      <div className="time-clock-panel">
        <div className="swiss-clock">
          <svg viewBox="0 0 120 120" aria-label="瑞士车站钟">
            <circle cx="60" cy="60" r="56" fill="var(--bg-surface, #fff)" stroke="currentColor" strokeWidth="3.5" />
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
            <line x1="60" y1="68" x2="60" y2="34" stroke="currentColor" strokeWidth="4.2" strokeLinecap="butt" transform={`rotate(${hourDeg} 60 60)`} />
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
            <g
              style={{
                transformOrigin: "60px 60px",
                transform: `rotate(${secDeg}deg)`,
                transition: mode === 0 && tick === 0 ? "none" : "transform 100ms linear",
              }}
            >
              <line x1="60" y1="74" x2="60" y2="20" stroke="#E0311F" strokeWidth="1.6" />
              <circle cx="60" cy="21" r="4.2" fill="#E0311F" />
            </g>
            <circle cx="60" cy="60" r="2.8" fill="#E0311F" />
          </svg>
        </div>
        <div className="clock-meta">
          <Segments
            label="走时节律"
            value={mode}
            set={(i) => {
              setMode(i);
              onStudy?.(0);
            }}
            options={["58s 驻留", "连续扫秒"]}
          />
          <div className="clock-btns">
            <button
              type="button"
              onClick={() => {
                setMinutes((v) => (v + 1) % 60);
                onStudy?.(1);
              }}
            >
              +1 分钟跳格
            </button>
            <output>10:{String(minutes).padStart(2, "0")}</output>
          </div>
        </div>
      </div>

      <div className="time-cal-panel">
        <div className="cal-head">
          <div>
            <small>{m.en} · 2026</small>
            <h3>{m.name}</h3>
          </div>
          <div className="cal-months">
            {MONTHS.map((item, i) => (
              <button
                key={item.en}
                type="button"
                aria-pressed={mIdx === i}
                onClick={() => switchMonth(i)}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        <div className={"cal-grid" + (flipping ? " is-flip" : "")}>
          {Array.from({ length: m.days }, (_, i) => {
            const d = i + 1;
            const on = stamped.includes(d);
            return (
              <button
                key={d}
                type="button"
                aria-pressed={on}
                onClick={() => toggleDay(d)}
              >
                {d}
              </button>
            );
          })}
        </div>

        <div className="cal-summary">
          <span>已标记 {stamped.length} 天</span>
          <strong>{animHours.toFixed(1)} 小时专注</strong>
        </div>
      </div>
    </section>
  );
}
