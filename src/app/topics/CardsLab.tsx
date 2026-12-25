"use client";
import { useState } from "react";
import { Segments, type ExampleProps } from "./Controls";
import "./CardsLab.css";

const CARDS = [
  { t: "紧凑网格", d: "短标题配简洁说明。" },
  { t: "底栏对齐", d: "即使第二张卡片文案更长、换了两行，底部操作按钮仍锁在同一条水平线上，阅读扫视不跳眼。" },
  { t: "多行截断", d: "超长摘要收束成省略号，避免单张卡片把整行网格撑变形，同时保持卡片内边距留白充足。" },
];

export default function CardsLab({ onStudy }: ExampleProps) {
  const [density, setDensity] = useState(1);
  const [clamp, setClamp] = useState(true);
  const pad = [16, 24, 34][density];

  return (
    <section className="cards-lab">
      <div className="cards-grid">
        {CARDS.map((c, i) => (
          <article key={c.t} className="cl-card" style={{ padding: pad + "px" }}>
            <small>0{i + 1}</small>
            <h3>{c.t}</h3>
            <p className={clamp ? "is-clamp" : ""}>{c.d}</p>
            <button type="button" onClick={() => onStudy?.(1)}>查看详情 →</button>
          </article>
        ))}
      </div>
      <div className="issue-row">
        <Segments
          label="内边距密度"
          value={density}
          set={(i) => { setDensity(i); onStudy?.(0); }}
          options={["紧凑", "标准", "宽松"]}
        />
        <button
          type="button"
          className="cl-toggle"
          aria-pressed={clamp}
          onClick={() => { setClamp((v) => !v); onStudy?.(2); }}
        >
          {clamp ? "已启用两行截断" : "显示全部文案"}
        </button>
      </div>
    </section>
  );
}
