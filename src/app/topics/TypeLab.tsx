"use client";
import { useState } from "react";
import { Track, type ExampleProps } from "./Controls";
import "./TypeLab.css";

export default function TypeLab({ onStudy }: ExampleProps) {
  const [weight, setWeight] = useState(640);
  const [tracking, setTracking] = useState(-0.03);
  const [leading, setLeading] = useState(1.25);
  const [shown, setShown] = useState(true);

  return (
    <section className="type-lab">
      <div className="type-stage">
        {["字体是有", "重量与呼吸的", "视觉音乐"].map((line, i) => (
          <div key={line} className="tl-mask">
            <span
              style={{
                fontWeight: weight,
                letterSpacing: tracking + "em",
                lineHeight: leading,
                transform: shown ? "translateY(0)" : "translateY(110%)",
                transitionDelay: i * 80 + "ms",
              }}
            >
              {line}
            </span>
          </div>
        ))}
      </div>
      <div className="type-controls">
        <div className="tl-row"><span>字重</span><Track label="字重" min={300} max={800} step={20} value={weight} set={(v) => { setWeight(v); onStudy?.(0); }} /><output>{weight}</output></div>
        <div className="tl-row"><span>字距</span><Track label="字距" min={-0.08} max={0.12} step={0.01} value={tracking} set={(v) => { setTracking(v); onStudy?.(1); }} /><output>{tracking.toFixed(2)}</output></div>
        <div className="tl-row"><span>行高</span><Track label="行高" min={1.0} max={1.8} step={0.05} value={leading} set={(v) => { setLeading(v); onStudy?.(2); }} /><output>{leading.toFixed(2)}</output></div>
        <button type="button" className="tl-replay" onClick={() => { setShown(false); onStudy?.(3); window.setTimeout(() => setShown(true), 220); }}>重播基线升起 ↻</button>
      </div>
    </section>
  );
}
