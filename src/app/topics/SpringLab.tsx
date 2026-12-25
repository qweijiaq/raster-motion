"use client";
import { useState } from "react";
import { Track, type ExampleProps } from "./Controls";
import "./SpringLab.css";

function evalSpringCurve(stiff: number, damp: number) {
  const w0 = Math.sqrt(stiff);
  const zeta = damp / (2 * w0);
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const t = i / 40;
    let y = 1;
    if (zeta < 1) {
      const wd = w0 * Math.sqrt(1 - zeta * zeta);
      y = 1 - Math.exp(-zeta * w0 * t) * (Math.cos(wd * t) + ((zeta * w0) / wd) * Math.sin(wd * t));
    } else {
      y = 1 - Math.exp(-w0 * t) * (1 + w0 * t);
    }
    pts.push(`${(i / 60) * 280},${95 - y * 68}`);
  }
  return { zeta, poly: pts.join(" ") };
}

export default function SpringLab({ onStudy }: ExampleProps) {
  const [stiff, setStiff] = useState(180);
  const [damp, setDamp] = useState(16);
  const [fired, setFired] = useState(true);
  const { zeta, poly } = evalSpringCurve(stiff, damp);

  return (
    <section className="spring-lab">
      <div className="spring-stage">
        <svg viewBox="0 0 280 110" className="spring-svg" aria-label="弹簧响应曲线">
          <line x1="0" y1="27" x2="280" y2="27" stroke="currentColor" strokeOpacity=".2" strokeDasharray="4 4" />
          <polyline points={poly} fill="none" stroke="var(--hot)" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
        <div className="spring-track">
          <span
            className="spring-orb"
            style={{
              transform: fired ? "translateX(220px)" : "translateX(0px)",
              transition: `transform ${Math.max(260, 780 - stiff)}ms cubic-bezier(.34,${Math.min(1.65, 1 + Math.max(0, 1 - zeta) * 0.85).toFixed(2)},.64,1)`,
            }}
          />
        </div>
        <div className="spring-meta">
          <span>阻尼比 ζ = <b>{zeta.toFixed(2)}</b> ({zeta < 0.9 ? "欠阻尼弹性" : zeta < 1.1 ? "临界平滑" : "过阻尼沉稳"})</span>
          <button type="button" onClick={() => { setFired((v) => !v); onStudy?.(3); }}>发射对比 →</button>
        </div>
      </div>
      <div className="spring-controls">
        <div className="spring-row">
          <span>刚度 K</span>
          <Track label="刚度" min={80} max={420} step={10} value={stiff} set={(v) => { setStiff(v); onStudy?.(0); }} />
          <output>{stiff}</output>
        </div>
        <div className="spring-row">
          <span>阻尼 C</span>
          <Track label="阻尼" min={6} max={40} step={1} value={damp} set={(v) => { setDamp(v); onStudy?.(1); }} />
          <output>{damp}</output>
        </div>
      </div>
    </section>
  );
}
