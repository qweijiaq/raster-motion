"use client";
import { useRef, useLayoutEffect, useState } from "react";
import { useAnimatedNumber } from "@/components/demos/AnimatedValue";
import { hours, pad } from "./Art";
import { Segments, type ExampleProps } from "./Controls";
import "./Report.css";
const metrics = [
  hours,
  [510, 671, 649, 974, 732, 1321, 1007, 880, 1404, 1186, 1520, 1620],
];
const units = ["小时", "页"];
const titles = [
  "海边的房间",
  "测量一座山",
  "纸上花园",
  "从清晨到黄昏",
  "路过码头",
  "窗前的树",
  "地图背面",
  "山的阴影",
  "另一座桥",
  "留白练习",
  "北纬六十度",
  "雪线以北",
];
const total = (nums: number[]) => nums.reduce((a, b) => a + b, 0);
export default function Report({ lesson = -1, onStudy }: ExampleProps) {
  const [metric, choose] = useState(0),
    [month, pick] = useState(
      lesson === 2 ? 5 : lesson === 3 ? 8 : lesson === 4 ? 3 : 11,
    ),
    [chart, draw] = useState(lesson === 2 ? 1 : 0),
    [book, focus] = useState(lesson === 4 ? 1 : 0);
  const series = metrics[metric],
    max = Math.max(...series),
    sum = total(series),
    unit = units[metric],
    v = series[month];
  const diff = v - series[(month + 11) % 12];
  const animSum = Math.round(useAnimatedNumber(sum, 380));
  const animV = Math.round(useAnimatedNumber(v, 280));
  const animDiff = Math.round(useAnimatedNumber(Math.abs(diff), 260));
  const avgHeight = ((sum / 12) / max) * 87;
  const first = Math.round(v * (0.42 + 0.06 * (month % 4))),
    second = Math.round(v * (0.27 + 0.04 * (month % 3))),
    parts = [first, second, v - first - second];
  const ideal = series.map((n) => (n / max) * 87);
  const [heights, place] = useState(ideal);
  const previous = useRef(ideal);
  useLayoutEffect(() => {
    const from = previous.current,
      start = performance.now();
    if (from.every((v, i) => v === ideal[i])) return;
    let handle = 0;
    function frame(now: number) {
      const t = matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 1
        : Math.min(1, Math.max(0, (now - start) / 620));
      previous.current = ideal.map((v, i) => v + (from[i] - v) * (1 - t) ** 4);
      place(previous.current);
      if (t < 1) handle = requestAnimationFrame(frame);
    }
    handle = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(handle);
  }, [metric]);
  function next(i: number) {
    onStudy?.(3);
    pick(i);
    focus(0);
  }
  return (
    <section className="annual">
      <div className="annual-print">
        <div className="issue-row">
          <strong>2025　阅读年报</strong>
          <small>示例数据</small>
        </div>
        <div className="year-head">
          <div className="annual-total">
            <b>{animSum.toLocaleString("en-US")}</b>
            {unit}
          </div>
          <div className="reading-delta">
            <b>
              {month + 1} 月　{animV} {unit}
            </b>
            <span>
              {month === 0
                ? "全年首月"
                : diff === 0
                  ? "与上月持平"
                  : "比上月" +
                    (diff > 0 ? "多 " : "少 ") +
                    animDiff +
                    " " +
                    unit}
            </span>
          </div>
        </div>
        <div
          className={"year " + (chart ? "line" : "")}
          role="group"
          aria-label="逐月查看"
        >
          <div
            className="year-avg"
            style={{ bottom: avgHeight + "%" }}
            aria-hidden
          >
            <i>均值 {Math.round(sum / 12)}</i>
          </div>
          {chart === 1 && (
            <svg viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden>
              <line
                x1={50 + 100 * month}
                y1="0"
                x2={50 + 100 * month}
                y2="300"
                stroke="var(--hot)"
                strokeOpacity="0.35"
                strokeDasharray="4 4"
                vectorEffect="non-scaling-stroke"
              />
              <polygon
                points={
                  `50,300 ` +
                  heights
                    .map((h, i) => 50 + 100 * i + "," + (300 - 3 * h))
                    .join(" ") +
                  ` 1150,300`
                }
                fill="var(--hot)"
                fillOpacity="0.08"
              />
              <polyline
                pathLength={1}
                vectorEffect="non-scaling-stroke"
                points={heights
                  .map((h, i) => 50 + 100 * i + "," + (300 - 3 * h))
                  .join(" ")}
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          )}
          {series.map((n, i) => (
            <button
              key={i}
              aria-pressed={month === i}
              aria-label={i + 1 + "月 " + n + unit}
              onClick={() => next(i)}
              onKeyDown={(e) => {
                if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
                e.preventDefault();
                const j = (i + (e.key === "ArrowLeft" ? 11 : 1)) % 12;
                next(j);
                (
                  e.currentTarget.parentElement?.querySelectorAll("button")[
                    j
                  ] as HTMLElement
                ).focus();
              }}
            >
              <span style={{ height: heights[i] + "%" }}>
                <em>{n}</em>
              </span>
              <small>{pad(i + 1)}</small>
            </button>
          ))}
        </div>
      </div>
      <div className="issue-row">
        <Segments
          label="统计指标"
          value={metric}
          set={(i) => {
            choose(i);
            onStudy?.(6);
          }}
          options={["阅读时长", "阅读页数"]}
        />
        <Segments
          label="图表类型"
          value={chart}
          set={(i) => {
            draw(i);
            onStudy?.(i ? 2 : 1);
          }}
          options={["柱形", "折线"]}
        />
      </div>
      <div className="month-reading">
        <div>
          <h2 key={month}>{month + 1} 月</h2>
          <p>
            {v} {unit}　占全年 {((100 * v) / sum).toFixed(1)}%
          </p>
          <div className="proportions">
            {parts.map((n, i) => (
              <button
                key={i}
                style={{ width: (100 * n) / v + "%" }}
                aria-label={"第 " + (i + 1) + " 本书占比"}
                aria-pressed={book === i}
                onClick={() => {
                  focus(i);
                  onStudy?.(4);
                }}
              />
            ))}
          </div>
          <output key={book + "-" + month}>
            {titles[(month + book) % 12]}　{parts[book]} {unit} / {v} {unit}
          </output>
        </div>
        <div>
          {parts.map((n, i) => (
            <button
              className="issue-row"
              key={i}
              aria-pressed={book === i}
              onClick={() => {
                focus(i);
                onStudy?.(4);
              }}
            >
              <small>{pad(i + 1)}</small>
              <b>{titles[(month + i) % 12]}</b>
              <span>
                {n} {unit}
              </span>
              <span>{((100 * n) / v).toFixed(1)}%</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
