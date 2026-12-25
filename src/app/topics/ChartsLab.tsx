"use client";
import { useState } from "react";
import { useAnimatedNumber } from "@/components/demos/AnimatedValue";
import { Segments, type ExampleProps } from "./Controls";
import "./ChartsLab.css";

const DATA = [
  { q: "Q1", a: 42, b: 28 },
  { q: "Q2", a: 58, b: 34 },
  { q: "Q3", a: 49, b: 41 },
  { q: "Q4", a: 76, b: 48 },
];

export default function ChartsLab({ onStudy }: ExampleProps) {
  const [view, setView] = useState(0);
  const sumA = DATA.reduce((s, x) => s + x.a, 0);
  const sumB = DATA.reduce((s, x) => s + x.b, 0);
  const animTotal = Math.round(useAnimatedNumber(sumA + sumB, 320));

  return (
    <section className="charts-lab">
      <div className="chl-stage">
        <div className="chl-head">
          <span>年度汇总</span>
          <strong>{animTotal}</strong>
        </div>
        {view === 0 ? (
          <div className="chl-bars">
            {DATA.map((d) => (
              <div key={d.q} className="chl-col">
                <div className="chl-pair">
                  <i style={{ height: d.a + "%" }} />
                  <b style={{ height: d.b + "%" }} />
                </div>
                <small>{d.q}</small>
              </div>
            ))}
          </div>
        ) : view === 1 ? (
          <div className="chl-stack">
            <div className="chl-strip">
              <i style={{ width: (sumA / (sumA + sumB)) * 100 + "%" }}>A · {sumA}</i>
              <b style={{ width: (sumB / (sumA + sumB)) * 100 + "%" }}>B · {sumB}</b>
            </div>
          </div>
        ) : (
          <div className="chl-donut">
            <svg viewBox="0 0 100 100" width="140" height="140">
              <circle cx="50" cy="50" r="36" fill="none" stroke="var(--ink-primary)" strokeWidth="14" pathLength="1" />
              <circle cx="50" cy="50" r="36" fill="none" stroke="var(--hot)" strokeWidth="14" pathLength="1" strokeDasharray={`${sumA / (sumA + sumB)} 1`} transform="rotate(-90 50 50)" />
            </svg>
            <div><strong>{Math.round((sumA / (sumA + sumB)) * 100)}%</strong><span>主线占比</span></div>
          </div>
        )}
      </div>
      <Segments label="图表形态" value={view} set={(i) => { setView(i); onStudy?.(i); }} options={["分组柱形", "比例堆叠", "环形占比"]} />
    </section>
  );
}
