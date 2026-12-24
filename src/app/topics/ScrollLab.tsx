"use client";
import { useState } from "react";
import { Track, type ExampleProps } from "./Controls";
import "./ScrollLab.css";

export default function ScrollLab({ onStudy }: ExampleProps) {
  const [p, setP] = useState(0.38);
  const pct = Math.round(p * 100);
  const headerH = Math.round(84 - p * 36);
  const titleY = Math.round(-p * 28);

  return (
    <section className="scroll-lab">
      <div className="scroll-viewport">
        <header className="scroll-sticky" style={{ height: headerH + "px" }}>
          <strong style={{ fontSize: 24 - p * 8 + "px" }}>滚动叙事</strong>
          <span>{pct}%</span>
          <i style={{ width: pct + "%" }} />
        </header>
        <div className="scroll-body" style={{ transform: `translateY(${titleY}px)` }}>
          {[1, 2, 3].map((n) => {
            const vis = Math.max(0.22, Math.min(1, (p + 0.35 - (n - 1) * 0.28) * 2));
            return (
              <article key={n} style={{ opacity: vis, transform: `translateY(${(1 - vis) * 18}px)` }}>
                <small>0{n}</small>
                <h3>章节视差段落 {n}</h3>
                <p>拖动下方进度轨，观察吸顶页眉压缩、进度线延伸与章节依次浮现。</p>
              </article>
            );
          })}
        </div>
      </div>
      <div className="scroll-bar">
        <span>虚拟滚动进度</span>
        <Track
          label="滚动进度"
          value={p}
          set={(v) => {
            setP(v);
            onStudy?.(v > 0.6 ? 3 : 0);
          }}
        />
        <output>{pct}%</output>
      </div>
    </section>
  );
}
